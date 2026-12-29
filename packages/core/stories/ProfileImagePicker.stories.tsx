import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import usage from '../../../docs/03-components/profile-image-picker/profile-image-picker-usage.md?raw';
import ProfileImagePicker from '../src/components/profile-image-picker/ProfileImagePicker.js';
import ProfileImageExample from './examples/ProfileImageExample.js';
import { transparentAvatar } from './mocks/transparent-avatar.js';

const meta = {
  title: 'Core/ProfileImagePicker',
  component: ProfileImagePicker,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    name: 'Agent mit beschränkter Sichtbarkeit',
    labels: {
      add: 'Profilbild hinzufügen',
      actions: 'Profilbild bearbeiten',
      change: 'Ändern',
      remove: 'Löschen',
      busy: 'Profilbild wird aktualisiert',
      error: 'Das Bild konnte nicht aktualisiert werden.',
    },
    onUpload: fn<(file: File) => Promise<void>>(
      () => new Promise<void>((resolve) => setTimeout(resolve, 650)),
    ),
    onDelete: fn<() => Promise<void>>().mockResolvedValue(undefined),
  },
} satisfies Meta<typeof ProfileImagePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SideKick: Story = {
  name: 'SideKick',
  args: { src: './profile-image-agent.svg' },
  render: (args) => <ProfileImageExample key={args.src} {...args} sideKick />,
};

export const WithoutImage: Story = {
  render: (args) => <ProfileImageExample key={args.src} {...args} />,
};

export const WithImageBackground: Story = {
  args: {
    src: transparentAvatar,
    imageBackground: 'linear-gradient(135deg, var(--surface), var(--accent-200))',
  },
  render: (args) => <ProfileImageExample key={args.src} {...args} />,
};
