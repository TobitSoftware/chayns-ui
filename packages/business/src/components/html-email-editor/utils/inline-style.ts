import {
  copyStyle,
  createStyle,
  hasLayoutProperty,
  isTextProperty,
  readSafeStyle,
  removeStyleProperty,
} from './email-style.js';

/** Inline elements whose style is kept. Links keep their style on the link mark. */
export const styledInlineTags = [
  'span',
  'strong',
  'b',
  'em',
  'i',
  'u',
  'ins',
  's',
  'strike',
  'del',
  'sub',
  'sup',
  'small',
  'big',
  'font',
] as const;

const styledTags = new Set<string>(styledInlineTags);
const transparentTags = new Set(['mark', 'code', 'abbr', 'cite', 'q', 'label']);

export type FormattingMark =
  'bold' | 'italic' | 'underline' | 'strike' | 'superscript' | 'subscript';

/** Inline styles that the toolbar represents as marks. Other values stay in the kept style. */
export function formattingMarks(style: CSSStyleDeclaration) {
  const marks: FormattingMark[] = [];
  if (/^(?:bold|bolder|700)$/.test(style.fontWeight)) marks.push('bold');
  if (style.fontStyle === 'italic') marks.push('italic');
  const lines = style.textDecoration.split(' ').filter(Boolean);
  if (lines.length && lines.every((line) => line === 'underline' || line === 'line-through')) {
    if (lines.includes('underline')) marks.push('underline');
    if (lines.includes('line-through')) marks.push('strike');
  }
  if (style.verticalAlign === 'super') marks.push('superscript');
  if (style.verticalAlign === 'sub') marks.push('subscript');
  return marks;
}

/** Reads the style of an inline element without the parts that become formatting marks. */
export function readInlineStyle(element: Element) {
  const style = readSafeStyle(element);
  const marks = formattingMarks(style);
  if (marks.includes('bold')) removeStyleProperty(style, 'font-weight');
  if (marks.includes('italic')) removeStyleProperty(style, 'font-style');
  if (marks.includes('underline') || marks.includes('strike'))
    style.removeProperty('text-decoration');
  if (marks.includes('superscript') || marks.includes('subscript'))
    style.removeProperty('vertical-align');
  return style;
}

/**
 * Resolves the text style of nested inline elements, because one text can carry only one textStyle
 * mark. Links and spans with box properties keep their own style; their text properties are only
 * repeated here when an outer span would otherwise override them.
 */
export function readTextStyle(element: Element) {
  const chain: Element[] = [];
  for (let node: Element | null = element; node; node = node.parentElement) {
    const tag = node.localName;
    if (tag === 'a' || styledTags.has(tag)) chain.unshift(node);
    else if (!transparentTags.has(tag)) break;
  }
  const merged = createStyle();
  for (const node of chain) {
    const isLink = node.localName === 'a';
    const style = isLink ? readSafeStyle(node) : readInlineStyle(node);
    const ownsStyle = isLink || hasLayoutProperty(style);
    copyStyle(
      style,
      merged,
      (name) => isTextProperty(name) && (!ownsStyle || !!merged.getPropertyValue(name)),
    );
  }
  return merged;
}
