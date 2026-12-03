import usage from '../../../docs/03-components/multi-channel-composer/multi-channel-composer-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import MultiChannelComposer from '../src/components/multi-channel-composer/MultiChannelComposer.js';

const retry = fn();
const meta = {
  title: 'Business/MultiChannelComposer',
  component: MultiChannelComposer,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    labels: {
      heading: 'Neue Nachricht',
      recipients: 'Empfänger hinzufügen',
      remove: (name) => `${name} entfernen`,
      subject: 'Betreff',
      body: 'Nachricht',
      send: 'Senden',
      retry: 'Fehlgeschlagene Kanäle erneut versuchen',
      discard: 'Verwerfen',
      addAttachment: 'Anhang',
      requestProposal: 'Entwurf von Sidekick',
      acceptProposal: 'Entwurf übernehmen',
      rejectProposal: 'Vorschlag verwerfen',
    },
    adapter: {
      draft: {
        id: 'draft',
        revision: 'r1',
        subject: 'Projektstatus',
        body: 'Das Angebot liegt vor.',
        recipients: [
          {
            id: 'mail',
            item: {
              name: 'Eva Fischer',
              label: 'Eva Fischer',
              email: true,
              channelId: 'email',
              channelLabel: 'E-Mail',
            },
          },
          {
            id: 'chat',
            item: {
              name: 'Thomas Dahm',
              label: 'Thomas Dahm',
              email: false,
              channelId: 'messenger',
              channelLabel: 'Messenger',
            },
          },
        ],
      },
      query: '',
      suggestions: [],
      changeQuery: fn(),
      changeDraft: fn(),
      saveStatus: 'Entwurf gespeichert · 09:12',
      deliveries: [
        { id: 'email', state: 'delivered', channelLabel: 'E-Mail', status: 'Gesendet' },
        {
          id: 'messenger',
          state: 'failed',
          channelLabel: 'Messenger',
          status: 'Versand fehlgeschlagen',
        },
      ],
      retry,
    },
  },
} satisfies Meta<typeof MultiChannelComposer>;
export default meta;
type Story = StoryObj<typeof meta>;
export const PartialDelivery: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('textbox', { name: 'Betreff' })).toHaveValue('Projektstatus');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Fehlgeschlagene Kanäle erneut versuchen' }),
    );
    await expect(retry).toHaveBeenCalledWith({
      draftId: 'draft',
      revision: 'r1',
      channelIds: ['messenger'],
    });
  },
};

export const EmailDraft: Story = {
  args: {
    adapter: {
      ...meta.args.adapter,
      draft: {
        ...meta.args.adapter.draft,
        recipients: meta.args.adapter.draft.recipients.slice(0, 1),
      },
      deliveries: [],
      canSend: true,
      send: fn(),
      conflict: 'Auf dem Server gibt es einen neueren Entwurf. Deine Eingaben bleiben erhalten.',
    },
  },
};

export const ChatReply: Story = {
  args: {
    adapter: {
      ...meta.args.adapter,
      draft: {
        ...meta.args.adapter.draft,
        recipients: meta.args.adapter.draft.recipients.slice(1),
      },
      deliveries: [],
      replyChannelId: 'messenger',
      canSend: true,
      send: fn(),
    },
  },
};
