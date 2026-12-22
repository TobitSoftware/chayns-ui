import usage from '../../../docs/03-components/switch/switch-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import Switch from '../src/components/switch/Switch.js';

const meta = {
  title: 'Core/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    children: 'E-Mail-Benachrichtigungen',
    description: 'Sofortige Hinweise über neue Nachrichten.',
  },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Enabled: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { defaultChecked: true, disabled: true } };

export const HiddenLabel: Story = {
  args: { children: 'Aktiv – GPT-5', hideLabel: true, description: null },
};

export const Multiline: Story = {
  args: { children: 'Informationen automatisch erstellen', description: undefined },
};
