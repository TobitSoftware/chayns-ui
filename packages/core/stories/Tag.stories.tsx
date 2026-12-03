import usage from '../../../docs/03-components/tag/tag-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import Tag from '../src/components/tag/Tag.js';

const meta = {
  title: 'Core/Tag',
  component: Tag,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: { children: 'Redaktion', remove: { label: 'Redaktion entfernen', onRemove: fn() } },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Tags: Story = {
  render: (args) => (
    <>
      <Tag>Team</Tag> <Tag {...args} />
    </>
  ),
  play: async ({ canvasElement, args }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Redaktion entfernen' }),
    );
    await expect(args.remove?.onRemove).toHaveBeenCalledOnce();
  },
};
