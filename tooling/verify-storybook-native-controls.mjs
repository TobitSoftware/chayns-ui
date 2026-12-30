import { verifyProfileImage } from './verify-storybook-profile-image.mjs';
import { verifyAccordionIconActions } from './verify-storybook-accordion-icon-actions.mjs';
import { verifyResponsiveCore } from './verify-storybook-responsive-core.mjs';
import {
  verifyAccordionActions,
  verifyAlignedBadges,
  verifyResponsiveActions,
  verifyNestedReorder,
} from './verify-storybook-accordion-actions.mjs';
import assert from 'node:assert/strict';
import { pressTab } from './press-tab.mjs';
import { verifySegmentedControl } from './verify-storybook-segmented-control.mjs';
import { verifyPopupSubmenu } from './verify-storybook-popup-submenu.mjs';
import { verifyCompactProgress } from './verify-storybook-compact-progress.mjs';
import { verifyAccentContrast } from './verify-storybook-accent-contrast.mjs';

export async function verifyNativeControls(page, origin) {
  async function story(id) {
    await page.goto(`${origin}/iframe.html?id=${id}&viewMode=story`, {
      waitUntil: 'domcontentloaded',
    });
  }

  // Synthetic DOM events cannot trigger CSS :hover or the browser's End-key scrolling.
  await story('tokens-scrollbars--native-scrollbars');
  await verifyScrollbars(page);
  await verifyAccentContrast(page, story);
  await verifyPopupSubmenu(page.context(), origin);
  await verifyCompactProgress(page, story);

  for (const [id, finalTab] of [
    ['layout-tabs--workspace-tabs', 'Calendar'],
    ['layout-tabs--underline-editable', 'New view 1'],
  ]) {
    await story(id);
    // The editable story removes Calendar during play, moving Tasks under the pointer.
    await page.getByRole('tab', { name: finalTab, selected: true }).waitFor();
    const tasks = page.getByRole('tab', { name: 'Tasks' });
    await page.evaluate(() => globalThis.document.fonts.ready);
    await verifyRemoveHover(tasks, '--on-accent');
    await tasks.click();
    await verifyRemoveHover(tasks, '--accent');
  }

  await verifyActivityChevrons(page, story);
  await verifyProfileImage(page, story);
  await story('core-combobox--empty-selection');
  const provider = page.getByRole('button', { name: 'Anbietertyp' });
  await provider.waitFor();
  await page.evaluate(() => globalThis.document.fonts.ready);
  const position = await provider.boundingBox();
  const label = page.getByText('Anbietertyp', { exact: true });
  assert.equal(await label.count(), 1);
  assert.equal(await provider.innerText(), 'Anbietertyp');
  await provider.press('Enter');
  await page.getByRole('listbox', { name: 'Anbietertyp' }).waitFor();
  assert.equal(await label.count(), 1);
  await page.getByRole('option', { name: 'Privat' }).press('Enter');
  assert.equal(await provider.innerText(), 'Privat');
  assert.equal(await label.count(), 1);
  assert.ok((await label.boundingBox()).y < position.y);
  assert.deepEqual(await provider.boundingBox(), position);

  // Synthetic Tab resolves its target before keydown. Exercise native portal traversal.
  await story('core-combobox--tab-order');
  const category = page.getByRole('button', { name: 'Kategorie' });
  for (const [shift, name] of [
    [false, 'Weiter'],
    [true, 'Zurück'],
  ]) {
    await category.press('Enter');
    await page.getByRole('option', { name: 'Design' }).waitFor();
    await page.keyboard.press('Space');
    await pressTab(page, { shift });
    assert.equal(await category.getAttribute('aria-expanded'), 'false');
    assert.ok(await page.getByRole('button', { name }).evaluate((node) => node.matches(':focus')));
  }

  await verifyRadioHostStyles(page, story);
  await verifyMessageRendering(page, story);
  await verifyAccordionHover(page, story);
  await verifyAccordionActions(page, origin);
  await verifyAccordionIconActions(page, origin);
  await verifyAlignedBadges(page, origin);
  await verifyResponsiveActions(page, origin);
  const previousSize = page.viewportSize();
  await verifyNestedReorder(page, origin);
  await verifyResponsiveCore(page, origin);
  if (previousSize) await page.setViewportSize(previousSize);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    await verifyActivityChevrons(page, story);
    await story('core-accordion--standalone');
    const header = page.getByRole('button', { name: 'Was ist chayns UI?' });
    const panel = page.locator('.chayns-accordion__panel');
    await header.press('Enter');
    assert.equal(await header.getAttribute('aria-expanded'), 'true');
    assert.ok((await panel.boundingBox()).height > 0);
    assert.equal(await panel.evaluate((node) => node.getAnimations({ subtree: true }).length), 0);
    await header.press('Space');
    assert.equal(await header.getAttribute('aria-expanded'), 'false');
    assert.equal((await panel.boundingBox()).height, 0);
    assert.equal(await panel.evaluate((node) => node.inert), true);
  } finally {
    await page.emulateMedia({ reducedMotion: null });
  }

  await verifyImageCropLoading(page, story);
  await verifySegmentedControl(page, story);

  await story('core-rangeslider--coincident-handles');
  const lower = page.getByRole('slider', { name: 'Mindestpreis' });
  const upper = page.getByRole('slider', { name: 'Höchstpreis' });
  await lower.press('ArrowRight');
  assert.equal(await lower.inputValue(), '50', 'Lower thumb stops at the upper bound.');
  await lower.press('ArrowLeft');
  assert.equal(await lower.inputValue(), '45', 'Lower thumb moves independently.');
  await upper.press('ArrowRight');
  assert.equal(await upper.inputValue(), '55', 'Upper thumb moves independently.');
  await page.locator('.chayns-range-slider__rail').click({ position: { x: 10, y: 12 } });
  assert.ok(Number(await lower.inputValue()) < 45, 'A click moves a thumb without dragging.');

  await story('core-fileupload--upload-states');
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Dateien auswählen' }).click();
  await (
    await chooser
  ).setFiles({
    name: 'Angebot.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('report'),
  });
  assert.equal(await page.locator('input[type=file]').inputValue(), '');

  await story('core-contextmenu--secondary-actions');
  const contextTrigger = page.getByRole('button', { name: 'Dateiaktionen' });
  const menu = page.getByRole('menu', { name: 'Dateiaktionen' });
  await contextTrigger.waitFor();
  await page.waitForFunction(() => {
    const button = globalThis.document.querySelector('button[aria-label="Dateiaktionen"]');
    return (
      button === globalThis.document.activeElement &&
      button?.getAttribute('aria-expanded') === 'false'
    );
  });
  await page.getByText('Angebot.pdf').click({ button: 'right' });
  await menu.waitFor();
  await page.keyboard.press('End');
  assert.equal(
    await menu
      .getByRole('menuitem', { name: 'Löschen' })
      .evaluate((node) => node === node.ownerDocument.activeElement),
    true,
  );
  await page.keyboard.press('Escape');
  await menu.waitFor({ state: 'hidden' });
  assert.equal(
    await contextTrigger.evaluate((node) => node === node.ownerDocument.activeElement),
    true,
  );

  await verifyContextMenuScroll(page, story);
  await verifyContextMenuAlignment(page, story);
  await verifyCalendarRange(page, story);

  await story('core-commandpalette--search-results');
  const paletteTrigger = page.getByRole('button', { name: 'Befehlspalette öffnen' });
  const dialog = page.getByRole('dialog', { name: 'Befehlspalette' });
  await paletteTrigger.waitFor();
  await page.waitForFunction(() => {
    const button = globalThis.document.querySelector('#storybook-root button');
    return (
      button === globalThis.document.activeElement &&
      !globalThis.document.querySelector('dialog[open]')
    );
  });
  await paletteTrigger.click();
  const search = dialog.getByRole('searchbox', { name: 'Aktionen suchen' });
  assert.equal(await search.evaluate((node) => node === node.ownerDocument.activeElement), true);
  await search.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => {
    const button = globalThis.document.querySelector('#storybook-root button');
    return button === globalThis.document.activeElement;
  });

  await story('core-icon--default');
  const icon = page.getByRole('img', { name: 'Person' });
  const regular = icon.locator('.chayns-icon__weight').first();
  const solid = icon.locator('.chayns-icon__weight--active');
  await page.mouse.move(0, 0);
  await regular.waitFor({ state: 'visible' });
  await solid.waitFor({ state: 'hidden' });
  await icon.hover();
  await solid.waitFor({ state: 'visible' });
  await regular.waitFor({ state: 'hidden' });
  await page.mouse.move(0, 0);
  await regular.waitFor({ state: 'visible' });
  await solid.waitFor({ state: 'hidden' });

  await story('core-list--active');
  const activeItems = page.getByRole('listitem');
  await activeItems.first().waitFor();
  for (const item of await activeItems.all()) {
    const backgrounds = () =>
      item.evaluate((node) =>
        [
          node,
          node.querySelector('.chayns-list-item__hover-actions-viewport'),
          node.querySelector('.chayns-list-item__hover-actions'),
        ].map((part) => globalThis.getComputedStyle(part).backgroundColor),
      );
    const restingBackgrounds = await backgrounds();
    await item.getByRole('link').hover();
    assert.deepEqual(await backgrounds(), restingBackgrounds);
    const action = item.getByRole('button', { name: 'Erledigen' });
    await action.hover();
    assert.deepEqual(await backgrounds(), restingBackgrounds);
    assert.equal(
      await action.evaluate((node) => globalThis.getComputedStyle(node).backgroundColor),
      'rgba(0, 0, 0, 0)',
    );
    await page.mouse.move(0, 0);
  }

  await story('core-splitbutton--ghost-without-elevation');
  const ghostButtons = page.locator('#storybook-root').getByRole('button');
  await ghostButtons.first().waitFor();
  for (const button of await ghostButtons.all()) {
    const styles = () =>
      button.evaluate((node) => {
        const { boxShadow, transform, filter } = globalThis.getComputedStyle(node);
        return { boxShadow, transform, filter };
      });
    await button.hover();
    assert.deepEqual(await styles(), { boxShadow: 'none', transform: 'none', filter: 'none' });
    assert.equal(await button.locator('.chayns-icon__weight--active').isVisible(), true);
    await page.mouse.down();
    try {
      assert.equal(await button.evaluate((node) => node.matches(':active')), true);
    } finally {
      await page.mouse.up();
    }
    await page.keyboard.press('Escape');
    await page.mouse.move(0, 0);
  }
  await story('core-splitbutton--ghost-without-elevation');
  await ghostButtons.first().waitFor();
  for (const button of await ghostButtons.all()) {
    await pressTab(page);
    assert.equal(await button.evaluate((node) => node.matches(':focus-visible')), true);
    await button.hover();
    await button.evaluate((node) =>
      Promise.all(node.getAnimations().map((animation) => animation.finished)),
    );
    const { boxShadow, transform } = await button.evaluate((node) => {
      const style = globalThis.getComputedStyle(node);
      return { boxShadow: style.boxShadow, transform: style.transform };
    });
    assert.notEqual(boxShadow, 'none');
    assert.equal(transform, 'none');
  }
}

