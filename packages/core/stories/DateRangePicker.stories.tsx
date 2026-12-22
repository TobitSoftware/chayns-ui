import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import usage from '../../../docs/03-components/date-range-picker/date-range-picker-usage.md?raw';
import DateRangePicker, {
  type DateRangePickerProps,
} from '../src/components/date-range-picker/DateRangePicker.js';

function Controlled(args: DateRangePickerProps) {
  const [value, setValue] = useState(args.value);
  return (
    <div style={{ maxInlineSize: 207 }}>
      <DateRangePicker {...args} value={value} onChange={setValue} />
    </div>
  );
}
Controlled.displayName = 'ControlledDateRangePicker';
const meta = {
  title: 'Core/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } } },
  args: {
    value: null,
    label: 'Reisezeitraum',
    locale: 'de-DE',
    firstWeekday: 1,
    today: new Date(2026, 2, 28),
    onChange: () => undefined,
    labels: {
      weekdays: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
      shortWeekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
      formatDate: (d) => d.toLocaleDateString('de-DE', { dateStyle: 'long' }),
      formatMonth: (d) => d.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' }),
      nextMonth: 'Nächster Monat',
      previousMonth: 'Vorheriger Monat',
      placeholder: 'Zeitraum auswählen',
      apply: 'Übernehmen',
      cancel: 'Abbrechen',
    },
  },
  render: (args) => <Controlled {...args} />,
} satisfies Meta<typeof DateRangePicker>;
export default meta;
export const Travel: StoryObj<typeof meta> = {};
