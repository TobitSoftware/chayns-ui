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
