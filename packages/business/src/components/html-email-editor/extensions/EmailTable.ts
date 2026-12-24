import { mergeAttributes, type Attributes } from '@tiptap/core';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import type { Node as ProseMirrorNode } from '@tiptap/pm/model';
import { Table, TableCell, TableHeader, TableRow } from '@tiptap/extension-table';
import {
  generatedColumnWidth,
  isDefaultTableNode,
  readColumns,
  type EmailColumn,
} from '../utils/email-table.js';
import { wrapLooseContent } from '../utils/loose-content.js';

const defaultTableKey = new PluginKey<DecorationSet>('htmlEmailEditorDefaultTable');

/** Marks tables without own layout for the default borders in the editor stylesheet. */
function decorateDefaultTables(doc: ProseMirrorNode) {
  const decorations: Decoration[] = [];
  doc.descendants((node, position) => {
    if (node.type.name === 'table' && isDefaultTableNode(node))
      decorations.push(
        Decoration.node(position, position + node.nodeSize, {
          class: 'chayns-html-email-editor__default-table',
        }),
      );
    return !node.isTextblock;
  });
  return DecorationSet.create(doc, decorations);
}

const EmailTable = Table.extend({
  addAttributes() {
    return {
      columns: {
        default: null,
        rendered: false,
        parseHTML: (element) => readColumns(element),
      },
    };
  },
  // Renders the same DOM as the email instead of Tiptap's wrapper for resizable columns.
  addNodeView() {
    return null;
  },
  renderHTML({ node, HTMLAttributes }) {
    if (isDefaultTableNode(node)) {
      const table = this.parent?.({ node, HTMLAttributes });
      if (table) return table;
    }
    const attributes = mergeAttributes(this.options.HTMLAttributes, HTMLAttributes);
    const columns = node.attrs.columns as EmailColumn[] | null;
    if (!columns) return ['table', attributes, ['tbody', 0]];
    return [
      'table',
      attributes,
      [
        'colgroup',
        ...columns.map((column) => [
          'col',
          { ...column.attributes, ...(column.style ? { style: column.style } : {}) },
        ]),
      ],
      ['tbody', 0],
    ];
  },
  addProseMirrorPlugins() {
    return [
      ...(this.parent?.() ?? []),
      new Plugin<DecorationSet>({
        key: defaultTableKey,
        state: {
          init: (_, { doc }) => decorateDefaultTables(doc),
          apply: (transaction, decorations) =>
            transaction.docChanged ? decorateDefaultTables(transaction.doc) : decorations,
        },
        props: { decorations: (state) => defaultTableKey.getState(state) },
      }),
    ];
  },
});

/**
 * Keeps only the spans. The kept HTML attribute replaces Tiptap's text-align, which would not move
 * nested tables, and columns are kept on the table instead of the cells.
 */
function cellAttributes(attributes: Attributes): Attributes {
  return {
    colspan: attributes.colspan ?? { default: 1 },
    rowspan: attributes.rowspan ?? { default: 1 },
    colwidth: { default: null, rendered: false, parseHTML: () => null },
  };
}

const EmailTableCell = TableCell.extend({
  addAttributes() {
    return cellAttributes(this.parent?.() ?? {});
  },
  parseHTML() {
    return [{ tag: 'td', contentElement: wrapLooseContent }];
  },
});

const EmailTableHeader = TableHeader.extend({
  addAttributes() {
    return cellAttributes(this.parent?.() ?? {});
  },
  parseHTML() {
    return [{ tag: 'th', contentElement: wrapLooseContent }];
  },
});

export const emailTable = [
  EmailTable.configure({ resizable: false, cellMinWidth: generatedColumnWidth }),
  TableRow,
  EmailTableCell,
  EmailTableHeader,
];
