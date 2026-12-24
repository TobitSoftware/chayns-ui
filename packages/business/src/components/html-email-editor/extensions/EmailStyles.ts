import { Extension, Mark, type AnyExtension, type Attributes } from '@tiptap/core';
import type { ParseRule } from '@tiptap/pm/model';
import StarterKit from '@tiptap/starter-kit';
import Highlight from '@tiptap/extension-highlight';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import TextAlign from '@tiptap/extension-text-align';
import { Color, FontFamily, FontSize, TextStyle } from '@tiptap/extension-text-style';
import { readEmailAttributes } from '../utils/email-attributes.js';
import {
  copyStyle,
  createStyle,
  hasLayoutProperty,
  isTextProperty,
  readSafeStyle,
  readSafeValue,
  removeStyleProperty,
} from '../utils/email-style.js';
import { readTableStyle } from '../utils/email-table.js';
import {
  formattingMarks,
  readInlineStyle,
  readTextStyle,
  styledInlineTags,
  type FormattingMark,
} from '../utils/inline-style.js';
import { wrapLooseContent } from '../utils/loose-content.js';
import { parseIndent } from './Indent.js';

const alignments = ['left', 'center', 'right', 'justify'];
const textBlocks = ['paragraph', 'heading'];
const styledTypes = [
  ...textBlocks,
  'blockquote',
  'codeBlock',
  'bulletList',
  'orderedList',
  'listItem',
  'horizontalRule',
  'image',
  'table',
  'tableRow',
  'tableCell',
  'tableHeader',
  'emailContainer',
  'editableRegion',
  'link',
];
const styledInlineSelector = styledInlineTags.map((tag) => `${tag}[style]`).join();
/** Tries these rules before the ones that consume the element. */
const beforeTagRules = 60;

/** Paragraph style without the parts that the toolbar owns. */
function readTextBlockStyle(element: HTMLElement) {
  const style = readSafeStyle(element);
  if (alignments.includes(style.textAlign)) style.removeProperty('text-align');
  if (parseIndent(style) > 0) removeStyleProperty(style, 'margin-left');
  return style.length > 0 ? style.cssText : null;
}

/** Rows also take over the text style and color of thead, tbody and tfoot, which are not kept. */
function readRowStyle(element: HTMLElement) {
  const section = element.parentElement;
  const style = createStyle();
  if (section?.matches('thead, tbody, tfoot'))
    copyStyle(
      readSafeStyle(section),
      style,
      (name) => isTextProperty(name) || name === 'background-color' || name === 'vertical-align',
    );
  copyStyle(readSafeStyle(element), style, () => true);
  return style.cssText;
}

function readNodeStyle(element: HTMLElement, type: string) {
  if (textBlocks.includes(type)) return readTextBlockStyle(element);
  if (type === 'table') return readTableStyle(element);
  const style = type === 'tableRow' ? readRowStyle(element) : readSafeStyle(element).cssText;
  return style.length > 0 ? style : null;
}

function renderStyle(attributes: Record<string, unknown>) {
  return typeof attributes.style === 'string' && attributes.style
    ? { style: attributes.style }
    : {};
}

function renderAttributes(attributes: Record<string, unknown>) {
  return (attributes.attributes ?? {}) as Record<string, string>;
}

/** Keeps inline styles and HTML attributes. The high priority renders toolbar values after them. */
export const EmailStyles = Extension.create({
  name: 'emailStyles',
  priority: 2000,
  addGlobalAttributes() {
    return styledTypes.map((type) => ({
      types: [type],
      attributes: {
        style: {
          default: null,
          parseHTML: (element: HTMLElement) => readNodeStyle(element, type),
          renderHTML: renderStyle,
        },
        attributes: {
          default: null,
          parseHTML: (element: HTMLElement) => readEmailAttributes(element, type),
          renderHTML: renderAttributes,
        },
      },
    }));
  },
});

/**
 * Inline box such as a badge or button. It is separate from textStyle, so formatting a part of its
 * text does not split the box, and toolbar values inside it win.
 */
