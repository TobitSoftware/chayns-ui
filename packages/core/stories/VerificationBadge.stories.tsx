import usage from '../../../docs/03-components/verification-badge/verification-badge-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import VerificationBadge from '../src/components/verification-badge/VerificationBadge.js';

const meta = {
  title: 'Core/VerificationBadge',
  component: VerificationBadge,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: { 'aria-label': 'Konto verifiziert' },
} satisfies Meta<typeof VerificationBadge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const VerifiedIdentity: Story = {
  render: (args) => (
    <span>
      Eva Fischer <VerificationBadge {...args} />
    </span>
  ),
};
