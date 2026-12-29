import { useState } from 'react';
import usage from '../../../docs/03-components/calendar-date-picker/calendar-date-picker-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import CalendarDatePicker from '../src/components/calendar-date-picker/CalendarDatePicker.js';
import { CalendarWeekdays } from '../src/components/calendar-date-picker/CalendarDatePicker.types.js';
import type {
  CalendarDatePickerSingleProps,
  CalendarDatePickerRangeProps,
} from '../src/components/calendar-date-picker/CalendarDatePicker.types.js';

const month = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric' });
const date = new Intl.DateTimeFormat('de-DE', { dateStyle: 'full' });

// ISO 8601: the Thursday decides the year and number of a week.
function isoWeek(weekStart: Date) {
  const thursday = new Date(weekStart);
  thursday.setDate(thursday.getDate() + ((11 - thursday.getDay()) % 7));
  const yearStart = Date.UTC(thursday.getFullYear(), 0, 1);
  const day = Date.UTC(thursday.getFullYear(), thursday.getMonth(), thursday.getDate());
  return Math.floor((day - yearStart) / 86_400_000 / 7) + 1;
}

function ControlledCalendar(args: CalendarDatePickerSingleProps) {
  const [value, setValue] = useState(args.value);
  return (
    <div style={{ maxInlineSize: 400 }}>
      <CalendarDatePicker
        {...args}
        value={value}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
      />
    </div>
  );
}
ControlledCalendar.displayName = 'ControlledCalendar';

const meta = {
  title: 'Core/CalendarDatePicker',
  component: CalendarDatePicker,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    'aria-label': 'Termin auswählen',
    firstWeekday: CalendarWeekdays.Monday,
    today: new Date(2026, 11, 3),
    value: new Date(2026, 11, 31),
    onChange: () => undefined,
    labels: {
      weekdays: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
      shortWeekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
      formatDate: (value) => date.format(value),
      formatMonth: (value) => month.format(value),
      nextMonth: 'Nächster Monat',
      previousMonth: 'Vorheriger Monat',
      placeholder: 'Kein Datum gewählt',
      weekNumber: 'Kalenderwoche',
      shortWeekNumber: 'KW',
    },
  },
  render: (args) =>
    args.mode === 'range' ? <RangeCalendar {...args} /> : <ControlledCalendar {...args} />,
} satisfies Meta<typeof CalendarDatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DateSelection: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const december = canvas.getByRole('button', { name: /31. Dezember 2026/ });
    december.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByText('Januar 2027')).toBeVisible();
    const january = canvas.getByRole('button', { name: /\b1\. Januar 2027/ });
    await expect(january).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(january.closest('[role=gridcell]')).toHaveAttribute('aria-selected', 'true');
  },
};
export const SundayFirst: Story = {
  args: {
    firstWeekday: CalendarWeekdays.Sunday,
    minDate: new Date(2026, 11, 2),
    maxDate: new Date(2026, 11, 8),
    value: null,
  },
};
export const WeekRange: Story = {
  args: {
    today: new Date(2026, 11, 14),
    value: new Date(2026, 11, 14),
    highlightedRange: { start: new Date(2026, 11, 14), end: new Date(2026, 11, 20) },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const monday = canvas.getByRole('button', { name: /14. Dezember 2026/ });
    await expect(monday.closest('[role=gridcell]')).toHaveAttribute('data-range-start');
    const sunday = canvas.getByRole('button', { name: /20. Dezember 2026/ });
    await expect(sunday.closest('[role=gridcell]')).toHaveAttribute('data-range-end');
  },
};
export const WeekNumbers: Story = {
  args: { formatWeekNumber: (weekStart) => String(isoWeek(weekStart)) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const weeks = () => canvas.getAllByRole('rowheader').map((cell) => cell.textContent);
    await expect(canvas.getByRole('columnheader', { name: 'Kalenderwoche' })).toHaveTextContent(
      'KW',
    );
    await expect(weeks()).toEqual(['49', '50', '51', '52', '53', '1']);
    await userEvent.click(canvas.getByRole('button', { name: 'Nächster Monat' }));
    await expect(weeks()).toEqual(['53', '1', '2', '3', '4', '5']);
  },
};

function RangeCalendar(args: CalendarDatePickerRangeProps) {
  const [value, setValue] = useState(args.value);
  return (
    <div style={{ maxInlineSize: 400 }}>
      <CalendarDatePicker
        {...args}
        mode="range"
        value={value}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
      />
    </div>
  );
}
RangeCalendar.displayName = 'RangeCalendar';

export const RangeSelection: Story = {
  args: {
    mode: 'range',
    'aria-label': 'Zeitraum auswählen',
    today: new Date(2026, 11, 30),
    minDate: new Date(2026, 11, 28),
    maxDate: new Date(2027, 0, 5),
    value: null,
  },
};