async function verifyMessageRendering(page, story) {
  await story('core-messagebubble--short-content');
  // The story resizes each bubble in play, which also triggers a contrast measurement.
  await page.waitForFunction(
    () =>
      globalThis.__STORYBOOK_ADDONS_CHANNEL__.last('storyRendered')?.[0] ===
      'core-messagebubble--short-content',
  );
  const sharedReads = await page.evaluate(async () => {
    const surfaces = Array.from(
      globalThis.document.querySelectorAll('.chayns-message-bubble__surface'),
    );
    const frame = () => new Promise((resolve) => globalThis.requestAnimationFrame(resolve));
    // Let the final story resize finish before instrumenting a single color change.
    await globalThis.document.fonts.ready;
    await frame();
    await frame();
    const proto = globalThis.CanvasRenderingContext2D.prototype;
    const read = proto.getImageData;
    let reads = 0;
    proto.getImageData = function (...args) {
      reads++;
      return read.apply(this, args);
    };
    try {
      for (const node of surfaces) {
        node.style.backgroundColor = 'white';
        node.style.color = 'black';
      }
      // The mutation observer queues its measurement in the next frame.
      await Promise.resolve();
      await frame();
      return reads;
    } finally {
      proto.getImageData = read;
    }
  });
  assert.equal(sharedReads, 2);
  // MBUB-013 rounds up to thousandths. React can commit the resulting state
  // several frames after the measurement on a busy runner.
  const waitForOpacities = (expected) =>
    page.waitForFunction((values) => {
      const times = globalThis.document.querySelectorAll('.chayns-message-bubble time');
      return (
        times.length === values.length &&
        values.every((value, i) => Number(times[i].style.opacity) === value)
      );
    }, expected);
  await waitForOpacities([0.538, 0.538, 0.538]);
  await page.locator('#short-own .chayns-message-bubble__surface').evaluate((node) => {
    node.style.color = 'rgb(100, 100, 100)';
  });
  await waitForOpacities([0.885, 0.538, 0.538]);

  await story('core-messagecomposer--dictation-paused');
  await page.getByRole('button', { name: 'Diktierung fortsetzen' }).waitFor();
  const redraws = await page
    .locator('.chayns-message-composer__dictation-waveform')
    .evaluate(async (canvas) => {
      const context = canvas.getContext('2d');
      const clear = context.clearRect;
      const frame = () => new Promise((resolve) => globalThis.requestAnimationFrame(resolve));
      await frame();
      await frame();
      let count = 0;
      context.clearRect = function (...args) {
        count++;
        clear.apply(this, args);
      };
      try {
        for (let i = 0; i < 5; i++) await frame();
        const idle = count;
        canvas.style.color = 'red';
        await frame();
        await frame();
        return { idle, count };
      } finally {
        context.clearRect = clear;
      }
    });
  assert.deepEqual(redraws, { idle: 0, count: 1 });
}

