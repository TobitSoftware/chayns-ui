import assert from 'node:assert/strict';
import { pressTab } from './press-tab.mjs';

const story = (origin, dark = false) =>
  origin +
  '/iframe.html?id=core-accordion--delete-action' +
  (dark ? '-dark' : '') +
  '&viewMode=story';

function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) < 0.1, label + ': ' + actual + ' expected ' + expected);
}

async function checkGeometry(page, mode, density, scale) {
  await page.evaluate(
    (theme) => {
      globalThis.document.documentElement.className = theme;
    },
    'theme-' + mode + ' theme-density-' + density,
  );
  // Wait for the strip observer to publish fractional widths after a density change.
  await page.waitForFunction(() =>
    Array.from(globalThis.document.querySelectorAll('.chayns-accordion__actions')).every(
      (strip) =>
        Math.abs(
          parseFloat(
            strip.parentElement.style.getPropertyValue('--chayns-accordion-actions-width'),
          ) - strip.getBoundingClientRect().width,
        ) < 0.1,
    ),
  );
  const rows = await page.evaluate(() => {
    const doc = globalThis.document;
    return Array.from(doc.querySelectorAll('.chayns-accordion'), (row) => {
      const header = row.querySelector(':scope > .chayns-accordion__header');
      const strip = row.querySelector(':scope > .chayns-accordion__actions');
      const button = strip?.querySelector('button');
      const grip = strip?.querySelector('.chayns-accordion__grip')?.getBoundingClientRect();
      const bounds = button?.getBoundingClientRect();
      return {
        id: row.id,
        headerHeight: header.getBoundingClientRect().height,
        inset:
          row.getBoundingClientRect().right -
          header.querySelector('.chayns-badge').getBoundingClientRect().right,
        width: bounds?.width,
        height: bounds?.height,
        radius: button && globalThis.getComputedStyle(button).borderRadius,
        icon: button && globalThis.getComputedStyle(button.querySelector('.chayns-icon')).fontSize,
        grip: grip?.width,
        gap: grip && grip.left - bounds.right,
      };
    });
  });
  const [single, menu, plain, ...nested] = rows;
  assert.equal(nested.length, 3);
  for (const row of [single, menu, ...nested]) {
    const label = [mode, density, row.id].join(' ');
    close(row.width, 28 * scale, label + ' width');
    close(row.height, 28 * scale, label + ' height');
    assert.equal(row.radius, '8px', label);
    assert.equal(row.icon, menu.icon, label);
    if (nested.includes(row)) {
      close(row.grip, 16 * scale, label + ' grip');
      close(row.gap, 10 * scale, label + ' gap');
      close(row.inset, 12 * scale, label + ' wrapped inset');
    } else {
      close(row.headerHeight, plain.headerHeight, label + ' header height');
      close(row.inset, 16 * scale, label + ' inset');
    }
  }
}

async function checkReflow(page) {
  for (const [id, threshold, inset] of [
    ['Entwurf', 234, 16],
    ['Notiz', 260, 12],
  ]) {
    const row = page.locator('#' + id);
    for (const width of [207, threshold - 1, threshold, 286, 320, 321]) {
      const result = await row.evaluate((node, width) => {
        node.style.inlineSize = width + 'px';
        const header = node.querySelector('.chayns-accordion__header');
        const strip = node.querySelector('.chayns-accordion__actions');
        const badge = header.querySelector('.chayns-badge');
        return {
          stacked: strip.getBoundingClientRect().top >= header.getBoundingClientRect().bottom - 0.1,
          // ACC-025 moves the badge into the hidden action strip at rest.
          overflow: [node, header.querySelector('.chayns-accordion__title'), strip].some(
            (el) => el.scrollWidth > el.clientWidth + 1,
          ),
          inset: node.getBoundingClientRect().right - badge.getBoundingClientRect().right,
        };
      }, width);
      const label = id + ' at ' + width;
      assert.equal(result.stacked, width < threshold, label);
      assert.equal(result.overflow, false, label);
      close(result.inset, inset, label);
    }
    await row.locator('.chayns-accordion__header').hover();
    const badge = await row.locator('.chayns-badge').boundingBox();
    const action = await row.locator('.chayns-icon-button--danger').boundingBox();
    assert.ok(badge.x + badge.width <= action.x, id + ' badge overlaps visible action');
    await page.mouse.move(0, 0);
    await row.evaluate((node) => node.style.removeProperty('inline-size'));
  }
}

