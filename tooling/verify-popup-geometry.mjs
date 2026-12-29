/* global document, getComputedStyle, requestAnimationFrame */
import assert from 'node:assert/strict';
import { pressTab } from './press-tab.mjs';

const button = (page, name) => page.getByRole('button', { name, exact: true });

async function checkHover(page) {
  const dialog = page.getByRole('dialog');
  const server = button(page, 'Server');
  const workspace = button(page, 'Workspace');
  await server.hover();
  await page.locator('[data-floating][aria-hidden="false"]').waitFor();
  await button(page, 'tobit.com').hover();
  // Sample during the pointer movement as well as after React has closed the old group.
  await dialog.evaluate((surface) => {
    const rows = [...surface.querySelectorAll(':scope > button, .chayns-submenu__trigger')];
    const sample = () => [
      surface.offsetHeight,
      ...rows.map((row) => row.getBoundingClientRect().top),
    ];
    const initial = sample();
    const changes = [];
    let frame;
    function record() {
      const current = sample();
      if (current.some((value, i) => value !== initial[i])) changes.push(current);
      frame = requestAnimationFrame(record);
    }
    record();
    surface.finishSampling = () => {
      globalThis.cancelAnimationFrame(frame);
      return changes;
    };
  });
  await workspace.hover();
  await page.getByRole('group', { name: 'Workspace' }).waitFor();
  assert.equal(await server.getAttribute('aria-expanded'), 'false');
  const changes = await dialog.evaluate(async (surface) => {
    for (let i = 0; i < 12; i++) await new Promise(requestAnimationFrame);
    return surface.finishSampling();
  });
  assert.deepEqual(changes, []);
  assert.equal(await workspace.getAttribute('aria-expanded'), 'true');
  assert.equal(await workspace.evaluate((row) => row.matches(':hover')), true);
  assert.equal(
    await button(page, 'Einstellungen').evaluate((node) => node === document.activeElement),
    true,
  );
  await page.mouse.move(0, 0);
  await page.getByRole('group', { name: 'Workspace' }).waitFor({ state: 'hidden' });
}

async function checkInsets(page) {
  const dialog = page.getByRole('dialog');
  const host = page.locator('.account-example--safe-area');
  await page.setViewportSize({ width: 458, height: 240 });
  await dialog.evaluate((node) => {
    node.style.width = '100vw';
  });
  for (const [left, right, bottom] of [
    [0, 90, 0],
    [90, 0, 0],
    [0, 0, 34],
    [0, 90, 34],
  ]) {
    await host.evaluate(
      (node, [l, r, b]) => {
        node.style.setProperty('--chayns-safe-area-left', `calc(${l}px + 0px)`);
        node.style.setProperty(
          '--chayns-safe-area-right',
          `max(${r}px, env(safe-area-inset-right, 0px))`,
        );
        node.style.setProperty('--chayns-safe-area-bottom', b + 'px');
      },
      [left, right, bottom],
    );
    await page.waitForFunction(
      ([l, r, b]) => {
        const surface = document.querySelector('.chayns-popup');
        const rect = surface.getBoundingClientRect();
        return (
          rect.left === l && rect.right === 458 - r && rect.top === 0 && rect.bottom === 240 - b
        );
      },
      [left, right, bottom],
    );
    assert.ok(
      await dialog.evaluate((node) => {
        node.scrollTop = node.scrollHeight;
        const scrolls = node.scrollTop > 0;
        node.scrollTop = 0;
        return scrolls;
      }),
    );
  }
  await dialog.evaluate((node) => node.style.removeProperty('width'));
  await host.evaluate((node) =>
    node.style.setProperty('--chayns-safe-area-top', 'calc(10px + 2px)'),
  );
  // At 600px the unadjusted left space fits a flyout, but the left inset consumes it.
  await host.evaluate((node) => node.style.setProperty('--chayns-safe-area-left', '90px'));
  await page.setViewportSize({ width: 600, height: 240 });
  const workspace = button(page, 'Workspace');
  await workspace.focus();
  await page.keyboard.press('Enter');
  const group = page.getByRole('group', { name: 'Workspace' });
  await group.waitFor();
  assert.equal(await group.getAttribute('data-floating'), null);
  assert.match(
    await group.evaluate((node) => getComputedStyle(node).transitionProperty),
    /grid-template-rows/,
  );
  await page.setViewportSize({ width: 920, height: 240 });
  await page.locator('[data-floating][aria-hidden="false"]').waitFor();
  const items = group.locator('.chayns-submenu__items');
  await page.waitForFunction(() => {
    const node = document.querySelector(
      '[data-floating][aria-hidden="false"] .chayns-submenu__items',
    );
    const rect = node?.getBoundingClientRect();
    return (
      rect &&
      rect.top === 12 &&
      rect.bottom === 206 &&
      rect.left >= 90 &&
      rect.right <= 830 &&
      node.scrollHeight > node.clientHeight
    );
  });
  assert.equal(await items.evaluate((node) => getComputedStyle(node).overflowY), 'auto');
  await pressTab(page);
  assert.ok(await button(page, 'Studio 1').evaluate((node) => node === document.activeElement));
  await page.keyboard.press('Escape');
  assert.ok(await workspace.evaluate((node) => node === document.activeElement));
  await page.keyboard.press('Escape');
  assert.ok(await button(page, 'Konto').evaluate((node) => node === document.activeElement));
}

export async function verifyPopupGeometry(context, origin) {
  const page = await context.newPage();
  try {
    await page.setViewportSize({ width: 1024, height: 740 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(`${origin}/iframe.html?id=core-popup--safe-area&viewMode=story`);
    const trigger = button(page, 'Konto');
    await trigger.waitFor();
    await page.evaluate(() => document.fonts.ready);
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Konto' });
    await dialog.waitFor();
    const rect = await dialog.boundingBox();
    assert.equal(rect.x + rect.width, 1024 - 90);
    await page
      .locator('.account-example--safe-area')
      .evaluate((node) => node.style.setProperty('--chayns-safe-area-right', '0px'));
    await page.waitForFunction(
      () =>
        document.querySelector('.chayns-popup').getBoundingClientRect().right ===
        document.querySelector('.account-example button').getBoundingClientRect().right,
    );
    await checkHover(page);
    await checkInsets(page);
  } finally {
    await page.close();
  }
}
