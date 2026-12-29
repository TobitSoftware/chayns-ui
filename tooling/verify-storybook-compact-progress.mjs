/* global document, getComputedStyle */
import assert from 'node:assert/strict';

function aligned(a, b) {
  assert.ok(Math.abs(a - b) <= 1, `Expected alignment within 1 CSS px, got ${a} and ${b}`);
}

async function measure(bar) {
  return bar.evaluate((node) => {
    const row = node.previousElementSibling;
    const [label, values] = row.children;
    const [amount, percent] = values.children;
    const rtl = getComputedStyle(row).direction === 'rtl';
    const end = (element) => element.getBoundingClientRect()[rtl ? 'left' : 'right'];
    function baseline(element) {
      // An empty inline block sits directly on its line's baseline.
      const marker = document.createElement('span');
      marker.style.display = 'inline-block';
      element.append(marker);
      const y = marker.getBoundingClientRect().bottom;
      marker.remove();
      return y;
    }
    const percentageText = document.createRange();
    percentageText.selectNodeContents(percent);
    const fits = [row, values, amount, percent].every((el) => el.scrollWidth <= el.clientWidth + 1);
    const single = (el) => el.offsetHeight <= parseFloat(getComputedStyle(el).lineHeight) + 1;
    return {
      width: row.offsetWidth,
      label: baseline(label),
      amount: baseline(amount),
      percent: baseline(percent),
      amountEnd: end(amount),
      percentEnd: end(percentageText),
      rowEnd: end(row),
      separated: rtl
        ? end(amount) >= percent.getBoundingClientRect().right
        : end(amount) <= percent.getBoundingClientRect().left,
      fits: fits && single(amount) && single(percent),
      fill: node.firstElementChild.getBoundingClientRect().width,
      accent:
        getComputedStyle(percent).color ===
        getComputedStyle(node.firstElementChild).backgroundColor,
    };
  });
}

async function verifyPair(page) {
  const personal = await measure(page.getByRole('progressbar', { name: 'Persönlich' }));
  const workspace = await measure(page.getByRole('progressbar', { name: 'Workspace' }));
  for (const row of [personal, workspace]) {
    assert.equal(row.width, 262);
    assert.ok(row.fits && row.separated && row.accent, JSON.stringify(row));
    aligned(row.label, row.amount);
    aligned(row.amount, row.percent);
    aligned(row.percentEnd, row.rowEnd);
  }
  aligned(personal.amountEnd, workspace.amountEnd);
  aligned(personal.percentEnd, workspace.percentEnd);
  aligned(personal.fill, 262 * 0.51925);
  aligned(workspace.fill, 262 * 0.276408);
}

export async function verifyCompactProgress(page, story) {
  for (const theme of ['light', 'dark']) {
    await story(
      theme === 'light' ? 'core-progress--compact-popup' : 'core-progress--compact-popup-dark',
    );
    await page.locator(`html.theme-${theme} [role="dialog"]`).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await verifyPair(page);
    await page.evaluate(async () => {
      document.documentElement.dir = 'rtl';
      // Allow the anchored popup to follow its trigger before measuring both rows.
      await new Promise((resolve) =>
        globalThis.requestAnimationFrame(() => globalThis.requestAnimationFrame(resolve)),
      );
    });
    await verifyPair(page);
  }

  await story('core-progress--compact-overage');
  const bar = page.getByRole('progressbar');
  const excess = await measure(bar);
  aligned(excess.fill, excess.width);
  assert.equal(await bar.getAttribute('aria-valuenow'), '100');
  assert.equal(await bar.getAttribute('aria-valuetext'), '130.500 / 100.000 · 130,5 %');
  assert.equal(await page.getByText('130,5 %', { exact: true }).count(), 1);

  await story('core-progress--compact-long-label');
  const root = page.locator('.chayns-progress');
  for (const width of [262, 180]) {
    await root.evaluate((el, width) => {
      el.style.inlineSize = width + 'px';
    }, width);
    const row = await measure(bar);
    assert.ok(row.fits && row.separated && row.amount > row.label, JSON.stringify(row));
    aligned(row.amount, row.percent);
  }
  await root.evaluate((el) => {
    el.style.inlineSize = '262px';
    el.style.setProperty('--fs-body', '28px');
    el.style.setProperty('--fs-caption', '24px');
    el.style.setProperty('--fs-meta', '26px');
  });
  const large = await measure(bar);
  assert.ok(
    large.fits && large.percent > large.amount && large.amount > large.label,
    JSON.stringify(large),
  );
}