async function verifyAccordionHover(page, story) {
  for (const [id, title, hasSearch] of [
    ['standalone', 'Was ist chayns UI?', false],
    ['wrapped', 'Benachrichtigungen', false],
    ['list', 'Q3-Budget', false],
    ['search-header-hover', 'Teammitglieder', true],
  ]) {
    await page.mouse.move(0, 0);
    await story(`core-accordion--${id}`);
    const header = page.getByRole('button', { name: title });
    await header.waitFor();
    await page.locator('body:not(.sb-preparing-story)').waitFor();
    // List.play reopens the budget item. Let it finish before testing the closed state.
    if (id === 'list') {
      await page.waitForFunction(
        () =>
          globalThis.__STORYBOOK_ADDONS_CHANNEL__.last('storyRendered')?.[0] ===
          'core-accordion--list',
      );
    }
    const surface = hasSearch ? page.locator('.chayns-accordion__search-header') : header;
    if ((await header.getAttribute('aria-expanded')) === 'true') await header.click();
    await page.mouse.move(0, 0);
    const color = () =>
      surface.evaluate((node) => globalThis.getComputedStyle(node).backgroundColor);
    // Closing an initially open item can start a hover fade under the pointer.
    // Wait only for the idle baseline. The opening assertion must stay immediate.
    await surface.evaluate(async (node) => {
      await Promise.allSettled(node.getAnimations().map((animation) => animation.finished));
    });
    const idle = await color();
    await header.hover();
    const hovered = await surface.elementHandle();
    await page.waitForFunction(
      ([node, baseline]) => globalThis.getComputedStyle(node).backgroundColor !== baseline,
      [hovered, idle],
      { timeout: 2000 },
    );
    if (hasSearch) {
      const bounds = await surface.boundingBox();
      assert.ok(bounds);
      const { x, y, width, height } = bounds;
      for (const [left, top] of [
        [x + 4, y + height / 2],
        [x + width / 2, y + height - 3],
        [x + width - 4, y + height / 2],
      ]) {
        await page.mouse.move(left, top);
        const hit = await header.evaluate(
          (button, point) => {
            const target = button.ownerDocument.elementFromPoint(point.left, point.top);
            return (
              button.contains(target) && globalThis.getComputedStyle(target).cursor === 'pointer'
            );
          },
          { left, top },
        );
        assert.ok(hit, 'Collapsed search header must be clickable across the hover surface');
      }
      await page.mouse.click(x + width - 4, y + height / 2);
    } else {
      await header.click();
    }
    assert.equal(await header.getAttribute('aria-expanded'), 'true');
    assert.equal(await color(), idle, `${id}: opening should immediately clear hover`);
    await page.mouse.move(0, 0);
    await header.hover();
    assert.equal(await color(), idle, `${id}: expanded header should have no hover`);
  }

  await page.mouse.move(0, 0);
  await story('core-accordion--disabled');
  const disabled = page.getByRole('button', { name: 'Nicht verfügbar' });
  const idle = await disabled.evaluate((node) => globalThis.getComputedStyle(node).backgroundColor);
  await disabled.hover();
  assert.equal(
    await disabled.evaluate((node) => globalThis.getComputedStyle(node).backgroundColor),
    idle,
  );
}

