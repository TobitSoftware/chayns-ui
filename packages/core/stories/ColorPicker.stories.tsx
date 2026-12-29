import type { Meta, StoryObj } from '@storybook/react-vite';
import usage from '../../../docs/03-components/color-picker/color-picker-usage.md?raw';
import ColorPicker from '../src/components/color-picker/ColorPicker.js';
import { useState } from 'react';
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test';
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
const labels = {
  color: 'Sättigung und Helligkeit',
  saturation: 'Sättigung',
  brightness: 'Helligkeit',
  hue: 'Farbton',
  format: 'Farbformat',
  hex: 'Hex-Wert',
  rgb: 'RGB-Wert',
  invalid: 'Ungültiger Farbwert',
};
const meta = {
  title: 'Core/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ColorPicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Hauptfarbe', value: '#0f6d7e', labels, onValueChange: fn() },
  render: (args) => <Example {...args} />,
  play: async ({ canvasElement, args }) => {
    const trigger = within(canvasElement).getByRole('button', { name: /^Hauptfarbe/ });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const panel = within(await screen.findByRole('dialog', { name: 'Hauptfarbe' }));
    await waitFor(() => expect(panel.getByRole('slider', { name: 'Sättigung' })).toHaveFocus());
    const swatches = panel.getAllByRole('button', { name: /^#/ });
    const [first, second] = swatches.map((swatch) => swatch.getBoundingClientRect());
    if (!first || !second) throw new Error('Missing swatches');
    await expect(second.left - first.left).toBeGreaterThanOrEqual(24);

    const hex = panel.getByRole('textbox', { name: 'Hex-Wert' });
    await userEvent.clear(hex);
    await userEvent.type(hex, '#1565c0');
    await expect(args.onValueChange).toHaveBeenLastCalledWith('#1565c0');
    await expect(panel.getByRole('button', { name: '#1565C0' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  },
};

export const Alpha: Story = {
  args: {
    label: 'Kopfleiste',
    alpha: true,
    value: '#005EB880',
    presets: ['#005EB8FF', '#005EB880', '#FFFFFF80'],
    labels: {
      ...labels,
      opacity: 'Deckkraft',
      formatOpacity: (byte: number) => Math.round((byte * 100) / 255) + ' %',
    },
    onValueChange: fn(),
  },
  render: (args) => <Example {...args} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /^Kopfleiste/ }));
    await expect(await screen.findByRole('slider', { name: 'Deckkraft' })).toHaveAttribute(
      'aria-valuetext',
      '50 %',
    );
    const panel = within(screen.getByRole('dialog', { name: 'Kopfleiste' }));
    const format = panel.getByRole('button', { name: 'Farbformat' });
    await userEvent.click(format);
    await userEvent.click(await panel.findByRole('option', { name: 'RGB' }));
    const value = panel.getByRole('textbox', { name: 'RGB-Wert' });
    await expect(value).toHaveValue('0, 94, 184');
    await expect(value.getBoundingClientRect().height).toBeCloseTo(
      format.getBoundingClientRect().height,
      0,
    );
  },
};

function SavedColorsExample() {
  const [value, setValue] = useState('#7c3aed');
  const [saved, setSaved] = useState<string[]>([]);
  return (
    <ColorPicker
      label="Kalenderfarbe"
      value={value}
      onValueChange={setValue}
      savedColors={saved}
      onSavedColorsChange={setSaved}
      labels={{ ...labels, saveColor: 'Farbe zur Auswahl hinzufügen' }}
    />
  );
}
export const SavedColors: Story = {
  args: { label: 'Kalenderfarbe', value: '#7c3aed', labels, onValueChange: fn() },
  render: () => <SavedColorsExample />,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /^Kalenderfarbe/ }));
    const save = await screen.findByRole('button', { name: 'Farbe zur Auswahl hinzufügen' });
    await userEvent.click(save);
    await expect(await screen.findByRole('button', { name: '#7C3AED' })).toBeVisible();
    await expect(save).toHaveAttribute('aria-disabled', 'true');
  },
};
