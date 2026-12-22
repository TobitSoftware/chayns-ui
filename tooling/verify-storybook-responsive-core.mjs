import assert from 'node:assert/strict';

export async function verifyResponsiveCore(page, origin) {
  const story = async (id, selector) => {
    await page.goto(origin + '/iframe.html?id=core-' + id + '&viewMode=story', {
      waitUntil: 'domcontentloaded',
    });
    await page.locator(selector).first().waitFor();
    await page.evaluate(() => globalThis.document.fonts.ready);
  };
  const size = page.viewportSize();
  try {
    for (const width of [320, 412]) {
      await page.setViewportSize({ width, height: 760 });
      await story('list--narrow-titles', '.chayns-list-item');
      const rows = page.locator('.chayns-list-item');
      for (const font of ['', '20px']) {
        await rows
          .first()
          .evaluate(
            (node, value) =>
              node.ownerDocument.documentElement.style.setProperty('--fs-body', value),
            font,
          );
        assert.ok(
          await rows.evaluateAll((items) =>
            items.every(
              (item) =>
                item.scrollWidth <= item.clientWidth + 1 &&
                Array.from(item.querySelectorAll('span')).every(
                  (part) => part.scrollWidth <= part.clientWidth + 1,
                ),
            ),
          ),
        );
      }
    }
    await story('valuescale--model-costs', '[role=meter]');
    const meters = page.getByRole('meter');
    assert.equal(await meters.count(), 3);
    for (const mode of ['theme-light', 'theme-dark', 'theme-light theme-high-contrast']) {
      const widths = await meters.evaluateAll((items, theme) => {
        items[0].ownerDocument.documentElement.className = theme;
        return items.map((item) => item.firstElementChild.getBoundingClientRect().width);
      }, mode);
      assert.ok(widths[0] > 0 && widths.every((width) => width === widths[0]));
    }
    await story('daterangepicker--travel', '.chayns-date-range-picker');
    const trigger = page.locator('.chayns-date-time-picker__trigger');
    for (const width of [320, 640, 900]) {
      await page.setViewportSize({ width, height: 760 });
      await trigger.press('Enter');
      const dialog = page.getByRole('dialog');
      const box = await dialog.boundingBox();
      assert.equal(box.width === width, width <= 640);
      if (width <= 640) assert.ok(Math.abs(box.y + box.height - 760) < 1);
      await page.keyboard.press('Enter');
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      assert.ok(await trigger.evaluate((node) => node.matches(':focus')));
    }
  } finally {
    if (size) await page.setViewportSize(size);
  }
}