async function verifyScrollbars(page) {
  const region = page.getByRole('region', { name: 'Scrollbarer Bereich' });
  await region.waitFor();
  const button = region.getByRole('button');
  const leave = () => page.mouse.move(0, 0);
  await leave();
  const initial = await region.evaluate((node) => {
    const style = globalThis.getComputedStyle(node);
    const probe = node.ownerDocument.createElement('span');
    node.append(probe);
    const colors = (value) => {
      probe.style.scrollbarColor = value;
      return globalThis.getComputedStyle(probe).scrollbarColor;
    };
    const hidden = colors('transparent transparent');
    const visible = colors('var(--border) transparent');
    probe.remove();
    return {
      hidden,
      visible,
      width: node.clientWidth,
      overflowing: node.scrollHeight > node.clientHeight,
      gutter: style.scrollbarGutter,
      scrollbarWidth: style.scrollbarWidth,
      desktop: globalThis.matchMedia('(hover: hover) and (forced-colors: none)').matches,
    };
  });
  assert.ok(initial.overflowing);
  assert.equal(initial.gutter, 'auto');
  if (initial.desktop) {
    const color = () => region.evaluate((node) => globalThis.getComputedStyle(node).scrollbarColor);
    const width = () => region.evaluate((node) => node.clientWidth);
    assert.equal(initial.scrollbarWidth, 'thin');
    assert.notEqual(initial.hidden, initial.visible);
    assert.equal(await color(), initial.hidden);
    await region.hover();
    assert.equal(await color(), initial.visible);
    assert.equal(await width(), initial.width);
    await button.focus();
    await leave();
    assert.ok(await button.evaluate((node) => node.ownerDocument.activeElement === node));
    assert.equal(await color(), initial.visible);
    await button.blur();
    assert.equal(await color(), initial.hidden);
    assert.equal(await width(), initial.width);
  }
  await region.press('End');
  await page.waitForFunction(
    () => globalThis.document.querySelector('#storybook-root [role="region"]').scrollTop > 0,
  );
}

