/* global document, getComputedStyle, innerWidth, location, window */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';

import react from '@vitejs/plugin-react';
import { chromium, webkit } from 'playwright';
import { build, preview } from 'vite';
import { createElement, StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { Popup } from '../packages/core/dist/index.js';

const fixture = resolve(import.meta.dirname, '../fixtures/popup-portals');
const output = await mkdtemp(resolve(tmpdir(), 'chayns-popup-portals-'));
const cases = [
  'outer-modal',
  'inner-scope',
  'no-scope',
  'own-scope',
  'react-portal',
  'transform-clip',
  'transform-only',
  'clip-only',
  'outer-scope',
  'inner-before-transform',
  'late-transform',
  'combined',
];
const promotedCases = ['transform-clip', 'transform-only', 'late-transform'];
const timeout = 4000;

async function settle(page) {
  // Sample on animation frames and require three consecutive, equivalent, valid results.
  await page.waitForFunction(
    () => {
      const anchor = document.querySelector('#anchor');
      const surface = document.querySelector('.chayns-popup');
      const action = document.querySelector('#action');
      if (!surface || !anchor || !action || !surface.dataset.placement) return false;

      const a = anchor.getBoundingClientRect();
      const p = surface.getBoundingClientRect();
      const b = action.getBoundingClientRect();
      const top = surface.dataset.placement === 'top' ? a.top - p.height - 4 : a.bottom + 4;
      const left = Math.max(0, Math.min(a.left, innerWidth - p.width));
      const hit = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2);
      const valid =
        Math.max(Math.abs(top - p.y), Math.abs(left - p.x)) <= 1 && action.contains(hit);
      const geometry = [a.x, a.y, a.width, a.height, p.x, p.y, p.width, p.height].join('/');
      const previous = window.popupGeometry;
      const frames = valid && previous?.geometry === geometry ? previous.frames + 1 : 0;
      window.popupGeometry = { geometry, frames };
      return frames >= 3;
    },
    null,
    { timeout },
  );
}

async function checkTheme(page, size) {
  const values = await page.locator('#action').evaluate((action) => {
    const trigger = document.querySelector('#anchor');
    const surface = action.closest('.chayns-popup');
    const theme = (node) => {
      const style = getComputedStyle(node);
      return [
        style.colorScheme,
        style.getPropertyValue('--accent').trim(),
        style.getPropertyValue('--fs-body').trim(),
        style.fontSize,
      ];
    };
    return {
      surface: theme(surface),
      trigger: theme(trigger),
      modal: trigger.closest('dialog:modal')?.contains(surface) ?? true,
      scope: trigger.closest('.chayns-ui').contains(surface),
    };
  });

  assert.deepEqual(values.surface, values.trigger);
  assert.equal(values.surface[3], size);
  assert.notEqual(values.surface[1], '');
  assert.equal(values.surface[2], size);
  assert.equal(values.modal, true);
  assert.equal(values.scope, true);
  return values.surface[1];
}

async function focused(page, id) {
  await page.waitForFunction((id) => document.activeElement?.id === id, id, { timeout });
}

async function clean(page) {
  await page.evaluate(() => document.dispatchEvent(new Event('remove-fixture')));
  await page.waitForFunction(() => !document.querySelector('.chayns-popup, #anchor, #modal'));
}

async function open(page) {
  if (await page.locator('#open-modal').count()) await page.locator('#open-modal').click();
  await page.locator('#anchor').click();
  await focused(page, 'action');
}

async function checkPositionOnlyMotion(page) {
  const rect = async (id) => page.locator(id).boundingBox();
  const anchor = await rect('#anchor');
  const popup = await rect('.chayns-popup');
  await page.locator('#modal form').evaluate((form) => (form.style.marginBottom = '9px'));
  await settle(page);
  const movedAnchor = await rect('#anchor');
  const movedPopup = await rect('.chayns-popup');
  assert.ok(Math.abs(movedAnchor.y - anchor.y) > 1);
  assert.deepEqual([movedAnchor.width, movedAnchor.height], [anchor.width, anchor.height]);
  assert.deepEqual([movedPopup.width, movedPopup.height], [popup.width, popup.height]);

  const writes = await page.locator('.chayns-popup').evaluate(async (surface) => {
    let count = 0;
    const mutations = new window.MutationObserver((records) => (count += records.length));
    mutations.observe(surface, { attributes: true, attributeFilter: ['style'] });
    try {
      for (let frame = 0; frame < 5; frame += 1) {
        await new Promise((resolve) => window.requestAnimationFrame(resolve));
      }
      return count;
    } finally {
      mutations.disconnect();
    }
  });
  assert.equal(writes, 0);
}

