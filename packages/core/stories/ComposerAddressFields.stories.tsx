import usage from '../../../docs/03-components/composer-address-fields/composer-address-fields-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import ComposerAddressFields from '../src/components/composer-frame/ComposerAddressFields.js';
import ComposerFrame from '../src/components/composer-frame/ComposerFrame.js';

const row = (label: string, inputPlaceholder: string) => ({
  label,
  inputPlaceholder,
  search: {
    inputValue: '',
    onInputValueChange: fn(),
    selectedItems: [],
    suggestions: [],
    onSelect: fn(),
    onRemove: fn(),
    getItemLabel: (item: unknown) => String(item),
    getRemoveItemLabel: (item: unknown) => `${String(item)} entfernen`,
    renderSelectedItem: (item: unknown) => String(item),
    renderSuggestion: (item: unknown) => String(item),
  },
});

const meta = {
  title: 'Core/ComposerAddressFields',
  component: ComposerAddressFields,
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    to: row('An', 'Empfänger hinzufügen'),
    cc: { ...row('Cc', 'Empfänger in Kopie'), visible: true, toggle: fn() },
    bcc: { ...row('Bcc', 'Empfänger in Blindkopie'), visible: true, toggle: fn() },
    subject: {
      label: 'Betreff',
      placeholder: 'Betreff hinzufügen',
      value: 'Budget Q3',
      onChange: fn(),
    },
  },
} satisfies Meta<typeof ComposerAddressFields>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Fields: Story = {
  render: (args) => (
    <ComposerFrame heading="Neue Nachricht" fields={<ComposerAddressFields {...args} />}>
      Nachricht
    </ComposerFrame>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const to = canvas.getByRole('combobox', { name: 'An' });
    const toRow = to.closest('.chayns-composer-address-fields__row');
    if (!toRow) throw new Error('Address row not found.');
    await userEvent.click(to);
    await expect(getComputedStyle(toRow).outlineStyle).toBe('none');
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    const cc = canvas.getByRole('combobox', { name: 'Cc' });
    await expect(cc).toHaveFocus();
    const ccRow = cc.closest('.chayns-composer-address-fields__row');
    if (!ccRow) throw new Error('Cc row not found.');
    await expect(getComputedStyle(ccRow).outlineStyle).toBe('solid');
    await expect(getComputedStyle(cc).outlineStyle).toBe('none');
    await expect(ccRow.getBoundingClientRect().height).toBeLessThan(49);
  },
};