async function verifyRemoveHover(tab, color) {
  assert.equal(await tab.getAttribute('aria-selected'), String(color === '--accent'));
  const remove = tab.locator('[data-tabs-remove]');
  await remove.hover();
  await tab.locator('[data-tabs-remove]:hover').waitFor();
  const result = await remove.evaluate((node, token) => {
    const probe = node.ownerDocument.createElement('span');
    probe.style.position = 'fixed';
    probe.style.pointerEvents = 'none';
    probe.style.inlineSize = 'calc(var(--icon) + 2 * var(--k2))';
    probe.style.backgroundColor = `color-mix(in srgb, var(${token}) 14%, transparent)`;
    node.parentElement.append(probe);
    const style = globalThis.getComputedStyle(node);
    const bounds = node.getBoundingClientRect();
    const values = {
      background: style.backgroundColor,
      expectedBackground: globalThis.getComputedStyle(probe).backgroundColor,
      radius: style.borderRadius,
      width: bounds.width,
      height: bounds.height,
      expectedWidth: probe.getBoundingClientRect().width,
    };
    probe.remove();
    return values;
  }, color);
  assert.equal(result.background, result.expectedBackground);
  assert.equal(result.radius, '4px');
  assert.ok(Math.abs(result.width - result.height) < 0.05);
  assert.ok(Math.abs(result.width - result.expectedWidth) < 0.05);
}

