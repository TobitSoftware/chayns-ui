import type { Meta, StoryObj } from '@storybook/react-vite';
import '../../../packages/tokens/dist/scoped.css';
import { expect, within, userEvent } from 'storybook/test';
import usage from '../../../docs/03-components/theme-scope/theme-scope-usage.md?raw';
import ThemeScope from '../src/components/theme-scope/ThemeScope.js';
import Popup from '../src/components/popup/Popup.js';
import Button from '../src/components/button/Button.js';
const meta = {
  title: 'Core/ThemeScope',
  component: ThemeScope,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ThemeScope>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  decorators: [
    (Story) => (
      <div data-testid="embedded-host" className="theme-density-l" style={{ fontSize: '17.5px' }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = canvas.getByTestId('embedded-host');
    const trigger = canvas.getByRole('button', { name: 'Details' });
    await expect(trigger).toHaveStyle({ fontSize: '17.5px', paddingBlockStart: '11px' });
    await userEvent.click(trigger);
    const content = within(document.body).getByText('Modell');
    await expect(content.closest('.chayns-ui')).toBe(trigger.closest('.chayns-ui'));
    await expect(content).toHaveStyle({ fontSize: '15px' });
    await expect(getComputedStyle(content).getPropertyValue('--sf').trim()).toBe('1');
    host.style.fontSize = '21px';
    try {
      await expect(trigger).toHaveStyle({ fontSize: '21px', paddingBlockStart: '11px' });
      await expect(content).toHaveStyle({ fontSize: '18px' });
      await userEvent.keyboard('{Escape}');
      await expect(trigger).toHaveFocus();
    } finally {
      host.style.fontSize = '17.5px';
    }
  },
  args: {
    colorMode: 'dark',
    children: (
      <Popup>
        <Popup.Trigger asChild>
          <Button variant="primary">Details</Button>
        </Popup.Trigger>
        <Popup.Content>
          <div style={{ fontSize: 'var(--fs-h2)' }}>
            <span style={{ fontSize: 'var(--fs-caption)' }}>Modell</span>
          </div>
        </Popup.Content>
      </Popup>
    ),
  },
};
