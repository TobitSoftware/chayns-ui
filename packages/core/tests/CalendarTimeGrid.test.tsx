import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import CalendarTimeGrid from '../src/components/calendar-time-grid/CalendarTimeGrid.js';
import {
  layoutAllDayEvents,
  layoutTimedEvents,
} from '../src/components/calendar-time-grid/calendar-time-grid-layout.js';
import type {
  CalendarGridEvent,
  CalendarTimeGridLabels,
} from '../src/components/calendar-time-grid/CalendarTimeGrid.types.js';

const at = (day: number, hour: number, minute = 0) => new Date(2026, 11, day, hour, minute);
const days = [14, 15, 16].map((day) => new Date(2026, 11, day));
const labels: CalendarTimeGridLabels = {
  allDay: 'Ganztägig',
  formatHour: (hour) => `${hour}:00`,
  formatDayHeader: (day) => ({ weekday: `Tag ${day.getDate()}`, date: String(day.getDate()) }),
  formatNow: () => '13:07',
  formatTimeRange: (start, end) => `${start.getHours()}–${end.getHours()}`,
  eventAriaLabel: (event) => `${event.title} (${event.status ?? 'ok'})`,
};

describe('calendar time grid layout', () => {
  it('places overlapping events side by side and keeps separate clusters full width', () => {
    const events: CalendarGridEvent[] = [
      { id: 'a', title: 'A', start: at(14, 9), end: at(14, 10) },
      { id: 'b', title: 'B', start: at(14, 9), end: at(14, 9, 30) },
      { id: 'c', title: 'C', start: at(14, 9, 30), end: at(14, 10) },
      { id: 'd', title: 'D', start: at(14, 11), end: at(14, 12) },
    ];
    const [monday] = layoutTimedEvents(days, events);
    const byId = Object.fromEntries((monday ?? []).map((segment) => [segment.event.id, segment]));
    expect(byId.a).toMatchObject({ column: 0, columns: 2, top: 540, bottom: 600 });
    expect(byId.b).toMatchObject({ column: 1, columns: 2 });
    expect(byId.c).toMatchObject({ column: 1, columns: 2 });
    expect(byId.d).toMatchObject({ column: 0, columns: 1 });
  });

  it('clips an event crossing midnight per day', () => {
    const night = { id: 'n', title: 'Nacht', start: at(14, 22), end: at(15, 2) };
    const [monday, tuesday, wednesday] = layoutTimedEvents(days, [night]);
    expect(monday).toMatchObject([{ top: 1320, bottom: 1440 }]);
    expect(tuesday).toMatchObject([{ top: 0, bottom: 120 }]);
    expect(wednesday).toEqual([]);
  });

  it('moves timed events of at least 24 hours into the all-day row', () => {
    const conference = { id: 'c', title: 'Konferenz', start: at(14, 9), end: at(15, 17) };
    expect(layoutTimedEvents(days, [conference]).flat()).toEqual([]);
    expect(layoutAllDayEvents(days, [conference]).segments).toMatchObject([
      { startIndex: 0, span: 2, lane: 0 },
    ]);
  });

  it('spans all-day events with an exclusive end and stacks them in lanes', () => {
    const { segments, lanes } = layoutAllDayEvents(days, [
      { id: 'w', title: 'W', start: days[0]!, end: new Date(2026, 11, 16), allDay: true },
      { id: 'x', title: 'X', start: days[1]!, end: new Date(2026, 11, 20), allDay: true },
      { id: 'y', title: 'Y', start: days[2]!, end: days[2]!, allDay: true },
    ]);
    expect(lanes).toBe(2);
    expect(segments).toMatchObject([
      { event: { id: 'w' }, startIndex: 0, span: 2, lane: 0 },
      { event: { id: 'x' }, startIndex: 1, span: 2, lane: 1 },
      { event: { id: 'y' }, startIndex: 2, span: 1, lane: 0 },
    ]);
  });
});

describe('CalendarTimeGrid', () => {
  const events: CalendarGridEvent[] = [
    { id: 'fest', title: 'Fest', start: days[0]!, end: days[2]!, allDay: true },
    {
      id: 'meet',
      title: 'Meeting',
      start: at(14, 9),
      end: at(14, 10),
      location: 'M7',
      isRecurring: true,
      color: '#7c3aed',
      status: 'tentative',
    },
    { id: 'short', title: 'Kurz', start: at(15, 9), end: at(15, 9, 15), status: 'cancelled' },
  ];

  it('renders headers, labelled events in reading order and selects with the keyboard', async () => {
    const onSelectEvent = vi.fn();
    const ref = createRef<HTMLDivElement>();
    const user = userEvent.setup();
    render(
      <CalendarTimeGrid
        ref={ref}
        aria-label="Woche"
        data-purpose="calendar"
        days={days}
        events={events}
        now={at(14, 13, 7)}
        weekLabel="KW 51"
        selectedEventId="meet"
        labels={labels}
        onSelectEvent={onSelectEvent}
      />,
    );

    const grid = screen.getByRole('group', { name: 'Woche' });
    expect(grid).toBe(ref.current);
    expect(grid).toHaveAttribute('data-purpose', 'calendar');
    expect(screen.getByText('KW 51')).toBeInTheDocument();
    expect(screen.getByText('13:07')).toBeInTheDocument();
    expect(screen.getByText('Tag 14').parentElement).toHaveAttribute('aria-current', 'date');

    expect(
      within(screen.getByRole('group', { name: 'Ganztägig' })).getByRole('button'),
    ).toHaveAccessibleName('Fest (ok)');
    const buttons = screen.getAllByRole('button');
    expect(buttons.map((button) => button.getAttribute('aria-label'))).toEqual([
      'Fest (ok)',
      'Meeting (tentative)',
      'Kurz (cancelled)',
    ]);
    const meeting = within(screen.getByRole('group', { name: 'Tag 14 14' })).getByRole('button');
    expect(meeting).toHaveAttribute('aria-current', 'true');
    expect(meeting).toHaveAttribute('data-tentative');
    expect(meeting).toHaveTextContent('9–10 · M7');
    expect(buttons[2]).toHaveAttribute('data-short');
    expect(buttons[2]).toHaveAttribute('data-cancelled');

    buttons[2]!.focus();
    await user.keyboard('{Enter}');
    await user.click(buttons[0]!);
    expect(onSelectEvent.mock.calls).toEqual([['short'], ['fest']]);
  });

  it('omits the now line and all-day row when they do not apply', () => {
    render(
      <CalendarTimeGrid
        aria-label="Woche"
        days={days}
        events={[]}
        now={at(20, 13)}
        weekLabel="KW 51"
        labels={labels}
        onSelectEvent={() => undefined}
      />,
    );
    expect(screen.queryByText('13:07')).not.toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Ganztägig' })).not.toBeInTheDocument();
  });
});
