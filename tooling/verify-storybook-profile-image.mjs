import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

async function measure(trigger) {
  return trigger.evaluate((button) => {
    const icon = button.querySelector('.chayns-icon');
    const size = (node) => {
      const { width, height } = node.getBoundingClientRect();
      return [width, height];
    };
    return [...size(button), ...size(icon)];
  });
}

export async function verifyProfileImage(page, story) {
  await story('core-contextmenu--secondary-actions');
  const menu = page.getByRole('button', { name: 'Dateiaktionen' });
  const standard = await measure(menu);
  await menu.hover();
  const hoverColor = await menu.evaluate(async (button) => {
    const style = globalThis.getComputedStyle(button);
    await Promise.all(button.getAnimations().map((animation) => animation.finished));
    return style.backgroundColor;
  });
  await page.mouse.move(0, 0);
  await story('core-profileimagepicker--side-kick');
  const actions = page.getByRole('button', { name: 'Profilbild bearbeiten' });
  const add = page.getByRole('button', { name: 'Profilbild hinzufügen' });
  const picture = page.locator('.chayns-profile-image-picker__picture');
  const surface = picture.locator('.chayns-profile-image-picker__action');
  const background = () =>
    surface.evaluate((node) => globalThis.getComputedStyle(node).backgroundColor);
  const photo = picture.locator('img');
  const remove = page.getByRole('menuitem', { name: 'Löschen' });
  const dialog = page.getByRole('dialog', { name: 'Profilbild löschen?' });
  await actions.waitFor();
  assert.deepEqual(await measure(actions), standard);
  assert.equal(await background(), hoverColor);
  assert.notEqual(hoverColor, 'rgb(255, 255, 255)');

  const file = {
    name: 'example.png',
    mimeType: 'image/png',
    buffer: await readFile(new URL('../.storybook/public/app-icon-main.png', import.meta.url)),
  };

  async function upload(trigger) {
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), trigger.click()]);
    assert.equal(chooser.isMultiple(), false);
    await chooser.setFiles(file);
    const busy = picture.locator('button[aria-busy=true]');
    await busy.waitFor();
    assert.equal(await busy.isDisabled(), true);
    assert.equal(await busy.evaluate((node) => globalThis.getComputedStyle(node).cursor), 'wait');
    await actions.waitFor();
    await picture.locator('img[src^="blob:"]').waitFor();
    assert.equal(
      await page.locator('.chayns-profile-image-picker').getByRole('status').textContent(),
      '',
    );
    assert.equal(
      await page.locator('.chayns-accordion__leading img').getAttribute('src'),
      await photo.getAttribute('src'),
    );
  }

  await actions.click();
  await upload(page.getByRole('menuitem', { name: 'Ändern' }));
  const changed = await photo.getAttribute('src');
  await actions.click();
  await remove.click();
  await dialog.waitFor();
  await page.keyboard.press('Escape');
  await actions.waitFor();
  assert.equal(await photo.getAttribute('src'), changed);

  await actions.click();
  await remove.click();
  await dialog.getByRole('button', { name: 'Löschen' }).click();
  await add.waitFor();
  assert.equal(await photo.count(), 0);
  assert.deepEqual(await measure(add), standard);
  assert.equal(await background(), hoverColor);
  await upload(add);
  assert.notEqual(await photo.getAttribute('src'), changed);

  const avatar = picture.getByRole('img');
  const avatarBackground = () =>
    avatar.evaluate((node) => globalThis.getComputedStyle(node).background);
  const standardBackground = await avatarBackground();
  await story('core-profileimagepicker--without-image');
  await add.waitFor();
  assert.equal(await avatarBackground(), standardBackground);

  await story('core-profileimagepicker--with-image-background');
  await photo.waitFor();
  assert.match(await avatarBackground(), /linear-gradient\(135deg/);
  assert.equal(await background(), hoverColor);
  await photo.dispatchEvent('error');
  await picture.locator('.chayns-avatar__initials').waitFor();
  assert.equal(await avatarBackground(), standardBackground);
  await actions.click();
  await remove.click();
  await dialog.getByRole('button', { name: 'Löschen' }).click();
  await add.waitFor();
  assert.equal(await avatarBackground(), standardBackground);
}
