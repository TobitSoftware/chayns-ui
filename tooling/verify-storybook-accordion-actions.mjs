import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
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
  await menu.hover();
  await settled();
  assert.equal(await opacity(), '1');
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
  await settled();
  assert.equal(await opacity(), '0', 'Focus inside a nested panel must not reveal parent actions');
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
  // The package ships the original selectors, even when Storybook transpiles them.
  const css = await readFile(
    new URL('../packages/core/dist/accordion.css', import.meta.url),
    'utf8',
  );
  const unsupported = await page.evaluate((source) => {
    const sheet = new globalThis.CSSStyleSheet();
    sheet.replaceSync(source);
    function inspect(rules) {
      return Array.from(rules).flatMap((rule) => {
        if (rule.selectorText && (rule.selectorText.includes(':has(') || rule.cssRules?.length))
          return [rule.selectorText];
        return rule.cssRules ? inspect(rule.cssRules) : [];
      });
    }
    return inspect(sheet.cssRules);
  }, css);
  assert.deepEqual(unsupported, [], 'Accordion CSS must work without nesting and :has()');
  await checkBadgeLayout(page, origin, true);

  // Rename the function in both the @supports condition and the declaration.
  // Replacing CSS.supports in JavaScript would not affect the stylesheet.
  const styles = origin + '/**/*.css';
  const withoutSign = async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replaceAll(/\bsign\(/g, 'unsupported-sign(');
    await route.fulfill({ response, body });
  };
  await page.route(styles, withoutSign);
  try {
    await checkBadgeLayout(page, origin, false);
    await verifyResponsiveActions(page, origin, false);
  } finally {
    await page.unroute(styles, withoutSign);
  }
}

async function checkBadgeLayout(page, origin, hasSign) {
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
      for (const width of [207, 286, 320, 321, 360]) {
        await group.evaluate((node, width) => {
          node.style.width = width + 2 + 'px';
        }, width);
        const { insets, stacked, overflow } = await group.evaluate((node) => {
          const row = node.querySelector(':scope > .chayns-accordion');
          const button = row.querySelector('.chayns-accordion__header');
          const strip = row.querySelector('.chayns-accordion__actions');
          return {
            insets: Array.from(
              node.querySelectorAll(
                ':scope > .chayns-accordion > .chayns-accordion__header .chayns-badge',
              ),
              (badge) =>
                node.getBoundingClientRect().right - 1 - badge.getBoundingClientRect().right,
            ),
            stacked:
              strip.getBoundingClientRect().top >= button.getBoundingClientRect().bottom - 0.1,
            overflow: [node, row, strip].some((el) => el.scrollWidth > el.clientWidth + 1),
          };
        });
        const context = `sign=${hasSign}, depth ${depth}, width ${width}`;
        assert.equal(stacked, width === 207 || (!hasSign && width <= 320), context);
        assert.equal(overflow, false, context);
        assert.equal(insets.length, 2);
        for (const inset of insets)
          assert.ok(Math.abs(inset - (depth ? 12 : 16)) < 0.1, `${context}, inset ${inset}`);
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

export async function verifyResponsiveActions(page, origin, hasSign = true) {
  await page.goto(origin + '/iframe.html?id=core-accordion--responsive-actions&viewMode=story');
  const group = page.locator('.chayns-accordion-group');
  await group.waitFor();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    for (const density of ['m', 's', 'l']) {
      for (const mode of ['light', 'dark']) {
        await group.evaluate(
          (node, theme) => {
            node.ownerDocument.documentElement.className = theme;
          },
          'theme-' + mode + ' theme-density-' + density,
        );
        const widths = [207, 286, 320, 321];
        if (density === 'm') widths.push(233, 234, 259, 260, 259, 234);
        if (density === 'l') widths.push(269, 270);
        for (const width of widths) {
          const rows = await group.evaluate(async (node, width) => {
            node.style.width = width + 2 + 'px';
            const frame = () => new Promise((resolve) => globalThis.requestAnimationFrame(resolve));
            await frame();
            await frame();
            return Array.from(node.querySelectorAll(':scope > .chayns-accordion'), (row) => {
              const header = row.querySelector('.chayns-accordion__header');
              const strip = row.querySelector('.chayns-accordion__actions');
              const title = row.querySelector('.chayns-accordion__title');
              const search = row.querySelector('.chayns-accordion__search');
              const button = header.getBoundingClientRect();
              const actions = strip.getBoundingClientRect();
              const field = search?.getBoundingClientRect();
              return {
                id: row.id,
                grip: !!strip.querySelector('.chayns-accordion__grip'),
                stacked: actions.top >= button.bottom - 0.1,
                overflow: [row, header, title, strip].some(
                  (el) => el.scrollWidth > el.clientWidth + 1,
                ),
                searchBelow: field && field.top >= button.bottom - 0.1,
                overlap:
                  field &&
                  field.left < actions.right &&
                  field.right > actions.left &&
                  field.top < actions.bottom &&
                  field.bottom > actions.top,
              };
            });
          }, width);
          assert.equal(rows.length, 3);
          for (const row of rows) {
            const context = [row.id, width, density, mode, 'sign=' + hasSign].join(' ');
            const scale = { s: 0.9, m: 1, l: 1.125 }[density];
            const stacked = hasSign ? width < 180 + (row.grip ? 80 : 54) * scale : width <= 320;
            assert.equal(row.stacked, stacked, context);
            assert.equal(row.overflow, false, context);
            if (row.id === 'Archiv') {
              assert.equal(row.searchBelow, width <= 320, context);
              assert.equal(row.overlap, false, context);
            }
          }
        }
      }
    }

    // Resize just the menu. A stretched strip would feed the entire row width
    // back into the measurement and trap the actions on the second row.
    const samples = await group.evaluate(async (node) => {
      node.ownerDocument.documentElement.className = 'theme-light theme-density-m';
      node.style.width = '288px';
      const header = node.querySelector('#Team-header');
      const menu = node.querySelector('#Team .chayns-accordion__actions button');
      const samples = [];
      for (const width of [80, 81, 80]) {
        menu.style.inlineSize = width + 'px';
        await new Promise((resolve) => globalThis.requestAnimationFrame(resolve));
        for (let frame = 0; frame < 3; frame++) {
          await new Promise((resolve) => globalThis.requestAnimationFrame(resolve));
          samples.push(menu.getBoundingClientRect().top >= header.getBoundingClientRect().bottom);
        }
      }
      return samples;
    });
    assert.deepEqual(
      samples,
      hasSign ? [false, false, false, true, true, true, false, false, false] : Array(9).fill(true),
    );

    const search = page.getByRole('searchbox');
    await page.locator('#Archiv-header').focus();
    await pressTab(page);
    assert.ok(await search.evaluate((node) => node.matches(':focus')));
    await pressTab(page);
    const menu = page.getByRole('button', { name: 'Aktionen für Archiv' });
    assert.ok(await menu.evaluate((node) => node.matches(':focus')));
    await menu.press('Enter');
    await page.getByRole('menuitem').waitFor();
    assert.equal(
      await page
        .locator('#Archiv > .chayns-accordion__actions')
        .evaluate((node) => globalThis.getComputedStyle(node).opacity),
      '1',
    );
    await page.keyboard.press('Escape');
    await page.waitForFunction((node) => node.matches(':focus'), await menu.elementHandle());
    await pressTab(page);
    assert.ok(
      await page
        .locator('#Archiv .chayns-accordion__grip')
        .evaluate((node) => node.matches(':focus')),
    );
  } finally {
    await page.emulateMedia({ reducedMotion: null });
  }
}