async function verifyImageCropLoading(page, story) {
  let releaseImage;
  const imageReady = new Promise((resolve) => {
    releaseImage = resolve;
  });
  const imageUrl = '**/app-icon-main.png';
  const holdImage = async (route) => {
    await imageReady;
    await route.continue();
  };
  await page.route(imageUrl, holdImage);
  try {
    await story('core-imagecrop--with-preview');
    await page.getByRole('status').filter({ hasText: 'Lädt …' }).waitFor();
    releaseImage();
    const crop = page.getByLabel('Ausschnitt', { exact: true });
    await crop.waitFor();
    assert.equal(await page.getByText('Lädt …', { exact: true }).count(), 0);
    const gap = await crop.evaluate((node) => {
      const root = node.closest('.chayns-image-crop');
      const upload = root.querySelector('.chayns-file-upload__zone');
      return {
        gap: node.getBoundingClientRect().top - upload.getBoundingClientRect().bottom,
        spacing: Number.parseFloat(globalThis.getComputedStyle(root).rowGap),
      };
    });
    assert.ok(Math.abs(gap.gap - gap.spacing) <= 1, 'ImageCrop uses a single layout gap.');
    await page.getByRole('button', { name: 'Bild auswählen' }).focus();
    await pressTab(page);
    assert.equal(await crop.evaluate((node) => node === node.ownerDocument.activeElement), true);
  } finally {
    releaseImage();
    await page.unroute(imageUrl, holdImage);
  }
}

async function verifyContextMenuScroll(page, story) {
  await story('core-contextmenu--scoped-content');
  const scope = page.locator('#storybook-root .chayns-ui');
  const trigger = page.getByRole('button', { name: 'Dateiaktionen' });
  const surface = scope.locator('.admin-menu');
  const first = surface.getByRole('menuitem').first();
  await scope.waitFor();
  await page.addStyleTag({
    content: `
    #storybook-root .chayns-ui { height: 350px; overflow: auto; }
    .chayns-context-menu__scope { padding-block: 950px 1000px; }
  `,
  });
  await scope.evaluate((node) => {
    node.scrollTop = 850;
    node.addEventListener('focusin', (event) => {
      if (event.target.matches('[role="menuitem"]')) {
        node.dataset.focusPlacement =
          event.target.closest('.admin-menu').dataset.placement ?? 'missing';
      }
    });
  });
  const scroll = () =>
    scope.evaluate((node) => [node.ownerDocument.defaultView.scrollY, node.scrollTop]);
  // First hover requests the solid icon font, which can move the text baseline.
  await trigger.hover();
  await page.evaluate(async () => {
    await new Promise(globalThis.requestAnimationFrame);
    await globalThis.document.fonts.ready;
  });
  const initial = await scroll();
  assert.equal(initial[1], 850);
  for (const gesture of ['click', 'right', 'late-transform']) {
    await scope.evaluate((node, late) => {
      node.style.transform = late ? 'none' : 'translateZ(0)';
      delete node.dataset.focusPlacement;
    }, gesture === 'late-transform');
    if (gesture === 'right') await page.getByText('Angebot.pdf').click({ button: 'right' });
    else await trigger.click();
    await first.waitFor();
    assert.equal(await first.evaluate((node) => node === node.ownerDocument.activeElement), true);
    assert.equal(await scope.getAttribute('data-focus-placement'), 'bottom');
    assert.equal(await trigger.getAttribute('aria-haspopup'), 'menu');
    assert.equal(await surface.getAttribute('role'), null);
    assert.deepEqual(await scroll(), initial, `${gesture}: open`);
    if (gesture === 'late-transform') {
      assert.equal(await surface.getAttribute('popover'), null);
      await scope.evaluate((node) => {
        node.style.transform = 'translateZ(0)';
      });
    }
    await scope.locator('.admin-menu:popover-open').waitFor();
    const geometry = await first.evaluate(async (item) => {
      const doc = item.ownerDocument;
      const button = doc.querySelector('button[aria-label="Dateiaktionen"]');
      const menu = item.closest('.admin-menu');
      const samples = [];
      for (let i = 0; i < 3; i++) {
        await new Promise(globalThis.requestAnimationFrame);
        const box = item.getBoundingClientRect();
        const hit = doc.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
        samples.push({
          gap: menu.getBoundingClientRect().top - button.getBoundingClientRect().bottom,
          hit: item.contains(hit),
        });
      }
      return samples;
    });
    for (const sample of geometry) {
      assert.ok(Math.abs(sample.gap - 4) <= 1, gesture);
      assert.ok(sample.hit, gesture);
    }
    assert.deepEqual(await scroll(), initial, `${gesture}: positioned`);
    if (gesture === 'right') await first.click();
    else await page.keyboard.press('Escape');
    await surface.waitFor({ state: 'detached' });
    assert.equal(await trigger.evaluate((node) => node === node.ownerDocument.activeElement), true);
    assert.deepEqual(await scroll(), initial, `${gesture}: closed`);
  }
}

