/* global document, getComputedStyle */
import assert from 'node:assert/strict';
import { verifyPopupGeometry } from './verify-popup-geometry.mjs';
import { pressTab } from './press-tab.mjs';

const longName = 'Communication & Entertainment International';
const button = (page, name) => page.getByRole('button', { name, exact: true });

async function openAccount(page, origin) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${origin}/iframe.html?id=core-popup--responsive-account&viewMode=story`);
  await button(page, longName).waitFor();
  await page.evaluate(() => document.fonts.ready);
}

async function checkAlignment(page, floating = false) {
  const panel = page.getByRole('group', { name: 'Workspace' });
  assert.equal(await panel.getAttribute('data-floating'), floating ? 'true' : null);
  const current = button(page, longName);
  assert.equal(await current.getAttribute('aria-current'), 'true');
  const layout = await current.evaluate((row) => {
    const [icon, name, check] = row.children;
    const items = row.parentElement;
    // Read both edges in one frame while the popup follows a change of direction.
    const title = row
      .closest('.chayns-submenu')
      .querySelector('.chayns-submenu__trigger > :not(.chayns-icon)');
    const rtl = getComputedStyle(row).direction === 'rtl';
    const start = (node) => node.getBoundingClientRect()[rtl ? 'right' : 'left'];
    const end = (node) => node.getBoundingClientRect()[rtl ? 'left' : 'right'];
    const sign = rtl ? -1 : 1;
    return {
      title: start(title),
      icon: start(icon),
      offset: sign * (start(icon) - start(items)),
      width: items.offsetWidth,
      ellipsis:
        name.scrollWidth > name.clientWidth && getComputedStyle(name).textOverflow === 'ellipsis',
      fits:
        sign * (start(name) - end(icon)) > 0 &&
        sign * (start(check) - end(name)) > 0 &&
        check.offsetWidth > 0 &&
        row.scrollWidth <= row.clientWidth,
    };
  });
  assert.ok(layout.ellipsis && layout.fits, JSON.stringify(layout));
  if (floating) {
    assert.equal(layout.width, 200);
    // Border, surface padding and button padding at density M.
    assert.equal(layout.offset, 1 + 6 + 12);
  } else {
    assert.ok(Math.abs(layout.icon - layout.title) <= 1, JSON.stringify(layout));
  }
}

export async function verifyPopupSubmenu(context, origin) {
  await verifyPopupGeometry(context, origin);
  const page = await context.newPage();
  try {
    await page.setViewportSize({ width: 1280, height: 844 });
    await openAccount(page, origin);
    await checkAlignment(page, true);
    // A fine pointer still needs inline disclosure when neither side has room.
    await page.setViewportSize({ width: 390, height: 844 });
    await page
      .locator('.chayns-submenu__panel[aria-hidden="false"]:not([data-floating])')
      .waitFor();
    await checkAlignment(page);
    await page.evaluate(() => {
      document.documentElement.dir = 'rtl';
    });
    await checkAlignment(page);
    await page.evaluate(() => {
      document.documentElement.dir = 'ltr';
    });

    const trigger = button(page, 'Workspace');
    await trigger.focus();
    await pressTab(page);
    assert.ok(await button(page, longName).evaluate((row) => row.matches(':focus-visible')));
    await page.keyboard.press('Escape');
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
    assert.ok(await trigger.evaluate((node) => node === document.activeElement));
    await button(page, 'Server').focus();
    await pressTab(page);
    assert.ok(await trigger.evaluate((node) => node === document.activeElement));
    await page.keyboard.press('Space');
    await button(page, 'Studio Nord').click();
    assert.equal(await button(page, 'Studio Nord').getAttribute('aria-current'), 'true');
    assert.equal(await button(page, longName).getAttribute('aria-current'), null);

    // With plain text, the disclosure arrow itself is the first element child.
    await trigger.evaluate((node) => {
      node.firstElementChild.remove();
      node.firstElementChild.replaceWith('Workspace');
    });
    const items = page.getByRole('group', { name: 'Workspace' }).locator('.chayns-submenu__items');
    assert.equal(await items.evaluate((node) => getComputedStyle(node).paddingInlineStart), '16px');
  } finally {
    await page.close();
  }

  const touch = await context
    .browser()
    .newPage({ hasTouch: true, viewport: { width: 1024, height: 844 } });
  try {
    await openAccount(touch, origin);
    // Dismiss the story's synthetic pointer interaction before using real touch input.
    await touch.keyboard.press('Escape');
    const trigger = touch.getByRole('button', { name: 'Workspace', expanded: false });
    await trigger.tap();
    await button(touch, longName).waitFor();
    await checkAlignment(touch);
    const group = touch.getByRole('group', { name: 'Workspace' });
    assert.equal(await group.evaluate((node) => getComputedStyle(node).transitionDuration), '0s');
    await touch.emulateMedia({ reducedMotion: 'no-preference' });
    assert.match(
      await group.evaluate((node) => getComputedStyle(node).transitionProperty),
      /grid-template-rows/,
    );
    await touch.setViewportSize({ width: 390, height: 844 });
    await touch.waitForFunction(
      () => document.querySelector('[role="dialog"]').getBoundingClientRect().right <= 390,
    );
    await checkAlignment(touch);
    await button(touch, 'Workspace').tap();
    await trigger.waitFor();
  } finally {
    await touch.close();
  }
}
