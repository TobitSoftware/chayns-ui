import { editableRegionAttribute } from '../extensions/EditableRegion.js';
import type { FontSizeUnit } from '../HtmlEmailEditor.types.js';
import { isDefaultTableElement, ownCells } from './email-table.js';
import { containerTags } from './loose-content.js';

export { isSafeImageSrc, isUnsafeHref } from './url-safety.js';

function quoteFontFamily(fontFamily: string) {
  return /^[\w-]+$/.test(fontFamily) ? fontFamily : `'${fontFamily.replace(/'/g, '')}'`;
}

export interface EmailHtmlOptions {
  fontFamily: string;
  fontSize: number;
  fontSizeUnit: FontSizeUnit;
  backgroundColor?: string;
}

/** Writes the alignment of a cell to its nested tables, because text-align does not move them. */
function alignNestedTables(cell: HTMLElement) {
  const alignment = cell.getAttribute('align')?.toLowerCase();
  if (alignment !== 'center' && alignment !== 'right') return;
  cell.querySelectorAll<HTMLElement>(':scope > table:not([align])').forEach(({ style }) => {
    if (!style.marginLeft && !style.marginInline && !style.marginInlineStart)
      style.marginLeft = 'auto';
    if (!style.marginRight && !style.marginInline && !style.marginInlineEnd)
      style.marginRight = alignment === 'center' ? 'auto' : '0px';
  });
}

/** Spacer cells and empty containers must not grow by a line that the source does not have. */
function isSpacer(paragraph: Element) {
  const parent = paragraph.parentElement;
  if (parent?.childNodes.length !== 1) return false;
  if (containerTags.includes(parent.localName)) return parent.attributes.length > 0;
  const table = parent.matches('td, th') ? parent.closest('table') : null;
  return !!table && !isDefaultTableElement(table);
}

function inlineEmailStyles(html: string) {
  const template = document.createElement('template');
  template.innerHTML = html;
  const content = template.content;
  const paragraphs = Array.from(content.querySelectorAll('p:empty')).filter(
    (paragraph) => !isSpacer(paragraph),
  );
  content.querySelectorAll(`[${editableRegionAttribute}]`).forEach((element) => {
    element.removeAttribute(editableRegionAttribute);
  });
  // All tables are classified before the first one gets default styles.
  const defaultTables = Array.from(content.querySelectorAll('table')).filter(isDefaultTableElement);
  defaultTables.forEach((table) => {
    table.style.borderCollapse = 'collapse';
    ownCells(table).forEach((cell) => {
      cell.style.border = '1px solid';
      cell.style.padding = '4px';
    });
  });
  content.querySelectorAll<HTMLElement>('td, th').forEach(alignNestedTables);
  paragraphs.forEach((paragraph) => {
    paragraph.appendChild(document.createElement('br'));
  });
  return content;
}

/** Removes the empty last paragraph that the editor adds after a table or container for the caret. */
function removeTrailingLine(content: DocumentFragment) {
  const last = content.lastElementChild;
  const previous = last?.previousElementSibling?.localName ?? '';
  if (last?.outerHTML === '<p><br></p>' && ['table', ...containerTags].includes(previous))
    last.remove();
}

/** Returns an email-ready HTML fragment without wrapper, e.g. for one editable region. */
export function toEmailFragment(html: string) {
  const container = document.createElement('div');
  container.appendChild(inlineEmailStyles(html));
  return container.innerHTML;
}

/**
 * Wraps editor HTML in an inline-styled container and inlines the default table borders.
 * Tables with their own layout keep it unchanged.
 * Editable region markers are removed because they are editor-only metadata.
 */
export function toEmailHtml(html: string, options: EmailHtmlOptions) {
  const wrapper = document.createElement('div');
  wrapper.style.fontFamily = quoteFontFamily(options.fontFamily);
  wrapper.style.fontSize = `${options.fontSize}${options.fontSizeUnit}`;
  if (options.backgroundColor) wrapper.style.backgroundColor = options.backgroundColor;
  const content = inlineEmailStyles(html);
  removeTrailingLine(content);
  wrapper.appendChild(content);
  return wrapper.outerHTML;
}
