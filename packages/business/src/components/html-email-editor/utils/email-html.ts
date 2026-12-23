import { editableRegionAttribute } from '../extensions/EditableRegion.js';
import type { FontSizeUnit } from '../HtmlEmailEditor.types.js';

function normalizedScheme(url: string) {
  // eslint-disable-next-line no-control-regex -- Strip ASCII controls before checking the URL scheme.
  return url.replace(/[\u0000- \u007f]/g, '');
}

export function isUnsafeHref(href: string) {
  return /^(?:javascript|data|vbscript):/i.test(normalizedScheme(href));
}

/** Accepts http(s), cid:, relative URLs and raster data images. */
export function isSafeImageSrc(src: string) {
  const value = normalizedScheme(src);
  if (!value) return false;
  if (/^data:/i.test(value)) return /^data:image\/(?:png|jpe?g|gif|webp);/i.test(value);
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return /^(?:https?|cid):/i.test(value);
  return true;
}

function quoteFontFamily(fontFamily: string) {
  return /^[\w-]+$/.test(fontFamily) ? fontFamily : `'${fontFamily.replace(/'/g, '')}'`;
}

export interface EmailHtmlOptions {
  fontFamily: string;
  fontSize: number;
  fontSizeUnit: FontSizeUnit;
  backgroundColor?: string;
}

function inlineEmailStyles(html: string) {
  const template = document.createElement('template');
  template.innerHTML = html;
  const content = template.content;
  content.querySelectorAll(`[${editableRegionAttribute}]`).forEach((element) => {
    element.removeAttribute(editableRegionAttribute);
  });
  content.querySelectorAll('table').forEach((table) => {
    table.style.borderCollapse = 'collapse';
  });
  content.querySelectorAll('td, th').forEach((cell) => {
    const element = cell as HTMLElement;
    element.style.border = '1px solid';
    element.style.padding = '4px';
  });
  content.querySelectorAll('p:empty').forEach((paragraph) => {
    paragraph.appendChild(document.createElement('br'));
  });
  return content;
}

/** Returns an email-ready HTML fragment without wrapper, e.g. for one editable region. */
export function toEmailFragment(html: string) {
  const container = document.createElement('div');
  container.appendChild(inlineEmailStyles(html));
  return container.innerHTML;
}

/**
 * Wraps editor HTML in an inline-styled container and inlines table borders.
 * Editable region markers are removed because they are editor-only metadata.
 */
export function toEmailHtml(html: string, options: EmailHtmlOptions) {
  const wrapper = document.createElement('div');
  wrapper.style.fontFamily = quoteFontFamily(options.fontFamily);
  wrapper.style.fontSize = `${options.fontSize}${options.fontSizeUnit}`;
  if (options.backgroundColor) wrapper.style.backgroundColor = options.backgroundColor;
  wrapper.appendChild(inlineEmailStyles(html));
  return wrapper.outerHTML;
}
