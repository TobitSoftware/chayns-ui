import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import CalendarDatePicker from '../src/components/calendar-date-picker/CalendarDatePicker.js';
import {
  CalendarDatePickerModes,
  type CalendarDatePickerLabels,
  type CalendarDateRange,
} from '../src/components/calendar-date-picker/CalendarDatePicker.types.js';

const labels: CalendarDatePickerLabels = {
  previousMonth: 'Previous',
  nextMonth: 'Next',
  placeholder: 'Choose dates',
  weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  shortWeekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
  formatMonth: (date) => String(date.getMonth() + 1),
  formatDate: (date) => 'Day ' + date.getDate(),
};

const day = (date: number, hour = 0) => new Date(2026, 2, date, hour);
const props = { labels, today: day(28), firstWeekday: 1, 'aria-label': 'Dates' } as const;

it('emits fresh local days and waits for controlled range updates, including resets', async () => {
  const user = userEvent.setup();
  const onChange = vi.fn<(range: CalendarDateRange) => void>();
  const picker = (value: CalendarDateRange | null, minDate = day(1)) => (
    <CalendarDatePicker
      {...props}
      mode={CalendarDatePickerModes.Range}
      value={value}
      onChange={onChange}
      minDate={minDate}
    />
  );
  const view = render(picker(null));
  const start = day(28, 16);
  await user.click(screen.getByRole('button', { name: 'Day 28' }));
  expect(onChange).toHaveBeenLastCalledWith({ start: day(28) });
  expect(screen.getByText('Choose dates')).toBeVisible();
  view.rerender(picker({ start }));
  const end = screen.getByRole('button', { name: 'Day 30' });
  await user.click(end);
  expect(onChange).toHaveBeenLastCalledWith({ start: day(28), end: day(30) });
  expect(start.getHours()).toBe(16);
  expect(screen.getAllByRole('gridcell', { selected: true })).toHaveLength(1);
  view.rerender(picker({ start }, day(29)));
  await user.click(end);
  expect(onChange).toHaveBeenLastCalledWith({ start: day(30) });
  view.rerender(picker(null));
  expect(end).toHaveFocus();
  expect(screen.queryByRole('gridcell', { selected: true })).toBeNull();
  expect(onChange).toHaveBeenCalledTimes(3);
});

it('keeps the default date callback and ignores navigation cancelled by the consumer', async () => {
  const user = userEvent.setup();
  const onChange = vi.fn<(value: Date) => void>();
  render(
    <CalendarDatePicker
      {...props}
      value={null}
      onChange={onChange}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') event.preventDefault();
      }}
    />,
  );
  screen.getByRole('button', { name: 'Day 28' }).focus();
  await user.keyboard('{ArrowRight}{Enter}');
  expect(onChange).toHaveBeenCalledWith(day(28));
});

it.each([
  [1, [23, 2, 9, 16, 23, 30]],
  [0, [1, 8, 15, 22, 29, 5]],
] as const)('labels each week from its first displayed day (weekday %i)', (firstWeekday, days) => {
  const formatWeekNumber = vi.fn((weekStart: Date) => 'W' + weekStart.getDate());
  const picker = (weekNumbers: boolean) => (
    <CalendarDatePicker
      {...props}
      firstWeekday={firstWeekday}
      labels={{ ...labels, weekNumber: 'Week', shortWeekNumber: 'Wk' }}
      value={null}
      onChange={vi.fn()}
      formatWeekNumber={weekNumbers ? formatWeekNumber : undefined}
    />
  );
  const view = render(picker(true));
  expect(screen.getByRole('columnheader', { name: 'Week' })).toHaveTextContent('Wk');
  expect(screen.getAllByRole('rowheader').map((cell) => cell.textContent)).toEqual(
    days.map((date) => 'W' + date),
  );
  expect(formatWeekNumber.mock.calls.every(([date]) => date.getHours() === 0)).toBe(true);
  view.rerender(picker(false));
  expect(screen.queryByRole('rowheader')).toBeNull();
  expect(screen.getAllByRole('columnheader')).toHaveLength(7);
});
