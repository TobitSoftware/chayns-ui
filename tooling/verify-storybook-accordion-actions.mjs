import assert from 'node:assert/strict';
import { pressTab } from './press-tab.mjs';

export async function verifyAccordionActions(page, origin) {
  const url = `${origin}/iframe.html?id=core-accordion--header-actions&viewMode=story`;
  await page.mouse.move(0, 0);
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  const button = (name) => page.getByRole('button', { name, exact: true });
  const header = button('Projekte');
  const menu = button('Aktionen für Projekte');
  const grip = button('Projekte verschieben');
  const strip = page.locator('#Projekte > .chayns-accordion__actions');
  const trailing = header.locator('.chayns-accordion__trailing');
  await header.waitFor();
  await page.waitForFunction(() =>
    globalThis.document
      .querySelector('#Projekte')
      ?.style.getPropertyValue('--chayns-accordion-actions-width'),
  );
  const settled = async () => {
    await strip.evaluate(async (node) => {
      await globalThis.document.fonts.ready;
      await Promise.allSettled(
        node.parentElement.getAnimations({ subtree: true }).map((a) => a.finished),
      );
    });
  };
  const opacity = () => strip.evaluate((node) => globalThis.getComputedStyle(node).opacity);
  const close = (actual, expected) =>
    assert.ok(Math.abs(actual - expected) < 1, `${actual} expected ${expected}`);
  const unit = await header.evaluate((node) =>
    Number(globalThis.getComputedStyle(node).getPropertyValue('--sf')),
  );
  await settled();
  assert.equal(await opacity(), '0');
  // At rest, measuring the action strip must not trigger the hover transform.
  assert.equal(
    await trailing.evaluate((node) => globalThis.getComputedStyle(node).transform),
    'none',
  );
  const initial = await trailing.boundingBox();
  await header.hover();
  await settled();
  assert.equal(await opacity(), '1');
  const trigger = await menu.boundingBox();
  const handle = await grip.boundingBox();
  const row = await strip.boundingBox();
  close(trigger.width, 28 * unit);
  close(handle.width, 16 * unit);
  close(handle.x - trigger.x - trigger.width, 10 * unit);
  close(row.x + row.width - handle.x - handle.width, 16 * unit);
  close(initial.x - (await trailing.boundingBox()).x, 64 * unit);
  await header.click();
  await page.mouse.move(0, 0);
  await header.focus();
  await pressTab(page);
  assert.ok(await menu.evaluate((node) => node.matches(':focus')));
  await menu.press('Enter');
  await page.getByRole('menuitem', { name: 'Nach unten' }).waitFor();
  await settled();
  assert.equal(await opacity(), '1');
  await page.keyboard.press('Escape');
  await page.waitForFunction((node) => node.matches(':focus'), await menu.elementHandle());
  await pressTab(page);
  assert.ok(await grip.evaluate((node) => node.matches(':focus')));
  await grip.press('ArrowDown');
  await page.waitForFunction((node) => node.matches(':focus'), await grip.elementHandle());
  assert.ok((await header.boundingBox()).y > (await button('Kontakte').boundingBox()).y);
  assert.equal(await header.getAttribute('aria-expanded'), 'true');
  await grip.press('ArrowUp');
  await settled();
  const search = page.getByRole('searchbox');
  await search.fill('Beta');
  await button('Suche löschen').click();
  assert.equal(await search.inputValue(), '');
  assert.equal(await button('Archiv').getAttribute('aria-expanded'), 'true');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    await header.hover();
    assert.equal(await opacity(), '1');
    assert.equal(await trailing.evaluate((node) => node.getAnimations().length), 0);
    await grip.dragTo(button('Kontakte'));
    assert.ok((await header.boundingBox()).y > (await button('Kontakte').boundingBox()).y);
    assert.equal(await header.getAttribute('aria-expanded'), 'true');
  } finally {
    await page.emulateMedia({ reducedMotion: null });
  }

  const touch = await page
    .context()
    .browser()
    .newPage({ hasTouch: true, reducedMotion: 'reduce', viewport: { width: 320, height: 680 } });
  try {
    await touch.goto(url, { waitUntil: 'domcontentloaded' });
    const actions = touch.locator('#Projekte > .chayns-accordion__actions');
    assert.equal(await actions.evaluate((node) => globalThis.getComputedStyle(node).opacity), '1');
    await touch.getByRole('button', { name: 'Projekte verschieben' }).tap();
    await touch.getByRole('status').filter({ hasText: 'Position 2' }).waitFor();
    await touch.getByRole('button', { name: 'Projekte', exact: true }).tap();
    const field = touch.locator('.chayns-accordion__search');
    await field.waitFor();
    const title = await touch.getByRole('button', { name: 'Archiv', exact: true }).boundingBox();
    const box = await field.boundingBox();
    const frame = await touch.locator('.chayns-accordion--wrapped').boundingBox();
    assert.ok(box.y >= title.y + title.height - 1);
    close(box.width, frame.width - 2 - 32 * unit);
    assert.ok(
      await touch
        .locator('.chayns-accordion')
        .evaluateAll((nodes) => nodes.every((node) => node.scrollWidth <= node.clientWidth + 1)),
    );
  } finally {
    await touch.close();
  }
}

