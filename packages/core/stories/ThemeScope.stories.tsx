import type { Meta, StoryObj } from '@storybook/react-vite';
import '../../../packages/tokens/dist/scoped.css';
import { expect, within, userEvent } from 'storybook/test';
import usage from '../../../docs/03-components/theme-scope/theme-scope-usage.md?raw';
import ThemeScope from '../src/components/theme-scope/ThemeScope.js';
import Popup from '../src/components/popup/Popup.js';
const meta = {
  title: 'Core/ThemeScope',
  component: ThemeScope,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ThemeScope>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Details' });
    await userEvent.click(trigger);
    const content = within(document.body).getByText('Modell');
    await expect(content.closest('.chayns-ui')).toBe(trigger.closest('.chayns-ui'));
    await expect(getComputedStyle(content).getPropertyValue('--sf').trim()).toBe('0.9');
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
  },
  args: {
    colorMode: 'dark',
    density: 's',
    children: (
      <Popup>
        <Popup.Trigger>Details</Popup.Trigger>
        <Popup.Content>Modell</Popup.Content>
      </Popup>
    ),
  },
};
