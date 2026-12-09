import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import usage from '../../../docs/03-components/icon/icon-usage.md?raw';
import Icon from '../src/components/icon/Icon.js';

const meta = {
  title: 'Core/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { icon: 'fa-user', 'aria-label': 'Person' },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const icon = within(canvasElement).getByRole('img', { name: 'Person' });
    const regular = icon.querySelector<HTMLElement>('.chayns-icon__weight')!;
    const solid = icon.querySelector<HTMLElement>('.chayns-icon__weight--active')!;
    await expect(getComputedStyle(regular).display).toBe('flex');
    await expect(getComputedStyle(solid).display).toBe('none');
    await userEvent.hover(icon);
    await expect(getComputedStyle(regular).display).toBe('none');
    await expect(getComputedStyle(solid).display).toBe('flex');
    await userEvent.unhover(icon);
    await expect(getComputedStyle(regular).display).toBe('flex');
  },
};

export const Informative: Story = {
  args: { icon: 'fa-circle-info', interactive: false, 'aria-label': 'Information' },
  play: async ({ canvasElement }) => {
    const icon = within(canvasElement).getByRole('img', { name: 'Information' });
    await userEvent.hover(icon);
    await expect(
      getComputedStyle(icon.querySelector<HTMLElement>('.chayns-icon__weight--active')!).display,
    ).toBe('none');
    await userEvent.unhover(icon);
  },
};

export const Controlled: Story = {
  args: { active: true },
  play: async ({ canvasElement }) => {
    const icon = within(canvasElement).getByRole('img', { name: 'Person' });
    const regular = icon.querySelector<HTMLElement>('.chayns-icon__weight')!;
    const solid = icon.querySelector<HTMLElement>('.chayns-icon__weight--active')!;
    await expect(getComputedStyle(regular).display).toBe('none');
    await expect(getComputedStyle(solid).display).toBe('flex');
    await userEvent.hover(icon);
    await expect(getComputedStyle(regular).display).toBe('none');
    await expect(getComputedStyle(solid).display).toBe('flex');
    await userEvent.unhover(icon);
  },
};
export const Brands: Story = { args: { icon: 'fab fa-github', 'aria-label': 'GitHub' } };
