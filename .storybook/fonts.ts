const faces = [
  ['300 1em Roboto', 'a'],
  ['400 1em Roboto', 'a'],
  ['500 1em Roboto', 'a'],
  ['700 1em Roboto', 'a'],
  ['400 1em "Font Awesome 7 Pro"', '\uf054'],
  ['900 1em "Font Awesome 7 Pro"', '\uf054'],
] as const;

async function loadFace(font: string, text: string) {
  // The icon stylesheet is an external import, so its faces can be registered late.
  const deadline = performance.now() + 10_000;
  while (performance.now() < deadline) {
    if ((await document.fonts.load(font, text)).length) return;
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error(`Font face is not available: ${font}`);
}

let ready: Promise<void> | undefined;

/**
 * Loads every font before the first story renders. A late font swap changes text widths, which
 * moves layout and scroll positions while an interaction test is running.
 */
export function loadFonts() {
  ready ??= Promise.all(faces.map(([font, text]) => loadFace(font, text))).then(
    () => undefined,
    // Keep the documentation usable offline. All stories then share the same fallback font.
    (error: unknown) => console.warn('Stories render with fallback fonts.', error),
  );
  return ready;
}
