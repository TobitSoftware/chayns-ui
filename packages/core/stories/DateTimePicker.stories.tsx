import usage from '../../../docs/03-components/date-time-picker/date-time-picker-usage.md?raw';
import ControlledTimePicker from './examples/ControlledTimePicker.js';
import timeSource from './examples/ControlledTimePicker.tsx?raw';
import ControlledDatePicker from './examples/ControlledDatePicker.js';
import dateSource from './examples/ControlledDatePicker.tsx?raw';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import DateTimePicker from '../src/components/date-time-picker/DateTimePicker.js';

const wheelLabels = {
  day: 'Tag',
  dayPeriod: 'Tageszeit',
  hour: 'Stunde',
  minute: 'Minute',
  month: 'Monat',
  year: 'Jahr',
};

const meta = {
  title: 'Core/DateTimePicker',
  component: DateTimePicker,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof DateTimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Time: Story = {
  args: {
    label: 'Uhrzeit',
    locale: 'de-DE',
    onChange: () => undefined,
    placeholder: 'Uhrzeit auswählen',
    value: new Date(2026, 8, 22, 10, 30),
    wheelLabels,
  },
  parameters: { docs: { source: { type: 'code', code: timeSource } } },
  render: ControlledTimePicker,
};

export const DateMode: Story = {
  args: {
    label: 'Datum',
    locale: 'de-DE',
    mode: 'date',
    onChange: () => undefined,
    placeholder: 'Datum auswählen',
    value: new Date(2026, 8, 22),
    wheelLabels,
  },
  parameters: { docs: { source: { type: 'code', code: dateSource } } },
  render: ControlledDatePicker,
};

export const InlineDateTime: Story = {
  args: {
    inline: true,
    label: 'Termin',
    locale: 'de-DE',
    minuteStep: 15,
    mode: 'date-time',
    onChange: () => undefined,
    placeholder: 'Termin auswählen',
    value: new Date(2026, 8, 22, 10, 30),
    wheelLabels,
  },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <DateTimePicker {...args} onChange={setValue} value={value} />;
  },
};

export const InlineTimeWithEnlargedText: Story = {
  args: { ...Time.args, inline: true },
  render: (args) => (
    <div style={{ zoom: 1.5, fontSize: '2rem', lineHeight: 1.7, '--sf': 1.07 } as CSSProperties}>
      <ControlledTimePicker {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const hour = within(canvasElement).getByRole('listbox', { name: 'Stunde' });
    const center = (node: Element) => {
      const { top, bottom } = node.getBoundingClientRect();
      return (top + bottom) / 2;
    };
    const checkCenteredHour = (name: string) =>
      waitFor(async () => {
        const option = within(hour).getByRole('option', { name, selected: true });
        await expect(Math.abs(center(option) - center(hour))).toBeLessThan(1.5);
      });

    await checkCenteredHour('10');
    hour.focus();
    await userEvent.keyboard('{ArrowDown}');
    await checkCenteredHour('11');
  },
};