async function checkSafeArea(page, url) {
  for (const variant of ['react-portal', 'transform-clip']) {
    await page.goto(`${url}?case=${variant}`);
    await open(page);
    const surface = page.locator('.chayns-popup');
    await surface.evaluate((node) => {
      node.style.width = '100vw';
      node.style.height = '100vh';
    });
    await page.locator('#anchor').evaluate((node) => {
      node.style.setProperty(
        '--chayns-safe-area-left',
        'max(90px, env(safe-area-inset-left, 0px))',
      );
      node.style.setProperty('--chayns-safe-area-right', 'calc(10vw + 1px)');
      node.style.setProperty('--chayns-safe-area-top', '12px');
      node.style.setProperty('--chayns-safe-area-bottom', '34px');
    });
    for (const [width, height] of [
      [458, 820],
      [820, 458],
    ]) {
      await page.setViewportSize({ width, height });
      await page.waitForFunction(
        () => {
          const rect = document.querySelector('.chayns-popup').getBoundingClientRect();
          return (
            rect.left === 90 &&
            rect.top === 12 &&
            Math.abs(rect.right - (innerWidth * 0.9 - 1)) < 1 &&
            rect.bottom === window.innerHeight - 34
          );
        },
        null,
        { timeout },
      );
      assert.equal(
        await surface.evaluate((node) => node.matches(':popover-open')),
        variant === 'transform-clip',
      );
      await focused(page, 'action');
    }
    await clean(page);
  }
}

async function checkVariant(page, url, variant) {
  await page.goto(`${url}?case=${variant}`);
  await open(page);
  await settle(page);
  const initialAccent = await checkTheme(page, '15px');
  const originalSurface = await page.locator('.chayns-popup').elementHandle();
  await page.evaluate(() => {
    document.querySelector('#fixture').style.fontSize = '21px';
    const scope = document.querySelector('#anchor').closest('.chayns-ui');
    scope.style.setProperty('--theme-accent-dark', '#b0dd77');
    scope.style.setProperty('--theme-accent-light', '#b0dd77');
    const clip = document.querySelector('#clip');
    if (!clip) return;
    if (location.search.endsWith('late-transform')) clip.dataset.transform = 'true';
    if (clip.dataset.clip === 'true') clip.scrollTop = 20;
  });
  await settle(page);
  assert.notEqual(await checkTheme(page, '21px'), initialAccent);
  assert.equal(await originalSurface.evaluate((node) => node.isConnected), true);
  await originalSurface.dispose();
  if (variant === 'inner-scope') await checkPositionOnlyMotion(page);
  assert.equal(
    await page.locator('.chayns-popup').evaluate((node) => node.matches(':popover-open')),
    promotedCases.includes(variant),
  );
  if (await page.locator('#clip[data-clip=true]').count()) {
    assert.equal(await page.locator('#clip').evaluate((node) => node.scrollTop), 20);
  }
  await focused(page, 'action');
  await page.locator('#action').click();
  assert.equal(await page.locator('#action').textContent(), 'Confirmed');
  await page.keyboard.press('Escape');
  await focused(page, 'anchor');
  assert.equal(await page.locator('.chayns-popup').count(), 0);
  if (await page.locator('#modal').count()) {
    assert.equal(await page.locator('#modal').evaluate((dialog) => dialog.open), true);
    await page.keyboard.press('Escape');
    await focused(page, 'open-modal');
    assert.equal(await page.locator('#modal').evaluate((dialog) => dialog.open), false);
  }
  await clean(page);
}

