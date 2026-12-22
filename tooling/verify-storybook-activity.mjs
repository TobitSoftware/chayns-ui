import assert from 'node:assert/strict';

const status = 'core-activitystatus--running';
const disclosure = 'core-activitydisclosure--completed';

/** Checks the label geometry and opacity in real frames, which jsdom cannot provide. */
export async function verifyActivity(context, origin, browserName) {
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));

  async function open(story) {
    await page.goto(`${origin}/iframe.html?id=${story}&viewMode=story`);
    await page.locator('#storybook-root > *').first().waitFor({ state: 'attached' });
    await page.evaluate(() => globalThis.document.fonts.ready);
  }
  const update = (storyId, updatedArgs) =>
    page.evaluate(
      (payload) =>
        globalThis.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', JSON.parse(payload)),
      JSON.stringify({ storyId, updatedArgs }),
    );
  const settled = () => page.locator('.chayns-activity__shimmer').waitFor();

  try {
    for (const { label, width, scale } of [
      { label: 'Antwort wird generiert', width: 1000, scale: 1 },
      { label: 'Der E-Mail-Entwurf-Vorschlag wird erstellt', width: 210, scale: 1 },
      { label: 'Tarif-Übersicht: AVATAR, Wort für Wort', width: 210, scale: 0.8 },
    ]) {
      await page.setViewportSize({ width, height: 600 });
      await open(status);
      await update(status, {
        action: { id: label, label },
        style: { transform: `scale(${scale})` },
      });
      await page
        .locator('.chayns-activity__layout')
        .filter({ hasText: new RegExp(`^${label}$`) })
        .waitFor({ state: 'attached' });
      const result = await page.evaluate(async () => {
        const root = globalThis.document.querySelector('.chayns-activity__label');
        const size = () => {
          const { width, height } = root.getBoundingClientRect();
          return { width, height };
        };
        const before = size();
        const text = root.querySelector('.chayns-activity__layout').firstChild;
        const glyphs = [...root.querySelectorAll('.chayns-activity__glyph')];
        glyphs.forEach((glyph) => glyph.getAnimations().forEach((motion) => motion.finish()));
        const bounds = (node, from, to) => {
          const range = globalThis.document.createRange();
          range.setStart(node, from);
          range.setEnd(node, to);
          return range.getBoundingClientRect();
        };
        let from = 0;
        let offset = 0;
        for (const { firstChild } of glyphs) {
          from = text.data.indexOf(firstChild.data, from);
          const target = bounds(text, from, from + firstChild.data.length);
          const copy = bounds(firstChild, 0, firstChild.data.length);
          offset = Math.max(
            offset,
            Math.abs(target.left - copy.left),
            Math.abs(target.top - copy.top),
          );
          from += firstChild.data.length;
        }
        const deadline = performance.now() + 5000;
        while (!root.querySelector('.chayns-activity__shimmer')) {
          if (performance.now() > deadline) throw new Error('The label did not settle.');
          await new Promise(globalThis.requestAnimationFrame);
        }
        return { before, after: size(), offset, glyphs: glyphs.length };
      });
      const message = `${browserName}: ${label} ${JSON.stringify(result)}`;
      assert(result.glyphs > 0, message);
      assert(Math.abs(result.before.width - result.after.width) < 0.05, message);
      assert(Math.abs(result.before.height - result.after.height) < 0.05, message);
      assert(result.offset < 0.1, message);
    }

    await page.setViewportSize({ width: 1000, height: 600 });
    await open(status);
    await settled();
    const samples = await page.evaluate(async (storyId) => {
      const set = (action) =>
        globalThis.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', {
          storyId,
          updatedArgs: { action },
        });
      const root = globalThis.document.querySelector('.chayns-activity__label');
      const frames = [];
      const start = performance.now();
      let phase = 0;
      while (performance.now() - start < 1000) {
        const time = performance.now() - start;
        const opacity = Number(globalThis.getComputedStyle(root.firstElementChild).opacity);
        if (phase === 0) {
          set({ id: 'other', label: 'Suche' });
          phase = 1;
        } else if (phase === 1 && opacity < 0.2) {
          set({ id: 'answer', label: 'Antwort wird generiert' });
          phase = 2;
        }
        frames.push({ time, opacity, phase });
        await new Promise(globalThis.requestAnimationFrame);
      }
      return frames;
    }, status);
    assert.equal(samples.at(-1).phase, 2, `${browserName}: the fade was not interrupted`);
    assert.equal(samples.at(-1).opacity, 1, `${browserName}: the label did not return`);
    for (let i = 1; i < samples.length; i++) {
      const elapsed = samples[i].time - samples[i - 1].time;
      const change = Math.abs(samples[i].opacity - samples[i - 1].opacity);
      // The 200 ms ease curve changes by at most 1.4 % per ms. Allow for timestamp jitter.
      assert(
        change <= 0.016 * elapsed + 0.15,
        `${browserName}: opacity jumped by ${change} within ${elapsed} ms`,
      );
    }

    const lowest = page.evaluate(async () => {
      const root = globalThis.document.querySelector('.chayns-activity__label');
      let opacity = 1;
      const end = performance.now() + 500;
      while (performance.now() < end) {
        const style = globalThis.getComputedStyle(root.firstElementChild);
        opacity = Math.min(opacity, Number(style.opacity));
        await new Promise(globalThis.requestAnimationFrame);
      }
      return { opacity, text: root.textContent };
    });
    await update(status, { action: { id: 'answer', label: 'Antwort wird überarbeitet' } });
    assert.deepEqual(
      await lowest,
      { opacity: 1, text: 'Antwort wird überarbeitet' },
      `${browserName}: a later text for the same action faded`,
    );

    await update(status, { action: { id: 'empty', label: ' ' } });
    await page.waitForFunction(
      () => globalThis.document.querySelector('.chayns-activity__label')?.textContent === '',
    );
    await page.locator('.chayns-activity__stars').waitFor();
    await open(disclosure);
    await update(disclosure, {
      actions: [
        { id: 'same', label: 'Erster' },
        { id: 'same', label: 'Zweiter' },
        { id: '', label: 'Dritter' },
        { id: 'blank', label: ' ' },
      ],
    });
    await page.getByRole('button', { name: '4 Arbeitsschritte' }).click();
    await page.getByText('Dritter').waitFor();
    assert.deepEqual(await page.getByRole('listitem').allTextContents(), [
      'Erster',
      'Zweiter',
      'Dritter',
    ]);
    assert.deepEqual(errors, [], `${browserName}: runtime data crashed an activity`);
    console.log(`${browserName}: verified activity label geometry, fades and runtime data.`);
  } finally {
    await page.close();
  }
}
