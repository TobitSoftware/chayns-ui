import { useState } from 'react';
import usage from '../../../docs/03-components/schedule-planner/schedule-planner-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import SchedulePlanner from '../src/components/schedule-planner/SchedulePlanner.js';
import type { SchedulePlannerProps } from '../src/components/schedule-planner/SchedulePlanner.js';

const invite = fn();
function PlannerExample(args: SchedulePlannerProps) {
  const [selected, setSelected] = useState('');
  return (
    <SchedulePlanner
      {...args}
      adapter={{
        ...args.adapter,
        chooseSlot: (_, id) => setSelected(id),
        ...(args.adapter.proposal
          ? { proposal: { ...args.adapter.proposal, selectedSlotId: selected } }
          : {}),
      }}
    />
  );
}
PlannerExample.displayName = 'PlannerExample';

const meta = {
  title: 'Business/SchedulePlanner',
  component: SchedulePlanner,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    labels: {
      proposal: 'Terminvorschlag',
      invite: 'Einladung senden',
      followUp: 'Aufgabe anlegen',
      empty: 'Keine Termine',
    },
    adapter: {
      dayLabel: 'Heute · Donnerstag, 3. Dezember',
      events: [],
      proposal: {
        id: 'meeting',
        revision: 'r3',
        slots: [
          { id: 'morning', label: 'Freitag um 10 Uhr', description: 'Alle frei', available: true },
          {
            id: 'afternoon',
            label: 'Freitag um 15 Uhr',
            description: 'Eine Person belegt',
            available: false,
          },
        ],
      },
      invite,
    },
  },
} satisfies Meta<typeof SchedulePlanner>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Availability: Story = {
  render: PlannerExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const send = canvas.getByRole('button', { name: 'Einladung senden' });
    await expect(send).toBeDisabled();
    await userEvent.click(canvas.getByRole('radio', { name: /^Freitag um 10 Uhr/ }));
    await userEvent.click(send);
    await expect(invite).toHaveBeenCalledWith('meeting', 'morning', 'r3');
  },
};

export const AvailabilityChanged: Story = {
  args: {
    adapter: {
      ...meta.args.adapter,
      invitationError: 'Der ursprünglich ausgewählte Termin ist inzwischen belegt.',
      proposal: {
        id: 'meeting',
        revision: 'r4',
        slots: [
          {
            id: 'morning',
            label: 'Freitag um 10 Uhr',
            description: 'Inzwischen belegt',
            available: false,
          },
          { id: 'new', label: 'Montag um 11 Uhr', description: 'Alle frei', available: true },
        ],
      },
    },
  },
};