async function trackOpenResources(page) {
  await page.evaluate(() => {
    const listeners = new Set();
    const frames = new Set();
    const resizeObservers = new Set();
    const mutationObservers = new Set();
    const events = ['keydown', 'pointerdown', 'click', 'focusin', 'resize', 'scroll'];
    const targets = [window, document];
    const { addEventListener, removeEventListener } = window.EventTarget.prototype;
    const { requestAnimationFrame, cancelAnimationFrame } = window;
    const { ResizeObserver, MutationObserver } = window;

    window.EventTarget.prototype.addEventListener = function (type, listener, options) {
      if (targets.includes(this) && events.includes(type)) listeners.add(listener);
      return addEventListener.call(this, type, listener, options);
    };
    window.EventTarget.prototype.removeEventListener = function (type, listener, options) {
      if (targets.includes(this) && events.includes(type)) listeners.delete(listener);
      return removeEventListener.call(this, type, listener, options);
    };
    window.requestAnimationFrame = (callback) => {
      const id = requestAnimationFrame.call(window, (time) => {
        frames.delete(id);
        callback(time);
      });
      frames.add(id);
      return id;
    };
    window.cancelAnimationFrame = (id) => {
      frames.delete(id);
      cancelAnimationFrame.call(window, id);
    };
    window.ResizeObserver = class extends ResizeObserver {
      observe(...args) {
        resizeObservers.add(this);
        super.observe(...args);
      }
      disconnect() {
        resizeObservers.delete(this);
        super.disconnect();
      }
    };
    window.MutationObserver = class extends MutationObserver {
      observe(...args) {
        mutationObservers.add(this);
        super.observe(...args);
      }
      disconnect() {
        mutationObservers.delete(this);
        super.disconnect();
      }
    };
    window.popupResources = () =>
      [listeners, frames, resizeObservers, mutationObservers].map((group) => group.size);
  });
}

