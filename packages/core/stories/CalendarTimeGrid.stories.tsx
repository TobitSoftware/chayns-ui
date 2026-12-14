import { useState } from 'react';
import usage from '../../../docs/03-components/calendar-time-grid/calendar-time-grid-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import CalendarTimeGrid from '../src/components/calendar-time-grid/CalendarTimeGrid.js';
import type {
  CalendarGridEvent,
  CalendarTimeGridProps,
} from '../src/components/calendar-time-grid/CalendarTimeGrid.types.js';

const time = new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit' });
const weekday = new Intl.DateTimeFormat('de-DE', { weekday: 'long' });
const dayOfMonth = new Intl.DateTimeFormat('de-DE', { day: 'numeric' });
const fullDate = new Intl.DateTimeFormat('de-DE', { dateStyle: 'full' });

const at = (day: number, hour: number, minute = 0) => new Date(2026, 11, day, hour, minute);
const week = (first: number, count: number) =>
  Array.from({ length: count }, (_, index) => new Date(2026, 11, first + index));

const blue = '#3180dc';
const green = '#2e9e5b';
const purple = '#7c3aed';
const orange = '#c98a3a';

const events: CalendarGridEvent[] = [
  {
    id: 'winter',
    title: 'Winterfest',
    start: new Date(2026, 11, 14),
    end: new Date(2026, 11, 17),
    allDay: true,
    color: orange,
  },
  {
    id: 'holiday',
    title: 'Betriebsausflug',
    start: new Date(2026, 11, 18),
    end: new Date(2026, 11, 19),
    allDay: true,
    color: green,
  },
  {
    id: 'standup-a',
    title: 'Daily Standup',
    start: at(14, 9),
    end: at(14, 9, 30),
    isRecurring: true,
    color: blue,
  },
  {
    id: 'kickoff',
    title: 'Auftaktmeeting Vertrieb',
    start: at(14, 9),
    end: at(14, 10),
    isRecurring: true,
    location: 'Raum M7',
    color: purple,
  },
  {
    id: 'kickoff-2',
    title: 'Auftaktmeeting Partner',
    start: at(14, 9),
    end: at(14, 10),
    color: purple,
    response: 'needsAction',
  },
  {
    id: 'sync',
    title: 'Abstimmung Release',
    start: at(14, 9, 15),
    end: at(14, 9, 45),
    color: green,
    response: 'tentative',
  },
  {
    id: 'dev',
    title: 'Entwicklungsrunde',
    start: at(14, 10),
    end: at(14, 11),
    location: 'Raum M7',
    isRecurring: true,
    color: blue,
  },
  {
    id: 'service',
    title: 'Service-Übergabe',
    start: at(14, 11),
    end: at(14, 11, 30),
    color: blue,
  },
  {
    id: 'trainee',
    title: 'Austausch Trainees',
    start: at(14, 11),
    end: at(14, 11, 30),
    response: 'declined',
    color: orange,
  },
  {
    id: 'planning',
    title: 'Weiteres Vorgehen Projekt',
    start: at(14, 14),
    end: at(14, 15, 30),
    location: 'Raum M7',
    color: green,
  },
  {
    id: 'pricing',
    title: 'Preisabstimmung',
    start: at(14, 15),
    end: at(14, 16),
  },
  {
    id: 'review',
    title: 'Abendliche Prüfung',
    start: at(14, 18),
    end: at(14, 19, 30),
    location: 'Showroom',
    status: 'cancelled',
    color: purple,
  },
  {
    id: 'standup-b',
    title: 'Daily Standup',
    start: at(15, 9),
    end: at(15, 9, 30),
    isRecurring: true,
    color: blue,
  },
  {
    id: 'workshop',
    title: 'Workshop Design',
    start: at(15, 13),
    end: at(15, 17),
    location: 'Kreativraum',
    status: 'tentative',
    color: green,
  },
  {
    id: 'night',
    title: 'Wartungsfenster',
    start: at(16, 22),
    end: at(17, 2),
    color: orange,
  },
  {
    id: 'standup-c',
    title: 'Daily Standup',
    start: at(17, 9),
    end: at(17, 9, 30),
    isRecurring: true,
    color: blue,
  },
  {
    id: 'one-on-one',
    title: 'Feedbackgespräch',
    start: at(18, 10),
    end: at(18, 10, 45),
    color: purple,
  },
];

const describeEvent = (event: CalendarGridEvent) =>
  [
    event.title,
    event.allDay
      ? 'Ganztägig'
      : `${fullDate.format(event.start)}, ${time.format(event.start)} bis ${time.format(event.end)}`,
    event.location,
    event.isRecurring ? 'Serientermin' : undefined,
    event.status === 'cancelled' ? 'Abgesagt' : undefined,
    event.status === 'tentative' || event.response === 'tentative' ? 'Vorläufig' : undefined,
    event.response === 'declined' ? 'Abgelehnt' : undefined,
    event.response === 'needsAction' ? 'Nicht beantwortet' : undefined,
  ]
    .filter(Boolean)
    .join(', ');

function SelectableGrid(args: CalendarTimeGridProps) {
  const [selected, setSelected] = useState(args.selectedEventId);
  return (
    <div style={{ blockSize: 640 }}>
      <CalendarTimeGrid
        {...args}
        style={{ blockSize: '100%' }}
        {...(selected === undefined ? {} : { selectedEventId: selected })}
        onSelectEvent={(id) => {
          setSelected(id);
          args.onSelectEvent(id);
        }}
      />
    </div>
  );
}
SelectableGrid.displayName = 'SelectableGrid';

const meta = {
  title: 'Core/CalendarTimeGrid',
  component: CalendarTimeGrid,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    'aria-label': 'Kalender, Woche 51',
    days: week(14, 7),
    events,
    now: at(14, 13, 7),
    weekLabel: 'KW 51',
    labels: {
      allDay: 'Ganztägig',
      formatHour: (hour) => `${String(hour).padStart(2, '0')}:00`,
      formatDayHeader: (day) => ({ weekday: weekday.format(day), date: dayOfMonth.format(day) }),
      formatNow: (value) => time.format(value),
      formatTimeRange: (start, end) => `${time.format(start)} – ${time.format(end)}`,
      eventAriaLabel: describeEvent,
    },
    onSelectEvent: fn(),
  },
  render: SelectableGrid,
} satisfies Meta<typeof CalendarTimeGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Week: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const event = canvas.getByRole('button', { name: /^Entwicklungsrunde,/ });
    event.focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onSelectEvent).toHaveBeenCalledWith('dev');
    await expect(event).toHaveAttribute('aria-current', 'true');
  },
};

export const WorkWeek: Story = { args: { days: week(14, 5), selectedEventId: 'planning' } };

export const Day: Story = {
  args: { 'aria-label': 'Kalender, Montag 14. Dezember', days: week(14, 1) },
};

export const EmptyWeek: Story = {
  args: { days: week(21, 7), events: [], now: at(14, 13, 7), weekLabel: 'KW 52' },
};
