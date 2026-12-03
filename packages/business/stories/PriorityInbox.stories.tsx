import usage from '../../../docs/03-components/priority-inbox/priority-inbox-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import PriorityInbox from '../src/components/priority-inbox/PriorityInbox.js';

const loadUrgent = fn();
const loadInfo = fn();
const meta = {
  title: 'Business/PriorityInbox',
  component: PriorityInbox,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    labels: {
      urgent: 'Dringend',
      important: 'Wichtig',
      info: 'Info',
      empty: 'Keine Nachrichten',
      loadMore: 'Weitere Nachrichten laden',
      priorities: 'Priorität ändern',
      manual: 'Manuell priorisiert',
    },
    adapter: {
      messages: [
        {
          id: 'm1',
          priority: 'urgent',
          subject: 'Vertrag unterschreiben',
          origin: 'E-Mail · Team',
          receivedAt: 1796285640000,
          timeLabel: '09:14',
        },
        {
          id: 'm2',
          priority: 'urgent',
          subject: 'Rückruf übernehmen',
          origin: 'Messenger',
          receivedAt: 1796280240000,
          timeLabel: '07:44',
          manualPriority: true,
        },
        {
          id: 'm3',
          priority: 'info',
          subject: 'Monatlicher Newsletter',
          origin: 'E-Mail · Team',
          receivedAt: 1796285640000,
          timeLabel: '09:14',
        },
      ],
      pages: { urgent: { loadMore: loadUrgent }, info: { loadMore: loadInfo } },
    },
  },
} satisfies Meta<typeof PriorityInbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const GroupedMessages: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const urgent = within(canvas.getByRole('region', { name: 'Dringend' }));
    await expect(urgent.getAllByRole('listitem')[0]).toHaveTextContent('Vertrag unterschreiben');
    await userEvent.click(canvas.getByRole('button', { name: 'Info' }));
    const info = within(canvas.getByRole('region', { name: 'Info' }));
    await userEvent.click(info.getByRole('button', { name: 'Weitere Nachrichten laden' }));
    await expect(loadInfo).toHaveBeenCalledOnce();
    await expect(loadUrgent).not.toHaveBeenCalled();
  },
};

export const PageError: Story = {
  args: {
    adapter: {
      ...meta.args.adapter,
      pages: {
        urgent: {
          error: 'Weitere dringende Nachrichten konnten nicht geladen werden.',
          loadMore: loadUrgent,
        },
      },
    },
  },
};
