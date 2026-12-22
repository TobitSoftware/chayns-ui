import usage from '../../../docs/03-components/progress/progress-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import Progress from '../src/components/progress/Progress.js';

const meta = {
  title: 'Core/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { label: 'Upload', value: 64 },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Complete: Story = {
  args: { value: 100 },
};

const number = new Intl.NumberFormat('de-DE');
export const Consumption: Story = {
  args: {
    label: 'Verbraucht in diesem Monat',
    value: 2100000,
    max: 5000000,
    valueText: number.format(2100000) + ' / ' + number.format(5000000),
    remainingLabel: 'Frei',
    remainingValueText: number.format(2900000),
    segments: [
      { label: 'Persönliche Workspaces', value: 550000, color: 'var(--accent)' },
      { label: 'Unternehmensentwicklung', value: 420000, color: 'var(--success)' },
      { label: 'Produktentwicklung', value: 650000, color: 'var(--warning)' },
      { label: 'Weitere Workspaces', value: 480000, color: 'var(--muted)' },
    ].map((part) => ({ ...part, valueText: number.format(part.value) })),
  },
};

export const NarrowPercentage: Story = {
  args: {
    label: 'Automatische Zusammenfassung aller eingehenden Mitteilungen für das gesamte Team',
    value: 57,
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 307 }}>
        <Story />
      </div>
    ),
  ],
};
