import usage from '../../../docs/03-components/icon-button/icon-button-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import IconButton from '../src/components/icon-button/IconButton.js';
import { BUTTON_VARIANTS } from '../src/components/button/Button.types.js';

const meta = {
  title: 'Core/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Anhang hinzufügen',
    icon: 'fa-paperclip',
    variant: 'ghost',
  },
  argTypes: {
    'aria-label': {
      control: 'text',
      description:
        'Localized accessible name. Use this or aria-labelledby, but never both at once.',
      table: { category: 'Accessibility', type: { summary: 'string' } },
    },
    'aria-labelledby': {
      control: false,
      description:
        'ID of an external element that provides the localized accessible name. Use this or aria-label.',
      table: { category: 'Accessibility', type: { summary: 'string' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables focus and activation using the native disabled attribute.',
      table: {
        category: 'Native button',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    loading: {
      control: 'boolean',
      description: 'Shows a spinner and disables activation while preserving the accessible name.',
      table: {
        category: 'State',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    icon: {
      control: 'text',
      description:
        'Required FontAwesome Classic icon name. The component renders Regular at rest and Solid on hover or active.',
      table: { category: 'Content', type: { summary: '`fa-${string}`' } },
    },
    type: {
      control: 'inline-radio',
      description: 'Native button type. Defaults to button to prevent accidental form submission.',
      options: ['button', 'submit', 'reset'],
      table: {
        category: 'Native button',
        defaultValue: { summary: 'button' },
        type: { summary: 'button | submit | reset' },
      },
    },
    variant: {
      control: 'select',
      description: 'Required visual emphasis that communicates the action’s role.',
      options: BUTTON_VARIANTS,
      table: {
        category: 'Appearance',
        type: { summary: 'primary | outline | ghost | danger' },
      },
    },
  },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
    controls: {
      include: [
        'variant',
        'icon',
        'aria-label',
        'aria-labelledby',
        'type',
        'disabled',
        'loading',
        'isActive',
        'disableHoverLift',
      ],
    },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoHoverLift: Story = {
  args: { disableHoverLift: true },
};

export const GhostToggle: Story = {
  args: { 'aria-label': 'Anheften', icon: 'fa-thumbtack', isActive: false },
  render: function Render(args) {
    const [active, setActive] = useState(args.isActive ?? false);
    return (
      <IconButton
        {...args}
        isActive={active}
        onClick={(event) => {
          args.onClick?.(event);
          if (!event.defaultPrevented) setActive(!active);
        }}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Anheften' });
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await userEvent.unhover(button);
    await expect(
      getComputedStyle(button.querySelector('.chayns-button-icon__weight--active')!).display,
    ).toBe('flex');
    await expect(
      getComputedStyle(
        button.querySelector(
          '.chayns-button-icon__weight:not(.chayns-button-icon__weight--active)',
        )!,
      ).display,
    ).toBe('none');
    await userEvent.keyboard(' ');
    await expect(button).toHaveAttribute('aria-pressed', 'false');
  },
};

export const Attachment: Story = {};
export const Highlighted: Story = {
  args: {
    'aria-label': 'Sidekick öffnen',
    icon: 'fa-wand-magic-sparkles',
    variant: 'primary',
  },
};
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = {
  args: { 'aria-label': 'Wird gespeichert', icon: 'fa-floppy-disk', loading: true },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-row">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <>
      <IconButton aria-label="Erstellen" icon="fa-plus" variant="primary" />
      <IconButton aria-label="Antworten" icon="fa-reply-all" variant="outline" />
      <IconButton aria-label="Optionen" icon="fa-ellipsis" variant="ghost" />
      <IconButton aria-label="Löschen" icon="fa-trash" variant="danger" />
    </>
  ),
};