async function checkInteractions(page, url) {
  for (const variant of ['initial', 'controlled']) {
    await page.goto(`${url}?case=${variant}`);
    await focused(page, 'action');
    await checkTheme(page, '15px');
    // Simulate modal teardown without going through Popup's Escape handler.
    await page.locator('#modal').evaluate((dialog) => dialog.close());
    await focused(page, 'open-modal');
    assert.equal(await page.locator('.chayns-popup').count(), 0);
    await page.locator('#open-modal').click();
    assert.equal(await page.locator('.chayns-popup').count(), 0);
    await page.locator('#anchor').click();
    await focused(page, 'action');
    await clean(page);
  }

  await page.goto(`${url}?case=double-modal`);
  await page.locator('#open-modal').click();
  await page.locator('#open-inner').click();
  await page.locator('#anchor').click();
  await focused(page, 'action');
  await checkTheme(page, '15px');
  assert.equal(await page.locator('#inner-modal .chayns-popup').count(), 1);
  await page.keyboard.press('Escape');
  await focused(page, 'anchor');
  await page.keyboard.press('Escape');
  await focused(page, 'open-inner');
  assert.equal(await page.locator('#modal').evaluate((node) => node.open), true);
  await clean(page);

  await page.goto(`${url}?case=foreign-document`);
  const frame = page.frameLocator('iframe');
  await frame.locator('#anchor').click();
  assert.equal(
    await frame.locator('.chayns-popup').evaluate((node) => node.parentElement.tagName),
    'BODY',
  );
  assert.equal(await page.locator('.chayns-popup').count(), 0);
  assert.equal(
    await frame.locator('#action').evaluate((node) => node === node.ownerDocument.activeElement),
    true,
  );
  await page.keyboard.press('Escape');
  await frame.locator('.chayns-popup').waitFor({ state: 'detached' });
  assert.equal(
    await frame.locator('#anchor').evaluate((node) => node === node.ownerDocument.activeElement),
    true,
  );
  await clean(page);

  await page.goto(`${url}?case=escape-disabled`);
  await open(page);
  await page.keyboard.press('Escape');
  await focused(page, 'action');
  assert.equal(await page.locator('#modal').evaluate((node) => node.open), true);
  assert.equal(await page.locator('.chayns-popup').count(), 1);
  await clean(page);

  await page.goto(`${url}?case=non-modal`);
  await open(page);
  assert.equal(await page.locator('#modal .chayns-popup').count(), 0);
  await clean(page);

  await page.goto(`${url}?case=trigger-change`);
  await open(page);
  const surface = await page.locator('.chayns-popup').elementHandle();
  await page.evaluate(() => document.dispatchEvent(new Event('change-trigger')));
  await page.getByText('Replacement', { exact: true }).waitFor();
  assert.equal(await surface.evaluate((node) => node.isConnected), true);
  await focused(page, 'action');
  await page.keyboard.press('Escape');
  await focused(page, 'anchor');
  await clean(page);

  await page.goto(`${url}?case=nested`);
  await open(page);
  await page.keyboard.press('Tab');
  await focused(page, 'nested-anchor');
  await page.locator('#nested-anchor').click();
  await focused(page, 'nested-action');
  assert.equal(await page.locator('.chayns-popup:popover-open').count(), 2);
  await page.keyboard.press('Escape');
  await focused(page, 'nested-anchor');
  assert.equal(await page.locator('.chayns-popup').count(), 1);
  await page.keyboard.press('Escape');
  await focused(page, 'anchor');
  await clean(page);

  await page.goto(`${url}?case=transform-clip`);
  await open(page);
  await page.locator('#outside').click();
  await focused(page, 'outside');
  assert.equal(await page.locator('.chayns-popup').count(), 0);
  await open(page);
  await page.keyboard.press('Tab');
  await page.waitForFunction(() => !document.querySelector('.chayns-popup'));
  await clean(page);

  await page.goto(`${url}?case=combined`);
  await page.locator('#open-modal').click();
  await page.locator('#anchor').waitFor();
  await trackOpenResources(page);
  // Keep the browser driver's own actionability observers out of the resource counts.
  const resources = await page.evaluate(async (timeout) => {
    document.querySelector('#anchor').click();
    const deadline = window.performance.now() + timeout;
    while (
      !document.querySelector('#action') ||
      window.popupResources().some((count) => count === 0)
    ) {
      if (window.performance.now() >= deadline) throw new Error('Popup resources did not settle');
      await new Promise((resolve) => window.setTimeout(resolve, 16));
    }
    const before = window.popupResources();
    document.dispatchEvent(new Event('remove-popup-root'));
    await Promise.resolve();
    return {
      before,
      after: window.popupResources(),
      orphan: !!document.querySelector('.chayns-popup, #anchor'),
    };
  }, timeout);
  assert.ok(resources.before.every((count) => count > 0));
  assert.deepEqual(
    resources.after,
    [0, 0, 0, 0],
    'Unmount releases document listeners, frames, resize and mutation observers',
  );
  assert.equal(resources.orphan, false);
  await clean(page);

  await page.goto(`${url}?case=host-order`);
  await open(page);
  await page.locator('#action').evaluate((action) => {
    const box = action.getBoundingClientRect();
    const hostOverlay = document.createElement('div');
    hostOverlay.id = 'host-overlay';
    hostOverlay.popover = 'manual';
    hostOverlay.style.cssText = `position:fixed;inset:auto;margin:0;top:${box.y}px;left:${box.x}px;width:${box.width}px;height:${box.height}px`;
    document.body.append(hostOverlay);
    hostOverlay.showPopover();
  });
  assert.equal(
    await page.locator('#action').evaluate((node) => {
      const box = node.getBoundingClientRect();
      return document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)?.id;
    }),
    'host-overlay',
  );
  await page.locator('#host-overlay').evaluate((node) => node.remove());
  await page.locator('#action').evaluate((action) => {
    const box = action.getBoundingClientRect();
    const later = document.createElement('dialog');
    later.innerHTML = '<button id="later-action">Later dialog</button>';
    later.style.cssText = `position:fixed;inset:auto;margin:0;top:${box.y}px;left:${box.x}px;width:${box.width}px;height:${box.height}px`;
    document.body.append(later);
    later.showModal();
  });
  await focused(page, 'later-action');
  assert.equal(await page.locator('.chayns-popup:popover-open').count(), 1);
  assert.equal(
    await page.locator('#action').evaluate((node) => {
      const box = node.getBoundingClientRect();
      return document
        .elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
        ?.closest('dialog')?.tagName;
    }),
    'DIALOG',
  );
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('dialog').open);
  assert.equal(await page.locator('.chayns-popup:popover-open').count(), 1);
  await clean(page);
}

