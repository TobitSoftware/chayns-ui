import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

const meta = {
  title: 'Tokens/Scrollbars',
  render: () => (
    <div
      role="region"
      aria-label="Scrollbarer Bereich"
      tabIndex={0}
      style={{ width: 240, height: 140, overflow: 'auto', background: 'var(--surface)' }}
    >
      <div style={{ minHeight: 420, padding: 'var(--sp-4)' }}>
        <p>Der Inhalt lässt sich mit Tastatur, Maus und Touch scrollen.</p>
        <button type="button">Fokussierbarer Inhalt</button>
      </div>
    </div>
  ),
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const NativeScrollbars: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = canvas.getByRole('region', { name: 'Scrollbarer Bereich' });
    const button = canvas.getByRole('button', { name: 'Fokussierbarer Inhalt' });
    const style = () => getComputedStyle(region);
    await expect(region.scrollHeight).toBeGreaterThan(region.clientHeight);
    await expect(style().scrollbarGutter).toBe('stable');

    if (
      matchMedia('(hover: hover) and (forced-colors: none)').matches &&
      !matchMedia('(any-pointer: coarse)').matches
    ) {
      await userEvent.unhover(region);
      await expect(style().scrollbarWidth).toBe('thin');
      await expect(style().scrollbarColor).toContain('rgba(0, 0, 0, 0)');
      const width = region.clientWidth;
      const probe = document.createElement('span');
      probe.style.scrollbarColor = 'var(--border) transparent';
      region.append(probe);
      try {
        const visibleColors = getComputedStyle(probe).scrollbarColor;
        await expect(visibleColors).toContain('rgba(0, 0, 0, 0)');
        await userEvent.hover(region);
        await waitFor(() => expect(style().scrollbarColor).toBe(visibleColors));
        await expect(region.clientWidth).toBe(width);
        button.focus();
        await userEvent.unhover(region);
        await expect(button).toHaveFocus();
        await waitFor(() => expect(style().scrollbarColor).toBe(visibleColors));
        button.blur();
        await waitFor(() => expect(style().scrollbarColor).toContain('rgba(0, 0, 0, 0)'));
        await expect(region.clientWidth).toBe(width);
      } finally {
        probe.remove();
      }
    }

    region.focus();
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(region.scrollTop).toBeGreaterThan(0));
    region.blur();
  },
};
