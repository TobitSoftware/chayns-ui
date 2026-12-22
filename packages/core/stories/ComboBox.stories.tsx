import { SettingsRows } from './examples/SettingsRows.js';
import { SavedCategories } from './examples/SavedCategories.js';
import { ComboBoxOption } from './docs/ComboBoxOption.js';
import Icon from '../src/components/icon/Icon.js';
import { ICON_STYLES } from '../src/components/icon/Icon.types.js';
import usage from '../../../docs/03-components/combo-box/combo-box-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import ComboBox from '../src/components/combo-box/ComboBox.js';

const meta = {
  title: 'Core/ComboBox',
  component: ComboBox,
  subcomponents: {
    'ComboBox.Option': ComboBoxOption as never,
  },
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof ComboBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleSelect: Story = {
  args: { children: null },
  render: () => (
    <ComboBox aria-label="Kategorie" placeholder="Kategorie" defaultValue="design">
      <ComboBox.Option value="design">Design</ComboBox.Option>
      <ComboBox.Option value="engineering">Engineering</ComboBox.Option>
      <ComboBox.Option value="support">Support</ComboBox.Option>
    </ComboBox>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Kategorie' });

    await userEvent.click(trigger);
    const popup = within(document.body);
    await expect(popup.getByRole('option', { name: 'Design' })).toBeInTheDocument();
    await expect(popup.getByRole('option', { name: 'Engineering' })).toBeInTheDocument();
  },
};

export const MultiSelect: Story = {
  args: { children: null },
  render: () => (
    <ComboBox aria-label="Kategorien" multiple placeholder="Kategorien">
      <ComboBox.Option value="design">Design</ComboBox.Option>
      <ComboBox.Option value="engineering">Engineering</ComboBox.Option>
      <ComboBox.Option value="support">Support</ComboBox.Option>
      <ComboBox.Option value="product">Product</ComboBox.Option>
    </ComboBox>
  ),
};

export const IconOptions: Story = {
  args: { children: null },
  render: () => (
    <ComboBox placeholder="Icon-Stil" defaultValue="light">
      {ICON_STYLES.map((style) => (
        <ComboBox.Option key={style} value={style} icon={<Icon icon="fa-star" iconStyle={style} />}>
          {style}
        </ComboBox.Option>
      ))}
    </ComboBox>
  ),
};

export const EmptySelection: Story = {
  args: { children: null },
  render: () => (
    <ComboBox placeholder="Anbietertyp">
      <ComboBox.Option value="private">Privat</ComboBox.Option>
      <ComboBox.Option value="commercial">Gewerblich</ComboBox.Option>
      <ComboBox.Option value="public">Öffentlich</ComboBox.Option>
      <ComboBox.Option value="other">Sonstige</ComboBox.Option>
    </ComboBox>
  ),
};

export const AsyncMultiple: Story = {
  args: { children: null },
  render: () => <SavedCategories />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Kategorien' });
    await userEvent.click(trigger);
    await userEvent.keyboard('{Enter}{ArrowDown} ');
    await expect(within(document.body).getByRole('option', { name: 'Technik' })).toHaveFocus();
    await expect(trigger).toHaveTextContent('Design, Technik');
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
  },
};

export const Settings: Story = {
  args: { children: null },
  render: () => <SettingsRows />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('group', { name: 'Zusammenfassung' }),
    ).toHaveAccessibleDescription('Bestimme, wann Du neue Nachrichten erhältst.');
    await userEvent.click(canvas.getByText('Anzeigename'));
    await expect(canvas.getByRole('textbox', { name: 'Anzeigename' })).toHaveFocus();
  },
};

export const TabOrder: Story = {
  args: { children: null },
  render: () => (
    <>
      <button type="button">Zurück</button>
      <ComboBox multiple aria-label="Kategorie">
        <ComboBox.Option value="a">Design</ComboBox.Option>
        <ComboBox.Option value="b">Technik</ComboBox.Option>
      </ComboBox>
      <button type="button">Weiter</button>
    </>
  ),
};

function FilterOptions({ multiple = false }: { multiple?: boolean }) {
  const label = 'Alle';
  const count = 12;
  return (
    <ComboBox multiple={multiple} placeholder="Filter">
      <ComboBox.Option value="all">
        {label} ({count})
      </ComboBox.Option>
      <ComboBox.Option value="new">
        Neue <strong>Nachrichten</strong> ({3})
      </ComboBox.Option>
    </ComboBox>
  );
}

export const ComposedSingle: Story = {
  args: { children: null },
  render: () => <FilterOptions />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Filter' });
    await userEvent.click(trigger);
    await userEvent.keyboard('{Enter}');
    await expect(trigger).toHaveTextContent('Alle (12)');
    await expect(trigger).toHaveAccessibleDescription('Alle (12)');
    await expect(trigger).toHaveFocus();
  },
};
export const ComposedMultiple: Story = {
  args: { children: null },
  render: () => <FilterOptions multiple />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Filter' });
    await userEvent.click(trigger);
    await userEvent.keyboard(' {ArrowDown}{Enter}{Escape}');
    await expect(trigger).toHaveAccessibleDescription('Alle (12), Neue Nachrichten (3)');
  },
};