export const EmailInlineBox = Mark.create({
  name: 'emailInlineBox',
  priority: 102,
  excludes: '',
  addAttributes() {
    return {
      style: {
        default: null,
        parseHTML: (element) => {
          const style = readInlineStyle(element);
          return hasLayoutProperty(style) ? style.cssText : null;
        },
        renderHTML: renderStyle,
      },
      attributes: {
        default: null,
        parseHTML: (element) => readEmailAttributes(element, this.name),
        renderHTML: renderAttributes,
      },
    };
  },
  parseHTML() {
    return [
      {
        tag: `${styledInlineSelector}, span[dir]`,
        consuming: false,
        priority: beforeTagRules,
        getAttrs: (element) =>
          element.hasAttribute('dir') || hasLayoutProperty(readInlineStyle(element)) ? {} : false,
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', HTMLAttributes, 0];
  },
});

const toolbarTextProperties = ['color', 'font-family', 'font-size'];

const EmailTextStyle = TextStyle.extend({
  addAttributes() {
    return {
      style: {
        default: null,
        parseHTML: (element) => {
          const style = readTextStyle(element);
          toolbarTextProperties.forEach((name) => removeStyleProperty(style, name));
          return style.cssText || null;
        },
        renderHTML: renderStyle,
      },
    };
  },
  parseHTML() {
    return [
      {
        tag: `${styledInlineSelector}, a[style]`,
        consuming: false,
        priority: beforeTagRules,
        getAttrs: (element) => (readTextStyle(element).length ? {} : false),
      },
    ];
  },
});

/** Reads a toolbar value of the textStyle mark from the resolved, safe text style. */
function withSafeTextStyle(extension: AnyExtension, property: string) {
  return (extension as Extension).extend({
    addGlobalAttributes() {
      return (this.parent?.() ?? []).map((group) => ({
        ...group,
        attributes: Object.fromEntries(
          Object.entries(group.attributes).map(([name, attribute]) => [
            name,
            {
              ...attribute,
              parseHTML: (element: HTMLElement) =>
                readTextStyle(element).getPropertyValue(property) || null,
            },
          ]),
        ),
      }));
    },
  });
}

/**
 * Limits style-based formatting to inline elements. Blocks, cells and links keep the original
 * declaration instead, so it is not stored twice.
 */
function withInlineFormatting(extension: AnyExtension) {
  return (extension as Mark).extend({
    parseHTML() {
      const rules: readonly ParseRule[] = this.parent?.() ?? [];
      return [
        {
          tag: styledInlineSelector,
          consuming: false,
          priority: beforeTagRules,
          getAttrs: (element: HTMLElement) =>
            formattingMarks(readSafeStyle(element)).includes(this.name as FormattingMark)
              ? {}
              : false,
        },
        ...(this.name === 'bold'
          ? [{ style: 'font-weight=normal', clearMark: isBold } satisfies ParseRule]
          : []),
        ...rules.filter((rule) => !('style' in rule) || 'clearMark' in rule),
      ];
    },
  });
}

function isBold(mark: { type: { name: string } }) {
  return mark.type.name === 'bold';
}

function withLooseContent(extension: AnyExtension) {
  return (extension as Mark).extend({
    parseHTML() {
      return (this.parent?.() ?? []).map((rule) =>
        rule.tag ? { ...rule, contentElement: wrapLooseContent } : rule,
      );
    },
  });
}

const EmailStarterKit = StarterKit.extend({
  addExtensions() {
    return (this.parent?.() ?? []).map((extension) => {
      if (['bold', 'italic', 'underline', 'strike'].includes(extension.name))
        return withInlineFormatting(extension);
      if (['listItem', 'blockquote'].includes(extension.name)) return withLooseContent(extension);
      return extension;
    });
  },
});

const EmailTextAlign = TextAlign.extend({
  addGlobalAttributes() {
    return (this.parent?.() ?? []).map((group) => ({
      ...group,
      attributes: {
        textAlign: {
          ...group.attributes.textAlign,
          parseHTML: (element: HTMLElement) => {
            const value =
              element.style.textAlign || (element.getAttribute('align') ?? '').toLowerCase();
            return alignments.includes(value) ? value : null;
          },
        },
      },
    }));
  },
});

const EmailHighlight = Highlight.extend({
  addAttributes() {
    const { color }: Attributes = this.parent?.() ?? {};
    return {
      color: {
        ...color,
        parseHTML: (element: HTMLElement) =>
          readSafeValue('background-color', element.getAttribute('data-color')) ??
          (readSafeStyle(element).backgroundColor || null),
      },
    };
  },
});

/** Text formatting of the toolbar with safe parsing and without duplicated styles. */
export const emailFormatting = [
  EmailStyles,
  EmailInlineBox,
  EmailTextStyle,
  withSafeTextStyle(Color, 'color'),
  withSafeTextStyle(FontFamily, 'font-family'),
  withSafeTextStyle(FontSize, 'font-size'),
  EmailHighlight.configure({ multicolor: true }),
  withInlineFormatting(Subscript),
  withInlineFormatting(Superscript),
  EmailTextAlign.configure({ types: textBlocks, alignments }),
];

export { EmailStarterKit };
