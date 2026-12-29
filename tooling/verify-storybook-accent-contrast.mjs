import assert from 'node:assert/strict';
import { hasColorContrast, resolveThemeColors } from '../packages/tokens/dist/index.js';

function opaqueHex(color) {
  const channels = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(color);
  assert.ok(channels, `Expected an opaque RGB color, got ${color}`);
  return (
    '#' +
    channels
      .slice(1)
      .map((value) => Number(value).toString(16).padStart(2, '0'))
      .join('')
  );
}

async function checkContrast(locator, state) {
  const { foreground, background, accent, surface } = await locator.evaluate(async (node) => {
    await Promise.all(node.getAnimations().map((animation) => animation.finished));
    const style = globalThis.getComputedStyle(node);
    // The calendar paints the range on the cell behind the transparent day button.
    const cell = node.closest('[data-in-range]');
    const background =
      cell && style.backgroundColor === 'rgba(0, 0, 0, 0)'
        ? globalThis.getComputedStyle(cell).backgroundColor
        : style.backgroundColor;
    return {
      foreground: style.color,
      background,
      accent: style.getPropertyValue('--accent').trim(),
      surface: style.getPropertyValue('--surface-alt').trim(),
    };
  });
  assert.equal(opaqueHex(foreground), accent, state);
  assert.equal(opaqueHex(background), surface, state);
  assert.ok(
    hasColorContrast(accent, surface, 4.5),
    `${state}: ${accent} on ${surface} is below 4.5:1`,
  );
}

async function verifyAlternateSurface(page, open) {
  await open('core-button--ghost');
  const ghost = page.getByRole('button', { name: 'Optionen' });
  await ghost.hover();
  await checkContrast(ghost, 'Ghost button hover');

  await page.mouse.move(0, 0);
  await ghost.focus();
  await page.keyboard.down('Space');
  try {
    await checkContrast(ghost, 'Ghost button keyboard press');
  } finally {
    await page.keyboard.up('Space');
  }

  await open('core-combobox--single-select');
  const option = page.getByRole('option', { name: 'Design', selected: true });
  await option.waitFor();
  await checkContrast(option, 'Selected active option');
  await option.hover();
  await checkContrast(option, 'Selected option hover');

  await open('core-calendardatepicker--week-range');
  const day = page.getByRole('button', { name: /15\. Dezember 2026/ });
  await day.hover();
  await checkContrast(day, 'Calendar day hover');
  await day.click();
  await checkContrast(
    page.locator('button[aria-current="date"]'),
    'Today inside the highlighted week',
  );
}

async function checkLightButton(button, state, pressed) {
  // Computed colors exclude the brightness filter. Sample the painted fill inside
  // the left padding, away from the rounded edge, icon and label.
  const screenshot = await button.screenshot({ animations: 'disabled', scale: 'css' });
  const result = await button.evaluate(async (node, png) => {
    const image = new globalThis.Image();
    image.src = `data:image/png;base64,${png}`;
    await image.decode();
    const canvas = node.ownerDocument.createElement('canvas');
    const context = canvas.getContext('2d');
    const style = globalThis.getComputedStyle(node);
    const x = Math.floor(parseFloat(style.paddingLeft) / 2);
    const y = Math.floor(image.height / 2);
    context.drawImage(image, x, y, 1, 1, 0, 0, 1, 1);
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
    return {
      hover: node.matches(':hover'),
      active: node.matches(':active'),
      foreground: style.color,
      background: `rgb(${r}, ${g}, ${b})`,
    };
  }, screenshot.toString('base64'));
  assert.equal(result.hover, true, state);
  assert.equal(result.active, pressed, state);
  // The light theme's white label stays white under the brightness increase.
  const foreground = opaqueHex(result.foreground);
  const background = opaqueHex(result.background);
  assert.equal(foreground, '#ffffff', state);
  assert.ok(
    hasColorContrast(foreground, background, 4.5),
    `${state}: white on ${background} is below 4.5:1`,
  );
}

export async function verifyAccentContrast(page, story) {
  async function open(id, mode, input) {
    await story(`${id}&globals=colorMode:${mode};accentColor:${encodeURIComponent(input)}`);
    const root = page.locator(`html.theme-${mode}`);
    await root.waitFor({ state: 'attached' });
    const accent = await root.evaluate((node) =>
      globalThis.getComputedStyle(node).getPropertyValue('--accent').trim(),
    );
    assert.equal(accent, resolveThemeColors(input)[`--theme-accent-${mode}`]);
  }

  const defaultBlue = '#005eb8';
  const customOrange = '#e56a06';

  for (const input of [defaultBlue, customOrange]) {
    await open('core-button--all-variants', 'light', input);
    for (const name of ['Erstellen', 'Antworten']) {
      const button = page.getByRole('button', { name });
      await button.hover();
      await checkLightButton(button, `${input} ${name} hover`, false);
      await page.mouse.down();
      try {
        await checkLightButton(button, `${input} ${name} press`, true);
      } finally {
        await page.mouse.up();
      }
    }
  }

  await verifyAlternateSurface(page, (id) => open(id, 'dark', defaultBlue));
  await verifyAlternateSurface(page, (id) => open(id, 'light', customOrange));
}
