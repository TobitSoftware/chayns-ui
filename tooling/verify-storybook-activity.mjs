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
    await page.locator('.chayns-activity__shimmer, .chayns-activity').first().waitFor();
    // Text requests its web font. Measure only after the late font has been laid out.
    await page.evaluate(async () => {
      await globalThis.document.fonts.ready;
      for (let frame = 0; frame < 2; frame++) await new Promise(globalThis.requestAnimationFrame);
    });
  }
  const update = (storyId, updatedArgs) =>
    page.evaluate(
      (payload) =>
        globalThis.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', JSON.parse(payload)),
      JSON.stringify({ storyId, updatedArgs }),
    );

  try {
    for (const mode of ['light', 'dark']) {
      for (const story of ['image-generation', 'long-labels']) {
        await open(`core-activitystatus--${story}&globals=colorMode:${mode}`);
        const wave = await page.locator('.chayns-activity__shimmer').evaluate((element) => {
          const probe = globalThis.document.createElement('span');
          probe.style.color = 'color-mix(in srgb, var(--text-3) 45%, var(--surface))';
          element.parentElement.append(probe);
          const middle = globalThis.getComputedStyle(probe).color;
          probe.remove();
          const base = globalThis.getComputedStyle(element.parentElement).color;
          const {
            backgroundImage,
            backgroundColor,
            backgroundSize,
            backgroundRepeat,
            webkitTextStrokeWidth,
            animationName,
          } = globalThis.getComputedStyle(element);
          return {
            base,
            middle,
            backgroundColor,
            backgroundImage,
            backgroundSize,
            backgroundRepeat,
            webkitTextStrokeWidth,
            animationName,
          };
        });
        const description = `${browserName} ${mode} ${story}: ${JSON.stringify(wave)}`;
        assert.equal(wave.animationName, 'chayns-activity-shine', description);
        assert.equal(wave.backgroundColor, wave.base, description);
        assert.equal(wave.backgroundSize, '64px 100%', description);
        assert.equal(wave.backgroundRepeat, 'no-repeat', description);
        assert(wave.backgroundImage.includes(wave.middle), description);
        assert.equal(Number.parseFloat(wave.webkitTextStrokeWidth), 0, description);
      }
    }

    await open(`${status}&globals=accessibilityMode:high-contrast`);
    const highContrast = await page.locator('.chayns-activity__shimmer').evaluate((element) => {
      const style = globalThis.getComputedStyle(element);
      return [
        style.animationName,
        style.backgroundImage,
        style.color === globalThis.getComputedStyle(element.parentElement).color,
      ];
    });
    assert.deepEqual(highContrast, ['none', 'none', true], browserName);

    for (const { label, width, scale } of [
      { label: 'Tarif: AVATAR Wort', width: 1000, scale: 1 },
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
    // Seek the fade instead of sampling wall-clock frames, which vary on busy machines.
    const fade = await page.evaluate(async (storyId) => {
      const set = (action) =>
        globalThis.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', {
          storyId,
          updatedArgs: { action },
        });
      const root = globalThis.document.querySelector('.chayns-activity__label');
      const until = (predicate) =>
        new Promise((resolve, reject) => {
          const timeout = setTimeout(() => reject(new Error('The label did not change.')), 5000);
          const observer = new globalThis.MutationObserver(check);
          function check() {
            if (!predicate()) return;
            clearTimeout(timeout);
            observer.disconnect();
            resolve();
          }
          observer.observe(root, {
            attributes: true,
            childList: true,
            characterData: true,
            subtree: true,
          });
          check();
        });
      const opacity = (node) => Number(globalThis.getComputedStyle(node).opacity);
      const exiting = () => root.querySelector('.chayns-activity__exit');
      // Hold the replacement timer so that a slow machine cannot finish the fade first.
      const schedule = globalThis.setTimeout;
      globalThis.setTimeout = (callback, delay, ...args) =>
        schedule(callback, delay === 220 ? 10000 : delay, ...args);
      const label = root.firstElementChild;
      set({ id: 'other', label: 'Suche' });
      await until(exiting);
      globalThis.setTimeout = schedule;
      const [exit] = label.getAnimations();
      if (!exit) throw new Error('The outgoing label has no transition.');
      exit.pause();
      exit.currentTime = 150;
      const before = opacity(label);
      set({ id: 'answer', label: 'Antwort wird generiert' });
      await until(() => !exiting());
      const after = opacity(label);
      label.getAnimations().forEach((animation) => animation.finish());
      return { before, after, end: opacity(label), kept: root.firstElementChild === label };
    }, status);
    const message = `${browserName}: interrupted fade ${JSON.stringify(fade)}`;
    assert(fade.kept, message);
    assert(fade.before > 0 && fade.before < 0.2, message);
    assert(Math.abs(fade.after - fade.before) < 0.05, message);
    assert.equal(fade.end, 1, message);

    const lowest = page.evaluate(async () => {
      const root = globalThis.document.querySelector('.chayns-activity__label');
      let opacity = 1;
      const deadline = performance.now() + 5000;
      let end = deadline;
      while (performance.now() < end) {
        if (end === deadline && root.textContent.includes('überarbeitet'))
          end = performance.now() + 300;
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
