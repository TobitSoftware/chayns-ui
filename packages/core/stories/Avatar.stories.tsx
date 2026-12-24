import usage from '../../../docs/03-components/avatar/avatar-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { AVATAR_SIZES } from '../src/components/avatar/Avatar.types.js';
import Avatar from '../src/components/avatar/Avatar.js';

const transparentAvatar = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><circle cx="48" cy="33" r="18" fill="#6b7280"/><path d="M14 96c2-25 16-38 34-38s32 13 34 38" fill="#6b7280"/></svg>',
)}`;

const meta = {
  title: 'Core/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: { size: { control: 'select', options: AVATAR_SIZES } },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {
  args: {
    name: 'Peter Schmidt',
  },
};

export const DarkInitials: Story = {
  args: { name: 'Peter Schmidt' },
  globals: { colorMode: 'dark' },
};

export const Large: Story = {
  args: { name: 'Peter Schmidt', size: 'large' },
};

export const Small: Story = {
  args: {
    name: 'Peter Schmidt',
    size: 'small',
  },
};

export const WithImage: Story = {
  args: {
    name: 'Eva Fischer',
    src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop',
  },
};

export const WithImageBackgroundColor: Story = {
  args: {
    backgroundColor: 'var(--surface-alt)',
    name: 'Eva Fischer',
    src: transparentAvatar,
  },
};

export const WithBadge: Story = {
  args: {
    badge: <span aria-hidden="true">✉</span>,
    name: 'Peter Schmidt',
  },
};

export const Clickable: Story = {
  args: { name: 'Peter Schmidt', onClick: fn() },
};
