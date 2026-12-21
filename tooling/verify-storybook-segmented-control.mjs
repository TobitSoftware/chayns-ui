import assert from 'node:assert/strict';

export async function verifySegmentedControl(page, story) {
  const viewport = page.viewportSize();
  try {
    await page.setViewportSize({ width: 1470, height: 800 });
    for (const reducedMotion of ['no-preference', 'reduce']) {
      await page.emulateMedia({ reducedMotion });
      await story('core-segmentedcontrol--default');
      const normal = page.getByRole('radiogroup', { name: 'Zeitraum' });
      await normal.waitFor();
      await page.evaluate(() => globalThis.document.fonts.ready);
      const week = normal.getByRole('radio', { name: 'Woche' });
      const standard = await checkGeometry(week, reducedMotion);
      assert.ok(standard.width < page.viewportSize().width / 2);
      await week.press('End');
      assert.deepEqual(
        await checkGeometry(normal.getByRole('radio', { name: 'Jahr' }), reducedMotion),
        standard,
      );
      await normal.evaluate((node) => (node.parentElement.style.maxWidth = '220px'));
      await checkGeometry(normal.getByRole('radio', { name: 'Jahr' }), reducedMotion, true);
      await story('core-segmentedcontrol--selection-with-enlarged-text');
      const year = page.getByRole('radio', { name: 'Jahr', checked: true });
      await year.waitFor();
      const zoom = await year.evaluate(async (selected) => {
        const indicator = selected.parentElement.querySelector(
          '.chayns-segmented-control__indicator',
        );
        await Promise.allSettled(indicator.getAnimations().map((animation) => animation.finished));
        const segment = selected.getBoundingClientRect();
        const highlight = indicator.getBoundingClientRect();
        return {
          left: segment.left - highlight.left,
          right: segment.right - highlight.right,
          width: globalThis.getComputedStyle(selected).width,
          zoom: selected.currentCSSZoom,
        };
      });
      assert.ok(Math.abs(zoom.left) < 0.5 && Math.abs(zoom.right) < 0.5, JSON.stringify(zoom));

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
      await checkLabelReveal(expert, reducedMotion);
      const expertSize = await checkGeometry(expert, reducedMotion);
      assert.equal(expertSize.height, initial.height);
      await simple.click();
      await checkLabelReveal(simple, reducedMotion);
      assert.deepEqual(await checkGeometry(simple, reducedMotion), initial);
      await page.mouse.move(0, 0);
      await simple.press('ArrowRight');
      assert.equal(await expert.evaluate((node) => node.matches(':focus-visible')), true);
      assert.deepEqual(await checkGeometry(expert, reducedMotion), expertSize);
      await page.keyboard.press('ArrowLeft');
      assert.equal(await simple.evaluate((node) => node.matches(':focus-visible')), true);
      assert.deepEqual(await checkGeometry(simple, reducedMotion), initial);

      const fullText = 'Mode expert avec les paramètres de configuration avancés';
      const long = translated.getByRole('radio', { name: fullText });
      const short = translated.getByRole('radio', { name: 'Vue simple' });
      const wide = await checkGeometry(short, reducedMotion);
      await short.press('ArrowRight');
      const expanded = await checkGeometry(long, reducedMotion);
      assert.ok(expanded.width > wide.width);
      assert.equal(expanded.height, wide.height);
      if (reducedMotion === 'no-preference') {
        await checkReversal(translated, wide.width, expanded.width);
        assert.deepEqual(await checkGeometry(long, reducedMotion), expanded);
      }
      await translated.evaluate((node) => (node.style.maxWidth = '200px'));
      const narrow = await checkGeometry(long, reducedMotion, true);
      assert.equal(narrow.height, wide.height);
      const tooltip = page.locator('.chayns-tooltip--open');
      await tooltip.waitFor();
      assert.equal(await tooltip.textContent(), fullText);
      await page.keyboard.press('Escape');
      await tooltip.waitFor({ state: 'hidden' });
      await page.keyboard.press('ArrowLeft');
      assert.deepEqual(await checkGeometry(short, reducedMotion), wide);

      await translated.evaluate((node) => (node.style.maxWidth = '80px'));
      await page.keyboard.press('ArrowRight');
      await translated.locator('[aria-checked="true"]:focus').waitFor();
      const compact = await checkGeometry(long, reducedMotion, true);
      assert.ok(compact.width <= 80);
      await page.keyboard.press('ArrowLeft');
      await checkGeometry(short, reducedMotion, true);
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
    // Include intermediate frames and allow the layout to settle after a resize.
    const frame = () => new Promise(globalThis.requestAnimationFrame);
    const deadline = performance.now() + 2000;
    const animations = strip.getAnimations({ subtree: true }).length;
    let overflow = 0;
    const heights = new Set();
    const scrollbars = new Set();
    do {
      if ((await frame()) > deadline) throw new Error('Segment indicator did not settle');
      overflow = Math.max(overflow, strip.scrollWidth - strip.clientWidth);
      heights.add(strip.offsetHeight);
      scrollbars.add(strip.offsetHeight - strip.clientHeight);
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
      },
      overflow,
      heights: [...heights],
      scrollbars: [...scrollbars],
      rootWidth: strip.parentElement.getBoundingClientRect().width,
      edges: [
        strip.querySelector('button').getBoundingClientRect().left - bounds.left,
        bounds.right - strip.lastElementChild.getBoundingClientRect().right,
      ],
      insets: [segment, highlight].flatMap((rect) => [
        rect.top - bounds.top,
        bounds.bottom - rect.bottom,
      ]),
      padding,
      offset: highlight.left - segment.left,
      truncated: label.scrollWidth > label.clientWidth + 1,
      opacity: globalThis.getComputedStyle(label.parentElement).opacity,
      animations,
    };
  });
  const message = `${motion}: ${JSON.stringify(result)}`;
  assert.equal(await button.getAttribute('aria-checked'), 'true', message);
  assert.equal(result.overflow, 0, message);
  assert.deepEqual(result.scrollbars, [0], message);
  assert.ok(Math.abs(result.rootWidth - result.size.width) < 1, message);
  assert.ok(
    result.edges.every((edge) => Math.abs(edge - result.padding) < 1),
    message,
  );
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