async function checkVariantColors(page) {
  const variants = await page.locator('#Entwurf .chayns-icon-button').evaluate((action) => {
    const colors = (button) => {
      const style = globalThis.getComputedStyle(button);
      return [style.color, style.backgroundColor];
    };
    // Compare the same variant inside and outside the action strip in the current theme.
    return ['danger', 'ghost', 'outline', 'primary'].map((variant) => {
      const inside = action.cloneNode(true);
      inside.classList.replace('chayns-icon-button--danger', 'chayns-icon-button--' + variant);
      const outside = inside.cloneNode(true);
      action.after(inside);
      action.closest('.chayns-accordion-group').after(outside);
      const result = {
        variant,
        actual: colors(inside),
        expected: colors(outside),
        radius: globalThis.getComputedStyle(outside).borderRadius,
      };
      inside.remove();
      outside.remove();
      return result;
    });
  });
  for (const { variant, actual, expected, radius } of variants) {
    assert.deepEqual(actual, expected, variant);
    assert.equal(radius, '50%', variant);
  }
}

async function checkTouch(browser, origin) {
  const touch = await browser.newPage({
    hasTouch: true,
    reducedMotion: 'reduce',
    viewport: { width: 375, height: 812 },
  });
  try {
    await touch.goto(story(origin));
    await touch.locator('#Notiz-header').waitFor();
    // The smallest density must still provide a 24 CSS pixel hit target.
    await touch.evaluate(() => {
      globalThis.document.documentElement.className = 'theme-light theme-density-s';
    });
    for (const name of [
      'Entwurf löschen',
      'Aktionen für Vorlage',
      'Notiz löschen',
      'Notiz verschieben',
    ]) {
      const target = touch.getByRole('button', { name, exact: true });
      await target.scrollIntoViewIfNeeded();
      const hit = await target.evaluate((button) => {
        const doc = button.ownerDocument;
        const box = button.getBoundingClientRect();
        const x = box.left + box.width / 2;
        const y = box.top + box.height / 2;
        const strip = button.closest('.chayns-accordion__actions');
        return (
          globalThis.getComputedStyle(strip).opacity === '1' &&
          [
            [-11.5, 0],
            [11.5, 0],
            [0, -11.5],
            [0, 11.5],
          ].every(([dx, dy]) => button.contains(doc.elementFromPoint(x + dx, y + dy)))
        );
      });
      assert.ok(hit, name);
    }
    await touch.getByRole('button', { name: 'Notiz löschen' }).tap();
    await touch.getByText('Notiz zum Löschen ausgewählt.').waitFor();
    assert.equal(await touch.locator('#Notiz-header').getAttribute('aria-expanded'), 'false');
  } finally {
    await touch.close();
  }
}

export async function verifyAccordionIconActions(page, origin) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    for (const mode of ['dark', 'light']) {
      await page.mouse.move(0, 0);
      await page.goto(story(origin, mode === 'dark'));
      await page.locator('#Notiz-header').waitFor();
      await page.evaluate(() => globalThis.document.fonts.ready);
      for (const [density, scale] of [
        ['s', 0.9],
        ['l', 1.125],
        ['m', 1],
      ]) {
        await checkGeometry(page, mode, density, scale);
      }
      await checkReflow(page);
      await checkVariantColors(page);
    }
    const header = page.locator('#Entwurf-header');
    const strip = page.locator('#Entwurf > .chayns-accordion__actions');
    const action = page.getByRole('button', { name: 'Entwurf löschen' });
    const opacity = () => strip.evaluate((node) => globalThis.getComputedStyle(node).opacity);
    assert.equal(await opacity(), '0');
    await header.hover();
    assert.equal(await opacity(), '1');
    const background = () =>
      action.evaluate((node) => globalThis.getComputedStyle(node).backgroundColor);
    const rest = await background();
    await action.hover();
    assert.notEqual(await background(), rest);
    await page.mouse.move(0, 0);
    await header.focus();
    await pressTab(page);
    assert.ok(
      await action.evaluate(
        (node) =>
          node.matches(':focus-visible') && globalThis.getComputedStyle(node).boxShadow !== 'none',
      ),
    );
    assert.equal(await opacity(), '1');
    await page.keyboard.press('Enter');
    await page.getByText('Entwurf zum Löschen ausgewählt.').waitFor();
    assert.equal(await header.getAttribute('aria-expanded'), 'false');
    assert.ok(await page.getByRole('button', { name: 'Gesperrt löschen' }).isDisabled());
    const loading = page.getByRole('button', { name: 'Laufend löschen' });
    assert.ok(await loading.isDisabled());
    assert.equal(await loading.getAttribute('aria-busy'), 'true');
    assert.ok(await loading.locator('.fa-spinner').count());
    await checkTouch(page.context().browser(), origin);
  } finally {
    await page.emulateMedia({ reducedMotion: null });
  }
}
