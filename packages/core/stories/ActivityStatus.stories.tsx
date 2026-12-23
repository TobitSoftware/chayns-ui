import type { Meta, StoryObj } from '@storybook/react-vite';
import ActivityStatus from '../src/components/activity-status/ActivityStatus.js';
import usage from '../../../docs/03-components/activity-status/activity-status-usage.md?raw';

const meta = {
  title: 'Core/ActivityStatus',
  component: ActivityStatus,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: { action: { id: 'answer', label: 'Antwort wird generiert' } },
} satisfies Meta<typeof ActivityStatus>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Running: Story = {};
export const ImageGeneration: Story = {
  args: { action: { id: 'image', label: 'Erstellt ein Bild' } },
};
export const LongLabels: Story = {
  args: {
    action: {
      id: 'report',
      label:
        'Die eingelesenen Kampagnendaten werden für den Jahresbericht ausgewertet und mit den Vorjahreswerten verglichen',
    },
  },
};