async function checkFallback(browser, url) {
  const page = await browser.newPage({ viewport: { width: 421, height: 844 } });
  page.setDefaultTimeout(timeout);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  try {
    await page.addInitScript(() => {
      Object.defineProperty(window.HTMLElement.prototype, 'showPopover', { value: undefined });
      const closest = window.Element.prototype.closest;
      window.Element.prototype.closest = function (selector) {
        if (selector === 'dialog:modal')
          throw new window.DOMException('Unsupported selector', 'SyntaxError');
        return closest.call(this, selector);
      };
    });
    await page.goto(`${url}?case=outer-modal`);
    await open(page);
    await settle(page);
    assert.equal(await page.locator('#modal .chayns-popup').count(), 1);
    assert.equal(await page.locator('.chayns-popup[popover]').count(), 0);
    await page.keyboard.press('Escape');
    await focused(page, 'anchor');
    await clean(page);
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
}

const serverMarkup = renderToString(
  createElement(
    StrictMode,
    null,
    createElement(
      Popup,
      { interactiveContent: true, defaultOpen: true },
      createElement(Popup.Trigger, null, 'SSR trigger'),
      createElement(Popup.Content, { 'aria-label': 'SSR actions' }, 'Deferred content'),
    ),
  ),
);
assert.match(serverMarkup, /SSR trigger/);
assert.doesNotMatch(serverMarkup, /Deferred content/);

const builtAssets = [
  'core/dist/components/popup/Popup.js',
  'core/dist/components/popup/usePopupDismissal.js',
  'core/dist/components/popup/usePopupPortal.js',
  'core/dist/components/popup/usePopupTopLayer.js',
  'core/dist/hooks/useOverlayPosition.js',
  'core/dist/hooks/overlayViewport.js',
  'core/dist/popup.css',
  'tokens/dist/scoped.css',
];
const fingerprint = createHash('sha256');
for (const asset of builtAssets) {
  fingerprint.update(asset);
  fingerprint.update(await readFile(resolve(fixture, '../../packages', asset)));
}

try {
  await build({
    root: fixture,
    configFile: false,
    plugins: [react()],
    build: { outDir: output, emptyOutDir: true },
    define: { 'process.env.NODE_ENV': JSON.stringify('development') },
  });
  const server = await preview({
    root: fixture,
    configFile: false,
    build: { outDir: output },
    preview: { host: '127.0.0.1', port: 0 },
  });
  try {
    const engine = process.env.POPUP_BROWSER === 'webkit' ? webkit : chromium;
    const browser = await engine.launch();
    try {
      const url = server.resolvedUrls.local[0];
      const errors = [];
      const page = await browser.newPage({ viewport: { width: 851, height: 844 } });
      page.setDefaultTimeout(timeout);
      page.on('pageerror', (error) => errors.push(error.message));
      for (const width of [851, 421]) {
        await page.setViewportSize({ width, height: 844 });
        for (const variant of cases) {
          try {
            await checkVariant(page, url, variant);
          } catch (error) {
            throw new Error(`${variant} at ${width}px`, { cause: error });
          }
        }
        console.log(
          `${engine.name()} ${browser.version()}, ${width}px: ${cases.length}/${cases.length}`,
        );
      }
      await checkInteractions(page, url);
      await checkSafeArea(page, url);
      assert.deepEqual(errors, []);
      await checkFallback(browser, url);
      console.log(
        `Interaction cases passed. Local Core/Scoped Tokens SHA-256 ${fingerprint.digest('hex')}`,
      );
    } finally {
      await browser.close();
    }
  } finally {
    await server.close();
  }
} finally {
  await rm(output, { recursive: true, force: true });
}
