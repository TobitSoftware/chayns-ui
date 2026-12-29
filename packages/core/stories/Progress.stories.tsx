import usage from '../../../docs/03-components/progress/progress-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { userEvent, within } from 'storybook/test';
import Popup from '../src/components/popup/Popup.js';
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

export const CompactPopup: Story = {
  globals: { colorMode: 'light' },
  render: () => (
    <Popup interactiveContent>
      <Popup.Trigger className="chayns-button chayns-button--outline">Nutzung</Popup.Trigger>
      <Popup.Content aria-label="Nutzung" style={{ inlineSize: 300 }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--sp-3)',
            padding: 'var(--k9) var(--k12)',
          }}
        >
          <Progress
            variant="compact"
            label="Persönlich"
            value={51.925}
            valueText="51.925 / 100.000"
            percentageText="52 %"
          />
          <Progress
            variant="compact"
            label="Workspace"
            value={27.6408}
            valueText="69.102 / 250.000"
            percentageText="28 %"
          />
        </div>
      </Popup.Content>
    </Popup>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Nutzung' }));
  },
};

export const CompactPopupDark: Story = { ...CompactPopup, globals: { colorMode: 'dark' } };

export const CompactOverage: Story = {
  args: {
    variant: 'compact',
    label: 'Persönlich',
    value: 130.5,
    valueText: '130.500 / 100.000',
    percentageText: '130,5 %',
  },
};

export const CompactLongLabel: Story = {
  args: {
    variant: 'compact',
    label: 'Verfügbares Kontingent für alle Mitglieder des Arbeitsbereichs',
    value: 42,
    valueText: '2.100.000 / 5.000.000',
    percentageText: '42 %',
  },
  decorators: [
    (Story) => (
      <div style={{ maxInlineSize: 262 }}>
        <Story />
      </div>
    ),
  ],
};