async function checkLabelReveal(button, motion) {
  const result = await button.evaluate(async (node) => {
    const strip = node.parentElement;
    const label = node.querySelector('.chayns-segmented-control__segment-label');
    const slots = strip.querySelectorAll('.chayns-segmented-control__label-slot');
    const moving = [...slots].map((slot) => ({
      slot,
      transition: slot
        .getAnimations()
        .find((animation) => animation.transitionProperty === 'grid-template-columns'),
    }));
    if (moving.some(({ transition }) => !transition)) return null;
    const overflows = [];
    for (const fraction of [0.2, 0.5, 0.8]) {
      for (const { transition } of moving) {
        transition.pause();
        transition.currentTime = transition.effect.getTiming().duration * fraction;
      }
      overflows.push(
        ...moving.map(
          ({ slot }) => globalThis.getComputedStyle(slot.firstElementChild).textOverflow,
        ),
      );
    }
    for (const { transition } of moving) transition.play();
    return { overflows, alignment: globalThis.getComputedStyle(label).textAlign };
  });
  if (motion === 'reduce') assert.equal(result, null);
  else {
    assert.ok(result, 'Expected both label-width transitions');
    assert.equal(result.alignment, 'start');
    assert.deepEqual(result.overflows, Array(6).fill('clip'));
  }
}

// Seek the actual transitions so a slow CI frame cannot skip the reversal point.
async function checkReversal(group, small, large) {
  const values = await group.evaluate(async (root) => {
    const strip = root.querySelector('.chayns-segmented-control__segments');
    const [short, long] = strip.querySelectorAll('button');
    const width = () => strip.getBoundingClientRect().width;
    const press = (button, key) =>
      button.dispatchEvent(new globalThis.KeyboardEvent('keydown', { bubbles: true, key }));
    press(long, 'ArrowLeft');
    await Promise.resolve();
    const animations = strip.getAnimations({ subtree: true });
    for (const animation of animations) {
      animation.pause();
      animation.currentTime = animation.effect.getTiming().duration / 4;
    }
    const before = width();
    press(short, 'ArrowRight');
    await Promise.resolve();
    const after = width();
    return { before, after };
  });
  const message = JSON.stringify({ small, large, ...values });
  assert.ok(values.before > small + 1 && values.before < large - 1, message);
  assert.ok(Math.abs(values.after - values.before) < 1, message);
}
