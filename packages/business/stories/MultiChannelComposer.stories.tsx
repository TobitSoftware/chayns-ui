import usage from '../../../docs/03-components/multi-channel-composer/multi-channel-composer-usage.md?raw';
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import '@chayns-ui/business/styles.css';
import MultiChannelComposer from '../src/components/multi-channel-composer/MultiChannelComposer.js';
import MarkdownEditor from '../src/components/markdown-editor/MarkdownEditor.js';
import HtmlEmailEditor from '../src/components/html-email-editor/HtmlEmailEditor.js';
import type { MultiChannelDraft } from '../src/components/multi-channel-composer/MultiChannelComposer.types.js';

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
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox', { name: 'Betreff' })).toBeVisible();
  },
};

const editorChanges = fn();

function AddressingExample({ editor }: { editor?: 'markdown' | 'html' }) {
  const [draft, setDraft] = useState<MultiChannelDraft>({
    id: 'addressed',
    revision: 'r1',
    recipients: [
      {
        id: 'eva-mail',
        item: {
          name: 'Eva Fischer',
          label: 'Eva Fischer',
          personId: 'eva',
          email: true,
          channelId: 'email',
          channelLabel: 'E-Mail',
          channelIcon: 'fa-envelope',
          channelColor: '#1a73e8',
        },
      },
    ],
    cc: [],
    bcc: [],
    subject: 'Budget Q3: Freigabe',
    body: '',
  });
  const [toQuery, setToQuery] = useState('');
  const [ccQuery, setCcQuery] = useState('');
  const [bccQuery, setBccQuery] = useState('');
  const suggestions = [
    {
      id: 'eva-mail',
      item: {
        name: 'Eva Fischer',
        label: 'Eva Fischer',
        personId: 'eva',
        email: true,
        channelId: 'email',
        channelLabel: 'E-Mail',
        channelIcon: 'fa-envelope' as const,
        channelColor: '#1a73e8',
      },
    },
    {
      id: 'thomas-chat',
      item: {
        name: 'Thomas Dahm',
        label: 'Thomas Dahm',
        personId: 'thomas',
        email: false,
        channelId: 'messenger',
        channelLabel: 'Messenger',
        channelIcon: 'fa-comment-dots' as const,
        channelColor: '#25d366',
      },
    },
  ];
  return (
    <MultiChannelComposer
      labels={{
        ...meta.args.labels,
        addressing: {
          to: 'An',
          toPlaceholder: 'Empfänger hinzufügen',
          cc: 'Cc',
          ccPlaceholder: 'Empfänger in Kopie',
          bcc: 'Bcc',
          bccPlaceholder: 'Empfänger in Blindkopie',
          subjectPlaceholder: 'Betreff hinzufügen',
        },
      }}
      adapter={{
        draft,
        changeDraft: setDraft,
        query: toQuery,
        changeQuery: setToQuery,
        suggestions,
        addressing: {
          cc: { query: ccQuery, suggestions, changeQuery: setCcQuery },
          bcc: { query: bccQuery, suggestions, changeQuery: setBccQuery },
        },
        canSend: true,
        send: fn(),
      }}
    >
      {editor === 'markdown' ? (
        <MarkdownEditor
          aria-label="Nachricht bearbeiten"
          value={draft.body}
          onValueChange={(body) => {
            setDraft((current) => ({ ...current, body }));
            editorChanges(body);
          }}
        />
      ) : editor === 'html' ? (
        <HtmlEmailEditor
          aria-label="Nachricht bearbeiten"
          value={draft.body}
          onValueChange={(body) => {
            setDraft((current) => ({ ...current, body }));
            editorChanges(body);
          }}
        />
      ) : undefined}
    </MultiChannelComposer>
  );
}
AddressingExample.displayName = 'AddressingExample';

