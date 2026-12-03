import { useState } from 'react';
import usage from '../../../docs/03-components/range-slider/range-slider-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import RangeSlider from '../src/components/range-slider/RangeSlider.js';
import type { RangeSliderProps } from '../src/components/range-slider/RangeSlider.types.js';

function ControlledRange(args: RangeSliderProps) {
  const [value, setValue] = useState(args.value);
  return (
    <div style={{ maxInlineSize: 400 }}>
      <RangeSlider {...args} value={value} onValueChange={setValue} />
    </div>
  );
}
ControlledRange.displayName = 'ControlledRange';
const meta = {
  title: 'Core/RangeSlider',
  component: RangeSlider,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    label: 'Preisbereich',
    min: 0,
    max: 100,
    step: 5,
    value: [20, 65],
    lowerInputProps: { 'aria-label': 'Mindestpreis' },
    upperInputProps: { 'aria-label': 'Höchstpreis' },
    formatValue: (value) => `${value} Euro`,
    formatRange: ([lower, upper]) => `${lower} – ${upper}`,
    onValueChange: () => undefined,
  },
  render: ControlledRange,
} satisfies Meta<typeof RangeSlider>;
export default meta;
type Story = StoryObj<typeof meta>;
export const PriceRange: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const lower = canvas.getByRole('slider', { name: 'Mindestpreis' });
    const upper = canvas.getByRole('slider', { name: 'Höchstpreis' });
    lower.focus();
    await expect(lower).toHaveAttribute('max', '65');
    await userEvent.tab();
    await expect(upper).toHaveFocus();
    await expect(upper).toHaveAttribute('min', '20');
  },
};
export const CoincidentHandles: Story = { args: { value: [50, 50] } };
