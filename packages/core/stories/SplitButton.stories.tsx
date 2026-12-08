import usage from '../../../docs/03-components/split-button/split-button-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import SplitButton from '../src/components/split-button/SplitButton.js';
import { BUTTON_VARIANTS } from '../src/components/button/Button.types.js';

const createItems = () => [
  { icon: 'fa-clock' as const, onClick: fn(), text: 'Später senden' },
  { icon: 'fa-calendar' as const, onClick: fn(), text: 'Zeitpunkt planen' },
  { icon: 'fa-floppy-disk' as const, onClick: fn(), text: 'Als Entwurf speichern' },
];

const meta = {
  title: 'Core/SplitButton',
  component: SplitButton,
  tags: ['autodocs'],
  args: {
    children: 'Senden',
    items: createItems(),
    variant: 'primary',
  },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
    controls: { disable: true },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: BUTTON_VARIANTS,
    },
  },
} satisfies Meta<typeof SplitButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoHoverLift: Story = {
  args: { icon: 'fa-paper-plane', disableHoverLift: true },
};

export const Primary: Story = {
  render: () => (
    <SplitButton items={createItems()} onClick={fn()} variant="primary">
      Senden
    </SplitButton>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole('button');
    await userEvent.click(buttons[1]!);
    const body = within(document.body);
    await expect(body.getByRole('menu')).toBeInTheDocument();
    await expect(buttons[1]).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{Escape}');
  },
};

export const AllVariants: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-row">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <>
      <SplitButton items={createItems()} variant="primary">
        Senden
      </SplitButton>
      <SplitButton items={createItems()} variant="outline">
        Antworten
      </SplitButton>
      <SplitButton items={createItems()} variant="ghost">
        Optionen
      </SplitButton>
      <SplitButton items={createItems()} variant="danger">
        Löschen
      </SplitButton>
    </>
  ),
};

export const Disabled: Story = {
  render: () => (
    <SplitButton disabled items={createItems()} variant="primary">
      Senden
    </SplitButton>
  ),
};

export const LongLocalizedLabel: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-constrained">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <SplitButton items={createItems()} variant="outline">
      Änderungen für alle ausgewählten Empfängerinnen und Empfänger übernehmen
    </SplitButton>
  ),
};