export const Addressing: Story = {
  render: () => <AddressingExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() =>
      expect(canvas.getByRole('img', { name: 'E-Mail' })).toHaveStyle({ color: '#1a73e8' }),
    );
    const ccToggle = canvas.getByRole('button', { name: 'Cc' });
    await userEvent.click(ccToggle);
    await expect(ccToggle).toHaveFocus();
    await expect(ccToggle).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(canvas.getByRole('combobox', { name: 'Cc' }));
    const popup = within(document.body);
    await expect(popup.queryByRole('option', { name: /Eva Fischer/ })).not.toBeInTheDocument();
    await userEvent.click(popup.getByRole('option', { name: /Thomas Dahm/ }));
    await expect(canvas.getByRole('button', { name: 'Thomas Dahm entfernen' })).toBeVisible();
    const messengerIcon = canvas.getByRole('img', { name: 'Messenger' });
    await waitFor(() =>
      expect(getComputedStyle(messengerIcon).color).toBe(
        getComputedStyle(messengerIcon.closest('.chayns-search-box__item')!).color,
      ),
    );
    await userEvent.click(ccToggle);
    await expect(canvas.queryByRole('combobox', { name: 'Cc' })).not.toBeInTheDocument();
    await expect(
      canvas.queryByRole('button', { name: 'Thomas Dahm entfernen' }),
    ).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Bcc' }));
    await expect(canvas.getByRole('combobox', { name: 'Bcc' })).toBeVisible();
    await expect(canvas.getByRole('textbox', { name: 'Betreff' })).toHaveValue(
      'Budget Q3: Freigabe',
    );
  },
};

export const MarkdownContent: Story = {
  render: () => <AddressingExample editor="markdown" />,
  play: async ({ canvasElement }) => {
    editorChanges.mockClear();
    const canvas = within(canvasElement);
    const composer = canvasElement.querySelector('.chayns-composer-frame');
    const content = canvasElement.querySelector('.chayns-composer-frame__content');
    const footer = canvasElement.querySelector('.chayns-composer-frame__footer');
    if (!composer || !content || !footer) throw new Error('Composer layout is incomplete.');
    await expect(content.getBoundingClientRect().left).toBeCloseTo(
      composer.getBoundingClientRect().left +
        parseFloat(getComputedStyle(composer).borderLeftWidth),
      0,
    );
    await expect(content.getBoundingClientRect().right).toBeCloseTo(
      composer.getBoundingClientRect().right -
        parseFloat(getComputedStyle(composer).borderRightWidth),
      0,
    );
    await expect(getComputedStyle(footer).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await userEvent.click(canvas.getByRole('button', { name: 'Cc' }));
    await expect(canvas.getByRole('combobox', { name: 'Cc' })).toBeVisible();
    await expect(canvas.getByRole('textbox', { name: 'Betreff' })).toHaveValue(
      'Budget Q3: Freigabe',
    );
    await userEvent.type(canvas.getByRole('textbox', { name: 'Nachricht bearbeiten' }), 'Hallo');
    await expect(editorChanges).toHaveBeenLastCalledWith('Hallo');
  },
};

export const HtmlContent: Story = {
  render: () => <AddressingExample editor="html" />,
  play: async ({ canvasElement }) => {
    editorChanges.mockClear();
    const canvas = within(canvasElement);
    const editor = canvasElement.querySelector('.chayns-html-email-editor');
    if (!editor) throw new Error('HTML email editor not found.');
    await expect(getComputedStyle(editor).borderTopWidth).toBe('0px');
    await expect(getComputedStyle(editor).borderRightWidth).toBe('0px');
    await expect(getComputedStyle(editor).borderBottomWidth).toBe('0px');
    await expect(getComputedStyle(editor).borderLeftWidth).toBe('0px');
    await userEvent.click(canvas.getByRole('button', { name: 'Bcc' }));
    await expect(canvas.getByRole('combobox', { name: 'Bcc' })).toBeVisible();
    await expect(canvas.getByRole('textbox', { name: 'Betreff' })).toHaveValue(
      'Budget Q3: Freigabe',
    );
    await userEvent.type(canvas.getByRole('textbox', { name: 'Nachricht bearbeiten' }), 'Hallo');
    await expect(editorChanges).toHaveBeenLastCalledWith(expect.stringContaining('Hallo'));
  },
};
