import type { Editor } from '@tiptap/core';
import type { Attrs } from '@tiptap/pm/model';
import { createStyle } from './email-style.js';

function styleValue(attributes: Attrs, property: string) {
  return typeof attributes.style === 'string'
    ? createStyle(attributes.style).getPropertyValue(property)
    : '';
}

/** Returns the value that the text inherits from kept styles of inline boxes, links and blocks. */
export function inheritedStyle(editor: Editor, property: string) {
  const { $from, empty } = editor.state.selection;
  const marks = (empty ? null : $from.nodeAfter?.marks) ?? $from.marks();
  for (const mark of [...marks].reverse()) {
    const value = mark.type.name === 'textStyle' ? '' : styleValue(mark.attrs, property);
    if (value) return value;
  }
  let insideTable = false;
  for (let depth = $from.depth; depth > 0; depth -= 1) {
    const node = $from.node(depth);
    const value = styleValue(node.attrs, property);
    if (value) return value;
    // Headings have their own size.
    if (property === 'font-size' && node.type.name === 'heading') return undefined;
    // Browsers do not pass the align attribute on to the text of a nested table.
    if (node.type.name === 'table') insideTable = true;
    if (property === 'text-align' && !insideTable) {
      const { align } = (node.attrs.attributes ?? {}) as { align?: string };
      if (align) return align.toLowerCase();
    }
  }
  return undefined;
}
