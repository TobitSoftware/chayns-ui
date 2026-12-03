import usage from '../../../docs/03-components/team-talk-thread/team-talk-thread-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import TeamTalkThread from '../src/components/team-talk-thread/TeamTalkThread.js';

const openNew = fn();
const change = fn();
const meta = {
  title: 'Business/TeamTalkThread',
  component: TeamTalkThread,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    labels: {
      title: 'Gespräch',
      empty: 'Noch keine Beiträge',
      older: 'Ältere Beiträge laden',
      reveal: 'Neue Beiträge anzeigen',
      revoked: 'Beitrag zurückgezogen',
    },
    adapter: {
      objectId: 'message',
      pendingMessage: 'Ein neuer Beitrag',
      revealNew: openNew,
      changeReaction: change,
      entries: [
        {
          id: 'm1',
          author: 'Eva Fischer',
          occurredAt: 1796285640000,
          timeLabel: '09:14',
          content: 'Ich bin dabei.',
          reactions: [
            {
              id: 'ok',
              label: 'Gefällt mir, zwei Reaktionen',
              emoji: '👍',
              countLabel: '2',
              reacted: false,
              canReact: true,
            },
          ],
        },
        {
          id: 'm2',
          author: 'Sidekick',
          origin: 'KI-Zusammenfassung',
          occurredAt: 1796280240000,
          timeLabel: '07:44',
          content: 'Das Review ist am Freitag.',
        },
        {
          id: 'm3',
          author: 'Thomas Dahm',
          occurredAt: 1796276700000,
          timeLabel: '06:45',
          content: 'Altinhalt',
          revoked: true,
        },
      ],
    },
  },
} satisfies Meta<typeof TeamTalkThread>;
export default meta;
type Story = StoryObj<typeof meta>;
export const NewsAndReactions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByText('Altinhalt')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Neue Beiträge anzeigen' }));
    await expect(openNew).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole('button', { name: 'Gefällt mir, zwei Reaktionen' }));
    await expect(change).toHaveBeenCalledWith({
      objectId: 'message',
      entryId: 'm1',
      reactionId: 'ok',
      reacted: true,
    });
  },
};
