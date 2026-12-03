/* global document, getComputedStyle -- Playwright page context */
import assert from 'node:assert/strict';

const bodySizes = {
  'tokens-typography--small': '12.6px',
  'tokens-typography--medium': '14px',
  'tokens-typography--large': '15.75px',
};

export async function verifyStoryTypography(page, storyId) {
  const size = bodySizes[storyId];
  if (!size) return;
  const paragraph = page.getByText('Fließtext erbt die Schriftgröße aus der globalen Dichte.');
  await page.waitForFunction(
    (expected) => getComputedStyle(document.documentElement).fontSize === expected,
    size,
  );
  assert.equal(await paragraph.evaluate((p) => getComputedStyle(p).fontSize), size);
  if (storyId !== 'tokens-typography--medium') return;

  // A CSS family name or document.fonts.check alone also succeeds with a fallback.
  const evidence = await page.evaluate(async () => {
    const faces = [];
    for (const weight of [300, 400, 500, 700]) {
      const loaded = await document.fonts.load(`${weight} 14px Roboto`, 'ÄÖÜß');
      faces.push(loaded.some((face) => face.status === 'loaded' && face.weight === String(weight)));
    }
    for (const icon of document.querySelectorAll('#storybook-root i.fa-bell')) {
      const style = getComputedStyle(icon, '::before');
      const loaded = await document.fonts.load(
        `${style.fontWeight} 14px ${style.fontFamily}`,
        '\uf0f3',
      );
      faces.push(
        style.fontFamily.includes('Font Awesome 7') &&
          style.content.includes('\uf0f3') &&
          loaded.some((face) => face.status === 'loaded'),
      );
    }
    return faces;
  });
  assert.deepEqual(
    evidence,
    [true, true, true, true, true, true],
    'Expected four Roboto faces and both Font Awesome bell glyphs from the CDN',
  );
}
