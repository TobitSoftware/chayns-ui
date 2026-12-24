import { Node, getHTMLFromFragment } from '@tiptap/core';
import type { Node as ProseMirrorNode } from '@tiptap/pm/model';
import { Plugin, PluginKey, TextSelection, type Transaction } from '@tiptap/pm/state';
import { wrapLooseContent } from '../utils/loose-content.js';

export const editableRegionAttribute = 'data-editable-region';
export const externalContentMeta = 'htmlEmailEditorExternalContent';

const lockKey = new PluginKey('htmlEmailEditorRegionLock');

export interface EditableRegionOptions {
  /** When true, document changes are only accepted inside editable regions. */
  locked: boolean;
}

/** Returns the content range of the editable region that contains the position. */
export function findEditableRegionRange(doc: ProseMirrorNode, position: number) {
  const resolved = doc.resolve(Math.min(position, doc.content.size));
  for (let depth = resolved.depth; depth > 0; depth -= 1) {
    if (resolved.node(depth).type.name === 'editableRegion')
      return { from: resolved.start(depth), to: resolved.end(depth) };
  }
  return null;
}

/** Serializes the content of every editable region, keyed by region ID. */
export function getEditableRegionContents(doc: ProseMirrorNode) {
  const contents: Record<string, string> = {};
  doc.descendants((node) => {
    if (node.type.name !== 'editableRegion') return true;
    contents[String(node.attrs.id ?? '')] = getHTMLFromFragment(node.content, doc.type.schema);
    return false;
  });
  return contents;
}

/** Returns true when the range lies inside the content of one editable region. */
export function isInsideEditableRegion(doc: ProseMirrorNode, from: number, to: number) {
  const resolved = doc.resolve(Math.min(from, doc.content.size));
  for (let depth = resolved.depth; depth > 0; depth -= 1) {
    if (resolved.node(depth).type.name === 'editableRegion') return to <= resolved.end(depth);
  }
  return false;
}

export function hasEditableRegion(doc: ProseMirrorNode) {
  let found = false;
  doc.descendants((node) => {
    if (node.type.name === 'editableRegion') found = true;
    return !found;
  });
  return found;
}

function transactionStaysInRegions(transaction: Transaction) {
  return transaction.steps.every((step, index) => {
    const doc = transaction.docs[index];
    if (!doc) return true;
    const ranges: [number, number][] = [];
    step.getMap().forEach((from, to) => ranges.push([from, to]));
    const positioned = step as unknown as { from?: unknown; to?: unknown; pos?: unknown };
    if (typeof positioned.from === 'number' && typeof positioned.to === 'number')
      ranges.push([positioned.from, positioned.to]);
    if (typeof positioned.pos === 'number') ranges.push([positioned.pos, positioned.pos]);
    return ranges.every(([from, to]) => isInsideEditableRegion(doc, from, to));
  });
}

/** Block container marking content that stays editable in locked template mode. */
export const EditableRegion = Node.create<EditableRegionOptions>({
  name: 'editableRegion',
  group: 'block',
  content: 'block+',
  defining: true,
  isolating: true,
  addOptions() {
    return { locked: false };
  },
  addAttributes() {
    return {
      id: {
        default: '',
        parseHTML: (element) => element.getAttribute(editableRegionAttribute) ?? '',
        renderHTML: (attributes) => ({
          [editableRegionAttribute]: String(attributes.id ?? ''),
        }),
      },
    };
  },
  parseHTML() {
    return [{ tag: `div[${editableRegionAttribute}]`, contentElement: wrapLooseContent }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['div', HTMLAttributes, 0];
  },
  addKeyboardShortcuts() {
    return {
      // In locked mode, select all only within the current region.
      'Mod-a': ({ editor }) => {
        if (!this.options.locked) return false;
        const { state, view } = editor;
        const range = findEditableRegionRange(state.doc, state.selection.from);
        if (!range) return false;
        view.dispatch(
          state.tr.setSelection(
            TextSelection.between(state.doc.resolve(range.from), state.doc.resolve(range.to)),
          ),
        );
        return true;
      },
    };
  },
  addProseMirrorPlugins() {
    if (!this.options.locked) return [];
    return [
      new Plugin({
        key: lockKey,
        filterTransaction: (transaction, state) =>
          !transaction.docChanged ||
          transaction.getMeta(externalContentMeta) === true ||
          !hasEditableRegion(state.doc) ||
          transactionStaysInRegions(transaction),
      }),
    ];
  },
});
