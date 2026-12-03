import usage from '../../../docs/03-components/expandable-content/expandable-content-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import ExpandableContent from '../src/components/expandable-content/ExpandableContent.js';

const meta = {
  title: 'Core/ExpandableContent',
  component: ExpandableContent,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    preview:
      'Das Budget ist freigegeben. Der nächste Schritt ist die Abstimmung mit dem Projektteam.',
    children: <p>Das Projektteam bespricht den Zeitplan und die nächsten Termine am Donnerstag.</p>,
    moreLabel: 'Mehr anzeigen',
    lessLabel: 'Weniger anzeigen',
  },
} satisfies Meta<typeof ExpandableContent>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Preview: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('button', { name: 'Mehr anzeigen' });
    await userEvent.click(toggle);
    await expect(canvas.getByText(/Das Projektteam bespricht/)).toBeVisible();
    await userEvent.keyboard('{Enter}');
    await expect(toggle).toHaveFocus();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  },
};
