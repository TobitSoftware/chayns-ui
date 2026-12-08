import usage from '../../../docs/03-components/button/button-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import Button from '../src/components/button/Button.js';
import { BUTTON_RADII, BUTTON_VARIANTS } from '../src/components/button/Button.types.js';

const meta = {
  title: 'Core/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Erstellen',
    variant: 'primary',
  },
  argTypes: {
    radius: { control: 'select', options: BUTTON_RADII },
    children: {
      control: 'text',
      description: 'Visible, non-empty content that labels the native button.',
      table: { category: 'Content', type: { summary: 'ReactNode' } },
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
      description: 'Shows a spinner, keeps the label stable and disables activation.',
      table: {
        category: 'State',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    icon: {
      control: 'text',
      description:
        'Optional leading FontAwesome Classic icon name. The component renders Regular at rest and Solid on hover or active.',
      table: {
        category: 'Content',
        type: { summary: '`fa-${string}`' },
      },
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
        'radius',
        'icon',
        'children',
        'type',
        'disabled',
        'loading',
        'isActive',
        'disableHoverLift',
      ],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoHoverLift: Story = {
  args: { variant: 'outline', icon: 'fa-plus', disableHoverLift: true },
};

export const GhostToggle: Story = {
  args: { variant: 'ghost', icon: 'fa-thumbtack', children: 'Anheften', isActive: false },
  render: function Render(args) {
    const [active, setActive] = useState(args.isActive ?? false);
    return (
      <Button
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
    await waitFor(async () => {
      await expect(getComputedStyle(button).transform).toBe('none');
    });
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

export const Primary: Story = {
  args: { icon: 'fab fa-google', onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Erstellen' });
    const target = button.getBoundingClientRect();

    await expect(target.width).toBeGreaterThanOrEqual(24);
    await expect(target.height).toBeGreaterThanOrEqual(24);

    const restingShadow = getComputedStyle(button).boxShadow;
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await waitFor(async () => {
      await expect(getComputedStyle(button).boxShadow).not.toBe('none');
      await expect(getComputedStyle(button).boxShadow).not.toBe(restingShadow);
    });

    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};
export const Radii: Story = {
  render: (args) => (
    <div className="chayns-storybook-example-row">
      {BUTTON_RADII.map((radius) => (
        <Button {...args} key={radius} radius={radius}>
          {radius}
        </Button>
      ))}
    </div>
  ),
};

export const Outline: Story = {
  args: { children: 'Antworten', icon: 'fa-reply-all', variant: 'outline' },
};
export const Ghost: Story = {
  args: { children: 'Optionen', icon: 'fa-gear', variant: 'ghost' },
};
export const Danger: Story = {
  args: { children: 'Löschen', icon: 'fa-trash', variant: 'danger' },
};
export const Disabled: Story = { args: { children: 'Aktion', disabled: true } };
export const Loading: Story = { args: { children: 'Wird gespeichert', loading: true } };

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
      <Button icon="fa-plus" variant="primary">
        Erstellen
      </Button>
      <Button icon="fa-reply-all" variant="outline">
        Antworten
      </Button>
      <Button icon="fa-gear" variant="ghost">
        Optionen
      </Button>
      <Button icon="fa-trash" variant="danger">
        Löschen
      </Button>
    </>
  ),
};

export const LongLocalizedContent: Story = {
  args: {
    children: 'Änderungen für alle ausgewählten Empfängerinnen und Empfänger übernehmen',
    variant: 'outline',
  },
  decorators: [
    (StoryComponent) => (
      <div className="chayns-storybook-example-constrained">
        <StoryComponent />
      </div>
    ),
  ],
};

export const FormBehavior: Story = {
  render: () => (
    <form className="chayns-storybook-example-row" onSubmit={(event) => event.preventDefault()}>
      <Button variant="ghost">Optionen</Button>
      <Button icon="fa-plus" type="submit" variant="primary">
        Erstellen
      </Button>
    </form>
  ),
};
