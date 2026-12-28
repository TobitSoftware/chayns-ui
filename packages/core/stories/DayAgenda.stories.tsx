import usage from '../../../docs/03-components/day-agenda/day-agenda-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import DayAgenda from '../src/components/day-agenda/DayAgenda.js';
import type { DayAgendaProps } from '../src/components/day-agenda/DayAgenda.types.js';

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

export const IconHeader: Story = {
  args: { dayLabel: 'Heute', icon: 'fa-calendar', sources: [] },
};

type AgendaListArgs = DayAgendaProps & { onSelectEvent: (id: string) => void };

function AgendaList({ onSelectEvent, ...args }: AgendaListArgs) {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <DayAgenda
        {...args}
        dayLabel="Montag, 14. Dezember"
        sources={[]}
        allDay={{ label: 'Ganztägig', events: [] }}
        groups={[
          {
            id: 'mon-9',
            timeLabel: '09:00',
            events: [
              {
                id: 'kickoff',
                title: 'Auftaktmeeting Vertrieb',
                timeLabel: '09:00–10:00',
                location: 'Raum M7',
                sourceLabel: 'Kalender',
                color: '#7c3aed',
                isRecurring: true,
                onSelect: onSelectEvent,
              },
              {
                id: 'partner',
                title: 'Auftaktmeeting Partner',
                timeLabel: '09:00–10:00',
                sourceLabel: 'Kalender',
                color: '#7c3aed',
                response: 'needsAction',
                statusLabel: 'Nicht beantwortet',
                onSelect: onSelectEvent,
              },
            ],
          },
          {
            id: 'mon-11',
            timeLabel: '11:00',
            events: [
              {
                id: 'trainee',
                title: 'Austausch Trainees',
                timeLabel: '11:00–11:30',
                sourceLabel: 'Terminkalender',
                response: 'declined',
                statusLabel: 'Abgelehnt',
                onSelect: onSelectEvent,
              },
            ],
          },
        ]}
      />
      <DayAgenda
        {...args}
        dayLabel="Dienstag, 15. Dezember"
        sources={[]}
        allDay={{ label: 'Ganztägig', events: [] }}
        groups={[
          {
            id: 'tue-13',
            timeLabel: '13:00',
            events: [
              {
                id: 'workshop',
                title: 'Workshop Design',
                timeLabel: '13:00–17:00',
                location: 'Kreativraum',
                sourceLabel: 'Kalender',
                color: '#2e9e5b',
                status: 'tentative',
                statusLabel: 'Vorläufig',
                onSelect: onSelectEvent,
              },
              {
                id: 'review',
                title: 'Abendliche Prüfung',
                timeLabel: '18:00–19:30',
                sourceLabel: 'Kalender',
                color: '#c98a3a',
                status: 'cancelled',
                statusLabel: 'Abgesagt',
                onSelect: onSelectEvent,
              },
            ],
          },
        ]}
      />
    </div>
  );
}
AgendaList.displayName = 'AgendaList';

export const MultiDayList: StoryObj<AgendaListArgs> = {
  args: { recurringLabel: 'Serientermin', onSelectEvent: fn() },
  render: (args) => <AgendaList {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Workshop Design' }));
    await expect(args.onSelectEvent).toHaveBeenCalledWith('workshop');
    await expect(canvas.getByRole('img', { name: 'Serientermin' })).toBeInTheDocument();
  },
};
