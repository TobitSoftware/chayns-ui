import { Extension, type CommandProps } from '@tiptap/core';
import { createStyle, omitStyleProperties } from '../utils/email-style.js';

const indentStep = 40;
const maxIndent = 10;
const indentTypes = ['paragraph', 'heading'];

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    emailIndent: {
      indent: () => ReturnType;
      outdent: () => ReturnType;
    };
  }
}

const indentProperties = ['margin-left', 'margin-inline-start', 'margin-inline'];

/** Only margins the indent buttons can write count as indent; others stay in the kept style. */
export function parseIndent(style: CSSStyleDeclaration) {
  const match = /^(\d+)px$/.exec(style.marginLeft);
  const steps = Number(match?.[1] ?? 0) / indentStep;
  return Number.isInteger(steps) && steps <= maxIndent ? steps : 0;
}

function hasOwnIndent(cssText: unknown) {
  if (typeof cssText !== 'string') return false;
  const style = createStyle(cssText);
  return [style.marginLeft, style.marginInlineStart, style.marginInline].some(
    (margin) => Number.parseFloat(margin) > 0,
  );
}

function changeIndent(delta: number) {
  return () =>
    ({ tr, state, dispatch }: CommandProps) => {
      const { from, to } = state.selection;
      let changed = false;
      state.doc.nodesBetween(from, to, (node, position) => {
        if (!indentTypes.includes(node.type.name)) return true;
        const current = Number(node.attrs.indent) || 0;
        const next = Math.min(maxIndent, Math.max(0, current + delta));
        if (next !== current || (delta < 0 && hasOwnIndent(node.attrs.style))) {
          tr.setNodeMarkup(position, undefined, {
            ...node.attrs,
            indent: next,
            style: omitStyleProperties(node.attrs.style, indentProperties),
          });
          changed = true;
        }
        return false;
      });
      if (changed) dispatch?.(tr);
      return changed;
    };
}

/** Block indentation rendered as inline margin-left for email clients. */
export const Indent = Extension.create({
  name: 'emailIndent',
  addGlobalAttributes() {
    return [
      {
        types: indentTypes,
        attributes: {
          indent: {
            default: 0,
            parseHTML: (element) => parseIndent(element.style),
            renderHTML: (attributes) =>
              attributes.indent
                ? { style: `margin-left: ${attributes.indent * indentStep}px` }
                : {},
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      indent: changeIndent(1),
      outdent: changeIndent(-1),
    };
  },
});