async function verifyActivityChevrons(page, story) {
  await story('core-activitydisclosure--completed');
  const root = page.locator('.chayns-activity');
  const head = root.getByRole('button', { name: '4 Arbeitsschritte' });
  const step = root.getByRole('button', { name: '4 Quellen im Web gelesen' });
  const check = async (button, open) => {
    assert.equal(await button.getAttribute('aria-expanded'), String(open));
    const icon = button.locator('.chayns-activity__chevron');
    const angle = await icon.evaluate(async (node) => {
      await new Promise(globalThis.requestAnimationFrame);
      const animations = node.getAnimations();
      if (globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches && animations.length)
        throw new Error('Reduced motion must disable chevron transitions');
      await Promise.all(animations.map((animation) => animation.finished));
      const transform = globalThis.getComputedStyle(node).transform;
      const matrix = new globalThis.DOMMatrixReadOnly(transform === 'none' ? undefined : transform);
      return Math.round((Math.atan2(matrix.b, matrix.a) * 180) / Math.PI);
    });
    assert.ok(await icon.locator('.fa-chevron-right').count());
    assert.equal(angle, open ? 90 : 0);
  };
  await check(head, false);
  await head.press('Enter');
  await check(head, true);
  await check(step, false);
  await step.press('Space');
  await check(step, true);
  await check(root.getByRole('button', { name: 'Daten ausgewertet' }), false);
  await step.press('Enter');
  await check(step, false);
  await check(head, true);
  await head.press('Space');
  await check(head, false);
}

async function verifyContextMenuAlignment(page, story) {
  await story('core-contextmenu--alignment');
  const menu = page.locator('.chayns-context-menu');
  async function check(alignment, x, y, expectedSide, expectedEdge, secondary = false) {
    const trigger = page.getByRole('button', { name: alignment, exact: true });
    assert.equal(await trigger.getAttribute('alignment'), null);
    await trigger.evaluate(
      (node, coords) => {
        Object.assign(node.style, {
          position: 'fixed',
          left: coords.x,
          top: coords.y,
          zIndex: '1',
        });
      },
      { x, y },
    );
    if (secondary) await page.getByText(alignment, { exact: true }).click({ button: 'right' });
    else await trigger.click();
    await menu.waitFor();
    const anchor = await trigger.boundingBox();
    const box = await menu.boundingBox();
    const viewport = page.viewportSize();
    const offset = {
      left: anchor.width - box.width,
      center: (anchor.width - box.width) / 2,
      right: 0,
    }[expectedEdge];
    const left = Math.max(0, Math.min(anchor.x + offset, viewport.width - box.width));
    const gap =
      expectedSide === 'top' ? anchor.y - box.y - box.height : box.y - anchor.y - anchor.height;
    assert.ok(Math.abs(gap - 4) <= 1, alignment + ' vertical gap ' + gap);
    assert.ok(Math.abs(box.x - left) <= 1, alignment + ' horizontal position ' + box.x);
    assert.equal(await menu.getAttribute('data-placement'), expectedSide);
    assert.equal(await menu.locator('[role="menuitem"]:focus').count(), 1);
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'detached' });
    assert.equal(await trigger.evaluate((node) => node === node.ownerDocument.activeElement), true);
    await trigger.evaluate((node) => node.removeAttribute('style'));
  }

  for (const side of ['top', 'bottom']) {
    for (const edge of ['left', 'center', 'right']) {
      await check(side + '-' + edge, '50vw', '50vh', side, edge);
    }
  }
  await check('top-left', '0px', '0px', 'bottom', 'left', true);
  await check('bottom-right', 'calc(100vw - 48px)', 'calc(100vh - 48px)', 'top', 'right');
}

