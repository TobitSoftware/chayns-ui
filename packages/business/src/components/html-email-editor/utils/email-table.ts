import type { Node as ProseMirrorNode } from '@tiptap/pm/model';
import {
  readColumnAttributes,
  readEmailAttributes,
  type EmailAttributes,
} from './email-attributes.js';
import { createStyle, hasLayoutProperty, readSafeStyle } from './email-style.js';

/** Column width that Tiptap writes for tables without own column widths. */
export const generatedColumnWidth = 25;

export interface EmailColumn {
  readonly style: string | null;
  readonly attributes: EmailAttributes | null;
}

interface LayoutSource {
  readonly style?: unknown;
  readonly attributes?: unknown;
}

/**
 * The rule for default borders: a part has its own layout when it carries one of the kept HTML
 * attributes other than dir, or an inline style that is more than text formatting.
 */
function hasOwnLayout({ style, attributes }: LayoutSource) {
  if (attributes && Object.keys(attributes).some((name) => name !== 'dir')) return true;
  return typeof style === 'string' && !!style && hasLayoutProperty(createStyle(style));
}

function columnElements(table: Element) {
  return Array.from(table.querySelectorAll(':scope > colgroup > col, :scope > col'));
}

function hasOnlyDeclaration(style: CSSStyleDeclaration, name: string, value: string) {
  return Array.from(style).join() === name && style.getPropertyValue(name) === value;
}

function hasGeneratedColumns(columns: readonly Element[]) {
  return columns.every(
    (column) =>
      !readColumnAttributes(column) &&
      hasOnlyDeclaration(readSafeStyle(column), 'min-width', `${generatedColumnWidth}px`),
  );
}

/** Reads the columns of the source table; columns written by the editor itself are not kept. */
export function readColumns(table: Element): EmailColumn[] | null {
  const columns = columnElements(table);
  if (!columns.length || hasGeneratedColumns(columns)) return null;
  return columns.map((column) => ({
    style: readSafeStyle(column).cssText || null,
    attributes: readColumnAttributes(column),
  }));
}

/** Reads the table style without the minimum width that the editor writes itself. */
export function readTableStyle(table: Element) {
  const style = readSafeStyle(table);
  const columns = columnElements(table);
  const generated =
    columns.length > 0 &&
    hasGeneratedColumns(columns) &&
    hasOnlyDeclaration(style, 'min-width', `${columns.length * generatedColumnWidth}px`);
  return generated ? null : style.cssText || null;
}

/** Returns true for tables without own layout; only they get default borders and padding. */
export function isDefaultTableNode(table: ProseMirrorNode) {
  if (table.attrs.columns || hasOwnLayout(table.attrs)) return false;
  let own = false;
  table.forEach((row) => {
    own ||= hasOwnLayout(row.attrs);
    row.forEach((cell) => {
      own ||= hasOwnLayout(cell.attrs);
    });
  });
  return !own;
}

export function ownCells(table: Element) {
  return Array.from(
    table.querySelectorAll<HTMLElement>(':scope > * > tr > td, :scope > * > tr > th'),
  );
}

/** Same rule as isDefaultTableNode for serialized HTML. */
export function isDefaultTableElement(table: Element) {
  if (readColumns(table)) return false;
  const parts: LayoutSource[] = [
    { style: readTableStyle(table), attributes: readEmailAttributes(table, 'table') },
  ];
  table.querySelectorAll(':scope > * > tr').forEach((row) => {
    parts.push({
      style: readSafeStyle(row).cssText,
      attributes: readEmailAttributes(row, 'tableRow'),
    });
  });
  ownCells(table).forEach((cell) => {
    parts.push({
      style: readSafeStyle(cell).cssText,
      attributes: readEmailAttributes(cell, 'tableCell'),
    });
  });
  return !parts.some(hasOwnLayout);
}
