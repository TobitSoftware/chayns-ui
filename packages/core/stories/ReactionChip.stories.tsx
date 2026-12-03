import { useState } from 'react';
import usage from '../../../docs/03-components/reaction-chip/reaction-chip-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import ReactionChip from '../src/components/reaction-chip/ReactionChip.js';
import type { ReactionChipProps } from '../src/components/reaction-chip/ReactionChip.js';

function ControlledReaction(args: ReactionChipProps) {
  const [pressed, setPressed] = useState(false);
  return (
    <ReactionChip
      {...args}
      aria-label={pressed ? 'Gefällt mir, drei Reaktionen' : 'Gefällt mir, zwei Reaktionen'}
      pressed={pressed}
      countLabel={pressed ? '3' : '2'}
      onClick={() => setPressed(!pressed)}
    />
  );
}
ControlledReaction.displayName = 'ControlledReaction';
const meta = {
  title: 'Core/ReactionChip',
  component: ReactionChip,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    emoji: '👍',
    countLabel: '2',
    'aria-label': 'Gefällt mir, zwei Reaktionen',
    pressed: false,
  },
} satisfies Meta<typeof ReactionChip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Controlled: Story = {
  render: ControlledReaction,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByRole('button', { name: 'Gefällt mir, zwei Reaktionen' });
    await userEvent.click(chip);
    await expect(chip).toHaveAttribute('aria-pressed', 'true');
    await expect(chip).toHaveAccessibleName('Gefällt mir, drei Reaktionen');
  },
};
