import { Extension, type CommandProps } from '@tiptap/core';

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

function changeIndent(delta: number) {
  return () =>
    ({ tr, state, dispatch }: CommandProps) => {
      const { from, to } = state.selection;
      let changed = false;
      state.doc.nodesBetween(from, to, (node, position) => {
        if (!indentTypes.includes(node.type.name)) return true;
        const current = Number(node.attrs.indent) || 0;
        const next = Math.min(maxIndent, Math.max(0, current + delta));
        if (next !== current) {
          tr.setNodeMarkup(position, undefined, { ...node.attrs, indent: next });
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
            parseHTML: (element) => {
              const margin = Number.parseInt(element.style.marginLeft, 10);
              return Number.isFinite(margin)
                ? Math.min(maxIndent, Math.max(0, Math.round(margin / indentStep)))
                : 0;
            },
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
