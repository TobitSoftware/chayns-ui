import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import ContextMenu from '../src/components/context-menu/ContextMenu.js';

it.each([
  { flags: [true], expected: ['0'] },
  { flags: [true, true], expected: ['0', '1'] },
  { flags: [false, false], expected: ['0', '1'] },
  { flags: [true, false, true, false], expected: ['1', '3', '|', '0', '2'] },
])('separates only populated groups for $flags', async ({ flags, expected }) => {
  const user = userEvent.setup();
  const items = flags.map((destructive, index) => ({
    id: String(index),
    text: String(index),
    icon: 'fa-file' as const,
    destructive,
    onClick: vi.fn(),
  }));
  render(<ContextMenu aria-label="Actions" items={items} />);
  await user.click(screen.getByRole('button'));
  const menu = screen.getByRole('menu');
  const entries = Array.from(menu.querySelectorAll('[role="menuitem"], [role="separator"]'));
  expect(
    entries.map((entry) => (entry.getAttribute('role') === 'separator' ? '|' : entry.textContent)),
  ).toEqual(expected);
});
