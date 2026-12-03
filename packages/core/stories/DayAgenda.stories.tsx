import usage from '../../../docs/03-components/day-agenda/day-agenda-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import DayAgenda from '../src/components/day-agenda/DayAgenda.js';

const meta = {
  title: 'Core/DayAgenda',
  component: DayAgenda,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    dayLabel: 'Heute · Donnerstag, 3. Dezember',
    sources: [
      { label: 'Arbeit', tone: 'work' },
      { label: 'Team', tone: 'team' },
    ],
    allDay: {
      label: 'Ganztägig',
      events: [
        {
          id: 'conference',
          title: 'Projektwoche',
          sourceLabel: 'Team',
          timeLabel: 'Diese Woche',
          sourceTone: 'team',
        },
      ],
    },
    groups: [
      {
        id: 'morning',
        timeLabel: '09:00',
        events: [
          {
            id: 'standup',
            title: 'Standup',
            sourceLabel: 'Team',
            timeLabel: '09:00–09:20',
            sourceTone: 'team',
          },
          {
            id: 'focus',
            title: 'Fokus-Zeit',
            sourceLabel: 'Arbeit · geschützt',
            timeLabel: '09:15–10:00',
            kind: 'focus',
          },
        ],
      },
      {
        id: 'afternoon',
        timeLabel: '16:00',
        events: [
          {
            id: 'followup',
            title: 'Vorschlag: Rückruf',
            sourceLabel: 'Sidekick',
            timeLabel: '16:00–16:15',
            kind: 'suggestion',
          },
        ],
      },
    ],
  },
} satisfies Meta<typeof DayAgenda>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Day: Story = {};
