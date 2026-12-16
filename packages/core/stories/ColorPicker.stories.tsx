import type { Meta, StoryObj } from '@storybook/react-vite';
import usage from '../../../docs/03-components/color-picker/color-picker-usage.md?raw';
import ColorPicker from '../src/components/color-picker/ColorPicker.js';
import { useState } from 'react';
import { fn } from 'storybook/test';
import type { ColorPickerProps } from '../src/components/color-picker/ColorPicker.js';
function Example(props: ColorPickerProps) {
  const [value, setValue] = useState(props.value);
  return (
    <ColorPicker
      {...props}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        props.onValueChange(next);
      }}
    />
  );
}
const meta = {
  title: 'Core/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ColorPicker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  args: {
    label: 'Kopfleiste',
    alpha: true,
    value: '#005EB8FF',
    presets: ['#005EB8FF', '#FFFFFF80'],
    labels: {
      color: 'Farbe wählen',
      hex: 'Hex-Wert',
      invalid: 'Ungültiger Farbwert',
      opacity: 'Deckkraft',
      formatOpacity: (n: number) => Math.round((n * 100) / 255) + ' %',
    },
    onValueChange: fn(),
  },
  render: (args) => <Example {...args} />,
};