export async function verifyNestedReorder(page, origin) {
  const url = origin + '/iframe.html?id=core-accordion--nested-reorder&viewMode=story';
  await page.setViewportSize({ width: 412, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    for (const target of [0, 2]) {
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      const grip = page.getByRole('button', { name: 'KI Development verschieben' });
      const header = page.locator('#entry-1-header');
      await header.hover();
      await page.evaluate(() => globalThis.document.fonts.ready);
      await grip.hover();
      const title = header.locator('.chayns-accordion__title');
      assert.ok(
        await title.evaluate(
          (node) => node.clientWidth > 120 && node.scrollWidth <= node.clientWidth + 1,
        ),
      );
      const start = await grip.boundingBox();
      const end = await page.locator('#entry-' + target + '-header').boundingBox();
      await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
      await page.mouse.down();
      await page.mouse.move(
        end.x + end.width / 2,
        end.y + end.height * (target === 0 ? 0.25 : 0.75),
        { steps: 20 },
      );
      await page.locator('[data-insert]').waitFor();
      await page.mouse.up();
      await page.getByText('Änderungen: 1').waitFor();
      const ids = await page
        .locator('.chayns-accordion-group > .chayns-accordion')
        .evaluateAll((nodes) => nodes.map((node) => node.id));
      assert.equal(ids[target], 'entry-1');
      assert.equal(await header.getAttribute('aria-expanded'), 'true');
      assert.equal(await page.getByRole('menu').count(), 0);
      assert.equal(await page.locator('[data-insert]').count(), 0);
      assert.ok(await grip.evaluate((node) => node.matches(':focus')));
    }
  } finally {
    await page.emulateMedia({ reducedMotion: null });
  }
}

export async function verifyAlignedBadges(page, origin) {
  await page.mouse.move(0, 0);
  await page.goto(origin + '/iframe.html?id=core-accordion--aligned-badges&viewMode=story');
  const groups = page.locator('.chayns-accordion-group');
  await groups.last().waitFor();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    for (const depth of [0, 1]) {
      const group = groups.nth(depth);
      const action = group.locator(':scope > .chayns-accordion > .chayns-accordion__actions');
      const header = group
        .locator(':scope > .chayns-accordion > .chayns-accordion__header')
        .first();
      for (const width of [360, 207]) {
        await group.evaluate((node, width) => {
          node.style.width = width + 2 + 'px';
        }, width);
        const insets = await group.evaluate((node) =>
          Array.from(
            node.querySelectorAll(
              ':scope > .chayns-accordion > .chayns-accordion__header .chayns-badge',
            ),
            (badge) => node.getBoundingClientRect().right - 1 - badge.getBoundingClientRect().right,
          ),
        );
        assert.equal(insets.length, 2);
        for (const inset of insets)
          assert.ok(
            Math.abs(inset - (depth ? 12 : 16)) < 0.1,
            `depth ${depth}, width ${width}, inset ${inset}`,
          );
        await header.hover();
        const badge = await header.locator('.chayns-badge').boundingBox();
        const menu = await action.locator('button').boundingBox();
        assert.ok(badge.x + badge.width <= menu.x || badge.y + badge.height <= menu.y);
        await page.mouse.move(0, 0);
      }
      await group.evaluate((node) => node.style.removeProperty('width'));
    }
  } finally {
    await page.emulateMedia({ reducedMotion: null });
  }
}
