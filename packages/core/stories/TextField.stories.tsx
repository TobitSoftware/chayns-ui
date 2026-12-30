import { useState } from 'react';
import usage from '../../../docs/03-components/text-field/text-field-usage.md?raw';
import TextFieldWithCounter from './examples/TextFieldWithCounter.js';
import counterSource from './examples/TextFieldWithCounter.tsx?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import TextField from '../src/components/text-field/TextField.js';

const meta = {
  title: 'Core/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: { placeholder: 'E-Mail-Adresse', type: 'email' },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const HelpAndCounter: Story = {
  parameters: { docs: { source: { type: 'code', code: counterSource } } },
  render: TextFieldWithCounter,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'E-Mail-Adresse' });

    await userEvent.type(field, 'ada');
    await expect(canvas.getByText('3 / 120')).toBeInTheDocument();
  },
};
export const Error: Story = {
  args: {
    error: 'Bitte gib eine gültige E-Mail-Adresse ein.',
    value: 'invalid',
    onChange: () => undefined,
  },
};
export const Disabled: Story = {
  args: { disabled: true, value: 'name@example.com', onChange: () => undefined },
};
export const Password: Story = {
  args: { placeholder: 'Passwort', type: 'password', autoComplete: 'current-password' },
};

export const ReadOnly: Story = { args: { readOnly: true, value: 'name@example.com' } };

export const WithUnit: Story = {
  args: {
    placeholder: 'Betrag',
    type: 'text',
    inputMode: 'decimal',
    defaultValue: '1.250,00',
    unit: { symbol: '€', label: 'Euro' },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Betrag' });
    await userEvent.click(canvas.getByText('€'));
    await expect(field).toHaveFocus();
    await expect(field).toHaveAccessibleDescription('Euro');
  },
};

export const CreditLimits: Story = {
  args: {
    type: 'text',
    inputMode: 'numeric',
    size: 'compact',
    placeholder: undefined,
    defaultValue: '250.000',
    unit: { symbol: 'von 5.000.000 Credits', label: 'von fünf Millionen Credits' },
  },
  render: (args) => (
    <div className="chayns-storybook-example-stack">
      {[280, 160].map((width) => (
        <div key={width} style={{ inlineSize: width, maxInlineSize: '100%' }}>
          <TextField {...args} aria-label={`Credit-Limit (${width} px)`} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const units = canvas.getAllByText('von 5.000.000 Credits');
    const fields = canvas.getAllByRole('textbox');
    for (const [index, unit] of units.entries()) {
      const field = fields[index];
      const label = unit.closest('label');
      if (!field || !label) throw new Error('Missing credit limit field or unit label');

      await userEvent.click(unit);
      await expect(field).toHaveFocus();
      await expect(field).toHaveValue('250.000');
      await expect(field).toHaveAccessibleDescription('von fünf Millionen Credits');
      await expect(field.getBoundingClientRect().right).toBeLessThanOrEqual(
        label.getBoundingClientRect().left,
      );
      await expect(field.scrollWidth).toBeLessThanOrEqual(field.clientWidth);
      await expect(label.scrollWidth > label.clientWidth).toBe(index === 1);
    }
  },
};

export const Validating: Story = {
  args: {
    defaultValue: 'eva@example.com',
    validationPending: 'Verfügbarkeit wird geprüft …',
    counter: '15/60',
  },
};

export const ErrorOverridesValidation: Story = {
  args: {
    defaultValue: 'eva@example.com',
    validationPending: 'Verfügbarkeit wird geprüft …',
    error: 'Diese Adresse ist bereits vergeben.',
    counter: '15/60',
  },
};

function ModelSearch() {
  const [value, setValue] = useState('GPT');
  return (
    <TextField
      type="search"
      aria-label="Modelle suchen"
      clearLabel="Suche löschen"
      value={value}
      onValueChange={setValue}
    />
  );
}
export const ListSearch: Story = { render: () => <ModelSearch /> };
