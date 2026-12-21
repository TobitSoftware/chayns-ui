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
