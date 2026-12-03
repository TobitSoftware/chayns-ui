import assert from 'node:assert/strict';

export async function verifyNativeControls(page, origin) {
  async function story(id) {
    await page.goto(`${origin}/iframe.html?id=${id}&viewMode=story`, {
      waitUntil: 'domcontentloaded',
    });
  }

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
}
