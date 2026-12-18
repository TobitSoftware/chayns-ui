import usage from '../../../docs/03-components/context-menu/context-menu-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import ThemeScope from '../src/components/theme-scope/ThemeScope.js';
import ContextMenu from '../src/components/context-menu/ContextMenu.js';
const meta = {
  title: 'Core/ContextMenu',
  component: ContextMenu,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    'aria-label': 'Dateiaktionen',
    target: <span>Angebot.pdf</span>,
    items: [
      { id: 'delete', text: 'Löschen', icon: 'fa-trash', destructive: true, onClick: fn() },
      { id: 'copy', text: 'Kopieren', icon: 'fa-copy', shortcut: '⌘ C', onClick: fn() },
      { id: 'link', text: 'Link teilen', icon: 'fa-link', onClick: fn() },
    ],
  },
} satisfies Meta<typeof ContextMenu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const SecondaryActions: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Dateiaktionen' });
    await userEvent.click(trigger);
    const menu = within(document.body).getByRole('menu', { name: 'Dateiaktionen' });
    await expect(within(menu).getByRole('menuitem', { name: /Kopieren/ })).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(within(menu).getByRole('menuitem', { name: 'Löschen' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
  },
};

export const ScopedContent: Story = {
  render: (args) => (
    <ThemeScope colorMode="light">
      <ContextMenu {...args} />
    </ThemeScope>
  ),
  args: { contentProps: { className: 'admin-menu', lang: 'de' } },
};