async function verifyCalendarRange(page, story) {
  await story('core-calendardatepicker--week-range');
  const grid = page.getByRole('grid');
  const selected = grid.locator('[aria-selected="true"]');
  await grid.waitFor();
  assert.equal(await grid.locator('[data-in-range]').count(), 7);
  assert.equal(await selected.count(), 1);
  assert.equal(await grid.getAttribute('aria-multiselectable'), null);

  const viewport = page.viewportSize();
  try {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await story('core-calendardatepicker--range-selection');
    const summary = page.locator('.chayns-calendar-date-picker__summary [aria-live="polite"]');
    const day = (number) =>
      grid.getByText(String(number), { exact: true }).and(grid.locator('button'));
    const dates = () => selected.allTextContents();
    assert.equal(await grid.getAttribute('aria-multiselectable'), 'true');
    assert.equal(await grid.getAttribute('mode'), null);
    assert.equal(await summary.innerText(), 'Kein Datum gewählt');
    assert.equal(await day(27).isDisabled(), true);
    await day(30).click();
    assert.deepEqual(await dates(), ['30']);
    await day(28).click();
    assert.deepEqual(await dates(), ['28']);
    assert.equal(await grid.locator('[data-in-range]').count(), 0);
    await day(28).click();
    assert.equal(await grid.locator('[data-range-start][data-range-end]').count(), 1);
    assert.deepEqual(await dates(), ['28']);
    await day(29).click();
    assert.deepEqual(await dates(), ['29']);
    await day(31).focus();
    await page.keyboard.press('Enter');
    assert.deepEqual(await dates(), ['29', '30', '31']);
    assert.equal(await grid.locator('[data-selected]').count(), 2);
    await page.keyboard.press('Space');
    assert.deepEqual(await dates(), ['31']);
    const start = await summary.textContent();
    assert.match(start, /31\. Dezember 2026/);
    await page.keyboard.press('ArrowRight');
    assert.equal(await grid.locator('button:focus').innerText(), '1');
    assert.equal(await summary.textContent(), start);
    assert.equal(await day(6).isDisabled(), true);
    await page.keyboard.press('ArrowDown');
    assert.equal(await grid.locator('button:focus').innerText(), '5');
    await page.keyboard.press('Space');
    assert.deepEqual(await dates(), ['1', '2', '3', '4', '5']);
    assert.match(await summary.textContent(), /31\. Dezember 2026 – .*5\. Januar 2027/);
    assert.equal(await grid.locator('button[tabindex="0"]').count(), 1);
    assert.equal(await grid.locator('[data-outside] button').count(), 0);
    assert.ok(await summary.evaluate((node) => node.scrollWidth <= node.clientWidth));
    await page.getByRole('button', { name: 'Vorheriger Monat' }).click();
    assert.deepEqual(await dates(), ['31']);
    assert.equal(await grid.locator('[data-range-start] [data-selected]').count(), 1);
  } finally {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: null });
  }
}

async function verifyRadioHostStyles(page, story) {
  await story('core-radiogroup--in-accordion');
  const groups = page.locator('fieldset.chayns-radio-group');
  await groups.first().waitFor();
  const host = await page.addStyleTag({
    content: `
      fieldset { padding: 0.35em 0.75em 0.625em }
      legend { color: inherit; display: table; padding: 0 }
    `,
  });
  try {
    for (const mode of ['light', 'dark']) {
      const results = await groups.evaluateAll((fields, mode) => {
        const root = globalThis.document.documentElement;
        root.classList.remove('theme-light', 'theme-dark');
        root.classList.add('theme-' + mode);
        return fields.map((field) => {
          const style = globalThis.getComputedStyle(field);
          const legend = field.querySelector('legend');
          const options = field.querySelector('.chayns-radio-group__options');
          return {
            padding: style.padding,
            margin: style.margin,
            border: style.borderWidth,
            text:
              globalThis.getComputedStyle(legend).color ===
              globalThis.getComputedStyle(field.querySelector('label')).color,
            aligned: [legend, options].every(
              (node) => node.getBoundingClientRect().left === field.getBoundingClientRect().left,
            ),
          };
        });
      }, mode);
      const expected = { padding: '0px', margin: '0px', border: '0px', text: true, aligned: true };
      assert.deepEqual(results, Array(4).fill(expected), mode);
    }
  } finally {
    await host.evaluate((style) => style.remove());
  }
}
