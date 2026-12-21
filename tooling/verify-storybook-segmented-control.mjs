import assert from 'node:assert/strict';

export async function verifySegmentedControl(page, story) {
  const viewport = page.viewportSize();
  try {
    await page.setViewportSize({ width: 1470, height: 800 });
    for (const reducedMotion of ['no-preference', 'reduce']) {
      await page.emulateMedia({ reducedMotion });
      await story('core-segmentedcontrol--active-label-only-views');
      const views = page.getByRole('radiogroup', { name: 'Ansicht' });
      const translated = page.getByRole('radiogroup', { name: 'Affichage' });
      await views.waitFor();
      // Request a classic scrollbar where supported. Also check scrollWidth on overlay stacks.
      await page.addStyleTag({
        content: `
          .chayns-segmented-control__segments { scrollbar-width: auto; scrollbar-color: auto }
          .chayns-segmented-control__segments::-webkit-scrollbar { height: 11px }
        `,
      });
      await page.evaluate(() => globalThis.document.fonts.ready);
      const simple = views.getByRole('radio', { name: 'Einfache Ansicht' });
      const expert = views.getByRole('radio', { name: 'Expertenmodus' });
      const initial = await checkGeometry(simple, reducedMotion);
      await expert.click();
      assert.deepEqual(await checkGeometry(expert, reducedMotion), initial);
      await simple.click();
      assert.deepEqual(await checkGeometry(simple, reducedMotion), initial);
      await page.mouse.move(0, 0);
      await simple.press('ArrowRight');
      assert.equal(await expert.evaluate((node) => node.matches(':focus-visible')), true);
      assert.deepEqual(await checkGeometry(expert, reducedMotion), initial);
      await page.keyboard.press('ArrowLeft');
      assert.equal(await simple.evaluate((node) => node.matches(':focus-visible')), true);
      assert.deepEqual(await checkGeometry(simple, reducedMotion), initial);

      const fullText = 'Mode expert avec les paramètres de configuration avancés';
      const long = translated.getByRole('radio', { name: fullText });
      const short = translated.getByRole('radio', { name: 'Vue simple' });
      const wide = await checkGeometry(short, reducedMotion);
      await short.press('ArrowRight');
      assert.deepEqual(await checkGeometry(long, reducedMotion), wide);
      await translated.evaluate((node) => (node.style.width = '200px'));
      const narrow = await checkGeometry(long, reducedMotion, true);
      assert.equal(narrow.height, wide.height);
      const tooltip = page.locator('.chayns-tooltip--open');
      await tooltip.waitFor();
      assert.equal(await tooltip.textContent(), fullText);
      await page.keyboard.press('Escape');
      await tooltip.waitFor({ state: 'hidden' });
      await page.keyboard.press('ArrowLeft');
      assert.deepEqual(await checkGeometry(short, reducedMotion), narrow);

      // Only a width below the icon and spacing minimum should need scrolling.
      await translated.evaluate((node) => (node.style.width = '80px'));
      await page.keyboard.press('ArrowRight');
      await translated.locator('[aria-checked="true"]:focus').waitFor();
      assert.equal(await long.getAttribute('aria-checked'), 'true');
      const strip = translated.locator('.chayns-segmented-control__segments:not([data-animating])');
      assert.ok(
        await strip.evaluate((node) => {
          const focused = node.querySelector(':focus').getBoundingClientRect();
          const bounds = node.getBoundingClientRect();
          return (
            node.scrollWidth > node.clientWidth &&
            focused.left >= bounds.left &&
            focused.right <= bounds.right
          );
        }),
        'The focused segment must be visible in the scrollable strip',
      );
    }
  } finally {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: null });
  }
}

async function checkGeometry(button, motion, truncated = false) {
  const result = await button.evaluate(async (node) => {
    const strip = node.closest('.chayns-segmented-control__segments');
    const label = node.querySelector('.chayns-segmented-control__segment-label');
    const indicator = strip.querySelector('.chayns-segmented-control__indicator');
    // Let ResizeObserver update the indicator after a change of available width.
    const frame = () => new Promise(globalThis.requestAnimationFrame);
    const deadline = performance.now() + 2000;
    const animations = strip.getAnimations({ subtree: true }).length;
    const heights = new Set();
    do {
      if ((await frame()) > deadline) throw new Error('Segment indicator did not settle');
      heights.add(strip.offsetHeight);
    } while (
      strip.getAnimations({ subtree: true }).length ||
      Math.abs(indicator.getBoundingClientRect().width - node.getBoundingClientRect().width) >= 1
    );
    const bounds = strip.getBoundingClientRect();
    const padding = Number.parseFloat(globalThis.getComputedStyle(strip).paddingTop);
    const segment = node.getBoundingClientRect();
    const highlight = indicator.getBoundingClientRect();
    return {
      size: {
        width: bounds.width,
        height: bounds.height,
        segmentHeight: segment.height,
        labelWidths: Array.from(
          strip.querySelectorAll('.chayns-segmented-control__label-measure'),
          (copy) => copy.getBoundingClientRect().width,
        ),
      },
      heights: [...heights],
      insets: [segment, highlight].flatMap((rect) => [
        rect.top - bounds.top,
        bounds.bottom - rect.bottom,
      ]),
      padding,
      offset: highlight.left - segment.left,
      overflow: strip.scrollWidth - strip.clientWidth,
      scrollbar: strip.offsetHeight - strip.clientHeight,
      truncated: label.scrollWidth > label.clientWidth + 1,
      opacity: globalThis.getComputedStyle(label).opacity,
      animations,
    };
  });
  const message = `${motion}: ${JSON.stringify(result)}`;
  assert.equal(await button.getAttribute('aria-checked'), 'true', message);
  assert.equal(result.overflow, 0, message);
  assert.equal(result.scrollbar, 0, message);
  assert.equal(result.heights.length, 1, message);
  assert.ok(Math.abs(result.offset) < 1, message);
  assert.ok(
    result.insets.every((gap) => Math.abs(gap - result.padding) < 0.1),
    message,
  );
  assert.equal(result.truncated, truncated, message);
  assert.equal(result.opacity, '1', message);
  if (motion === 'reduce') assert.equal(result.animations, 0, message);
  return result.size;
}
