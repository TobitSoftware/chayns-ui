import usage from '../../../docs/03-components/context-menu/context-menu-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import ThemeScope from '../src/components/theme-scope/ThemeScope.js';
import ContextMenu from '../src/components/context-menu/ContextMenu.js';
import { CONTEXT_MENU_ALIGNMENTS } from '../src/components/context-menu/ContextMenu.types.js';

const meta = {
  title: 'Core/ContextMenu',
  component: ContextMenu,
  tags: ['autodocs'],
  argTypes: { alignment: { control: 'select', options: CONTEXT_MENU_ALIGNMENTS } },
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

export const Alignment: Story = {
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gap: 'var(--k16)',
        justifyContent: 'center',
        textAlign: 'end',
        paddingBlock: '25vh',
      }}
    >
      {CONTEXT_MENU_ALIGNMENTS.map((alignment) => (
        <ContextMenu
          {...args}
          key={alignment}
          alignment={alignment}
          aria-label={alignment}
          target={<span style={{ paddingInlineEnd: 'var(--k8)' }}>{alignment}</span>}
        />
      ))}
    </div>
  ),
};

export const DestructiveOnly: Story = {
  args: {
    items: [
      { id: 'remove', text: 'Entfernen', icon: 'fa-trash', destructive: true, onClick: fn() },
      {
        id: 'delete',
        text: 'Endgültig löschen',
        icon: 'fa-trash',
        destructive: true,
        onClick: fn(),
      },
    ],
  },
};
