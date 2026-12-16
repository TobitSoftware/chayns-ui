import type { Meta, StoryObj } from '@storybook/react-vite';
import usage from '../../../docs/03-components/value-scale/value-scale-usage.md?raw';
import ValueScale from '../src/components/value-scale/ValueScale.js';

const meta = {
  title: 'Core/ValueScale',
  component: ValueScale,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ValueScale>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  args: { value: 3, max: 5, 'aria-label': 'Kosten', 'aria-valuetext': '3 von 5', children: '€' },
};
