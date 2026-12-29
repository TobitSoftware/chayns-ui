import assert from 'node:assert/strict';
import { hasColorContrast } from '../packages/tokens/dist/index.js';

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

export async function verifyAccentContrast(page, story) {
  async function darkStory(id) {
    await story(`${id}&globals=colorMode:dark`);
    await page.locator('html.theme-dark').waitFor({ state: 'attached' });
  }

  await darkStory('core-button--ghost');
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

  await darkStory('core-combobox--single-select');
  const option = page.getByRole('option', { name: 'Design', selected: true });
  await option.waitFor();
  await checkContrast(option, 'Selected active option');
  await option.hover();
  await checkContrast(option, 'Selected option hover');

  await darkStory('core-calendardatepicker--week-range');
  const day = page.getByRole('button', { name: /15\. Dezember 2026/ });
  await day.hover();
  await checkContrast(day, 'Calendar day hover');
  await day.click();
  await checkContrast(
    page.locator('button[aria-current="date"]'),
    'Today inside the highlighted week',
  );
}
