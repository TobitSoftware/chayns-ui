import { isSafeImageSrc } from './url-safety.js';

const allowedPositions = new Set([
  'static',
  'relative',
  'inherit',
  'initial',
  'unset',
  'revert',
  'revert-layer',
]);

const removedProperties = new Set(['z-index', 'behavior', '-moz-binding']);

const textProperty =
  /^(?:color$|font|line-height$|letter-spacing$|word-|text-|-webkit-text-|white-space|overflow-wrap$|hyphens$|direction$|unicode-bidi$|tab-size$)/;

const cssString = /"((?:[^"\\]|\\[\s\S])*)"|'((?:[^'\\]|\\[\s\S])*)'/g;
const cssUrl =
  /\b(?:url|src)\(\s*(?:"((?:[^"\\]|\\[\s\S])*)"|'((?:[^'\\]|\\[\s\S])*)'|((?:[^)"'\\]|\\[\s\S])*))\s*\)/gi;

export function createStyle(cssText = '') {
  const { style } = document.createElement('span');
  style.cssText = cssText;
  return style;
}

/** Text properties style the characters; every other property describes a box or its layout. */
export function isTextProperty(name: string) {
  return textProperty.test(name);
}

export function hasLayoutProperty(style: CSSStyleDeclaration) {
  return Array.from(style).some((name) => !isTextProperty(name));
}

function unescapeCss(value: string) {
  return value.replace(/\\(?:([0-9a-f]{1,6})\s?|([\s\S]))/gi, (_, hex?: string, char?: string) => {
    if (!hex) return char ?? '';
    const code = Number.parseInt(hex, 16);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
  });
}

function hasUnsafeValue(value: string) {
  if (/expression\s*\(/i.test(value)) return true;
  const urls = Array.from(value.matchAll(cssUrl));
  // An opening without a complete match is malformed and cannot be checked.
  if (urls.length !== (value.match(/\b(?:url|src)\(/gi) ?? []).length) return true;
  const sources = urls.map((match) => match[1] ?? match[2] ?? match[3] ?? '');
  if (/image-set\(/i.test(value))
    for (const match of value.replace(/\btype\([^)]*\)/gi, '').matchAll(cssString))
      sources.push(match[1] ?? match[2] ?? '');
  return sources.some((source) => !isSafeImageSrc(unescapeCss(source).trim()));
}

function isUnsafeDeclaration(name: string, value: string) {
  if (removedProperties.has(name)) return true;
  if (name === 'position') return !allowedPositions.has(value.toLowerCase());
  // Custom properties keep their raw text, so escapes could hide a url() from the check.
  if (name.startsWith('--') && value.includes('\\')) return true;
  return hasUnsafeValue(value);
}

/**
 * Removes one longhand. Browsers then drop the shorthand by themselves; jsdom lists the shorthand
 * as its own entry, so it is replaced by its remaining longhands.
 */
export function removeStyleProperty(style: CSSStyleDeclaration, name: string) {
  const shorthand = /^(margin|background|font|text-decoration)-/.exec(name)?.[1];
  const names = Array.from(style);
  if (!shorthand || !names.includes(shorthand)) {
    style.removeProperty(name);
    return;
  }
  const siblings = names
    .filter(
      (item) =>
        item !== name &&
        (item.startsWith(`${shorthand}-`) || (shorthand === 'font' && item === 'line-height')),
    )
    .map((item) => [item, style.getPropertyValue(item), style.getPropertyPriority(item)] as const);
  style.removeProperty(shorthand);
  style.removeProperty(name);
  siblings.forEach(([item, value, priority]) => style.setProperty(item, value, priority));
}

/**
 * Reads the inline style through the CSSOM. All valid declarations stay, except those that load
 * unsafe sources, run code or take the element out of the editor's stacking and flow.
 */
export function readSafeStyle(element: Element) {
  const style = createStyle(element.getAttribute('style') ?? '');
  for (const name of Array.from(style))
    if (isUnsafeDeclaration(name, style.getPropertyValue(name))) removeStyleProperty(style, name);
  // Longhands of a shorthand with var() have no value of their own; only cssText shows it.
  if (hasUnsafeValue(style.cssText))
    for (const name of Array.from(style))
      if (!style.getPropertyValue(name)) style.removeProperty(name);
  return hasUnsafeValue(style.cssText) ? createStyle() : style;
}

/** Returns the raw value when it is a safe value of the property. */
export function readSafeValue(name: string, value: string | null | undefined) {
  if (!value || /[;{}]/.test(value) || isUnsafeDeclaration(name, value)) return null;
  const style = createStyle();
  style.setProperty(name, value);
  return style.getPropertyValue(name) ? value : null;
}

/** Returns cssText without the given properties, or null when nothing is left. */
export function omitStyleProperties(cssText: unknown, names: readonly string[]) {
  if (typeof cssText !== 'string' || !cssText) return null;
  const style = createStyle(cssText);
  names.forEach((name) => removeStyleProperty(style, name));
  return style.cssText || null;
}

/** Copies the matching declarations of one style onto another. */
export function copyStyle(
  source: CSSStyleDeclaration,
  target: CSSStyleDeclaration,
  matches: (name: string) => boolean,
) {
  for (const name of Array.from(source))
    if (matches(name))
      target.setProperty(name, source.getPropertyValue(name), source.getPropertyPriority(name));
}
