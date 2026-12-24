import { Node } from '@tiptap/core';
import { containerTags, wrapLooseContent } from '../utils/loose-content.js';

/** Layout container of an email template, such as a div or section. */
export const EmailContainer = Node.create({
  name: 'emailContainer',
  // Handles Enter before the default keymap.
  priority: 110,
  group: 'block',
  content: 'block+',
  addAttributes() {
    return {
      tag: {
        default: 'div',
        rendered: false,
        parseHTML: (element) => element.localName,
      },
    };
  },
  parseHTML() {
    return containerTags.map((tag) => ({
      tag: tag === 'div' ? 'div:not([data-editable-region])' : tag,
      contentElement: wrapLooseContent,
    }));
  },
  renderHTML({ node, HTMLAttributes }) {
    return [String(node.attrs.tag), HTMLAttributes, 0];
  },
  addKeyboardShortcuts() {
    return {
      // By default, Enter in an empty paragraph splits the container and duplicates its box.
      Enter: ({ editor }) => {
        const { $from, empty } = editor.state.selection;
        if (!empty || $from.depth < 2 || $from.parent.content.size > 0) return false;
        if ($from.node(-1).type.name !== this.name) return false;
        return editor.commands.splitBlock();
      },
    };
  },
});
