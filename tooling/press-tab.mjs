/**
 * Moves the focus like the Tab key. WebKit on macOS follows the system default, where
 * plain Tab skips buttons and Option+Tab reaches every focusable element.
 */
export async function pressTab(page, { shift = false } = {}) {
  const isMacWebKit =
    process.platform === 'darwin' && page.context().browser()?.browserType().name() === 'webkit';
  await page.keyboard.press(
    [isMacWebKit && 'Alt', shift && 'Shift', 'Tab'].filter(Boolean).join('+'),
  );
}
