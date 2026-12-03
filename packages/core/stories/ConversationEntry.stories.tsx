import usage from '../../../docs/03-components/conversation-entry/conversation-entry-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import ConversationEntry from '../src/components/conversation-entry/ConversationEntry.js';
import List from '../src/components/list/List.js';

const meta = {
  title: 'Core/ConversationEntry',
  component: ConversationEntry,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    author: 'Eva Fischer',
    dateTime: '2026-12-03T09:30:00+01:00',
    timeLabel: '09:30',
    children: 'Das klingt super! Bin dabei.',
  },
} satisfies Meta<typeof ConversationEntry>;
export default meta;
type Story = StoryObj<typeof meta>;
export const ThreadEntries: Story = {
  render: (args) => (
    <List>
      <ConversationEntry {...args} />
      <ConversationEntry {...args} author="Sidekick" origin="KI-Zusammenfassung">
        Eva nimmt am Projektmeeting teil.
      </ConversationEntry>
      <ConversationEntry {...args} author="Thomas Dahm">
        Beitrag zurückgezogen
      </ConversationEntry>
    </List>
  ),
};
