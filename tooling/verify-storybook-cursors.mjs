/* global document, getComputedStyle, requestAnimationFrame -- Playwright page context */
import assert from 'node:assert/strict';

// Only check library-owned controls. Consumers can render their own actions in slots.
export async function verifyStoryCursors(page, storyId) {
  const failures = await page.evaluate(() => {
    const special = {
      '.chayns-accordion__grip': 'grab',
      '.chayns-range-slider__rail input': 'grab',
      '.chayns-color-picker__area': 'crosshair',
      '.chayns-image-crop canvas': 'move',
      '.chayns-text-field__unit': 'text',
      '.chayns-accordion__search input': 'text',
    };
    const targets = document.querySelectorAll(
      [
        'button[class*="chayns-"]',
        'button[data-chayns-popup-trigger]',
        'a.chayns-list-item__action[href]',
        'a.chayns-app-layout__action[href]',
        'a.chayns-breadcrumb__link[href]',
        '.chayns-checkbox',
        '.chayns-radio',
        '.chayns-switch',
        '.chayns-data-table__selection',
        '.chayns-combo-box__option',
        '.chayns-search-box__option',
        '.chayns-accordion__title',
        '.chayns-accordion__chevron',
        ...Object.keys(special),
      ].join(','),
    );
    const failures = [];
    function check(source) {
      for (const target of targets) {
        if (
          !target.getClientRects().length ||
          target.closest('[inert], [aria-hidden=true]:disabled')
        )
          continue;
        const cursor = getComputedStyle(target).cursor;
        const disabled =
          target.closest(':disabled, [aria-disabled=true]') ||
          target.matches(
            'label:has(:disabled), .chayns-text-field__control:has(:disabled) .chayns-text-field__unit',
          );
        const expected = Object.entries(special).find(([selector]) => target.matches(selector));
        const valid = disabled
          ? ['default', 'not-allowed', 'wait'].includes(cursor)
          : cursor === (expected?.[1] ?? 'pointer');
        if (!valid) failures.push([source, target.className, cursor]);
      }
    }
    check('component');
    // Unlayered element rules from the host outrank every @layer rule.
    const host = document.createElement('style');
    host.textContent = 'button, a, label, [role=option] { cursor: default; }';
    document.head.append(host);
    check('host');
    host.remove();
    return failures;
  });
  assert.deepEqual(
    failures,
    [],
    storyId + ': unexpected control cursors ' + JSON.stringify(failures),
  );
}

export async function verifyButtonEdge(page, storyId) {
  if (storyId !== 'core-button--no-hover-lift' && storyId !== 'core-button--outline') return;
  const button = page.locator('#storybook-root .chayns-button').first();
  await page.mouse.move(0, 0);
  await page.evaluate(() => document.fonts.ready);
  const point = await button.evaluate((element, rightEdge) => {
    const { left, top, width, height } = element.getBoundingClientRect();
    return rightEdge
      ? { x: Math.floor(left + width) - 1, y: Math.floor(top + height / 2) }
      : { x: Math.floor(left + width / 2), y: Math.floor(top + height) - 1 };
  }, storyId === 'core-button--no-hover-lift');
  async function checkHit() {
    const hit = await button.evaluate(async (element, { x, y }) => {
      await new Promise(requestAnimationFrame);
      await Promise.allSettled(element.getAnimations().map((animation) => animation.finished));
      const target = document.elementFromPoint(x, y);
      return element.contains(target) && getComputedStyle(target).cursor === 'pointer';
    }, point);
    assert.ok(hit, storyId + ': lost the original hit area at ' + JSON.stringify(point));
  }
  await page.mouse.move(point.x, point.y);
  await checkHit();
  await page.mouse.down();
  try {
    await checkHit();
  } finally {
    await page.mouse.up();
    await page.mouse.move(0, 0);
  }
}
