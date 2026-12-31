import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import MultiChannelComposer from '../src/components/multi-channel-composer/MultiChannelComposer.js';
import type {
  MultiChannelComposerAdapter,
  MultiChannelComposerLabels,
  MultiChannelDraft,
} from '../src/components/multi-channel-composer/MultiChannelComposer.types.js';

vi.mock('../src/components/multi-channel-composer/ChannelIcon.js', () => ({
  default: () => null,
}));

const labels: MultiChannelComposerLabels = {
  heading: 'Neu',
  recipients: 'Empfänger',
  remove: (name) => `${name} entfernen`,
  subject: 'Betreff',
  body: 'Nachricht',
  send: 'Senden',
  retry: 'Retry',
  discard: 'Verwerfen',
  addAttachment: 'Anhang',
  requestProposal: 'Vorschlag',
  acceptProposal: 'Übernehmen',
  rejectProposal: 'Ablehnen',
  addressing: {
    to: 'An',
    toPlaceholder: 'Empfänger hinzufügen',
    cc: 'Cc',
    ccPlaceholder: 'Kopie',
    bcc: 'Bcc',
    bccPlaceholder: 'Blindkopie',
    subjectPlaceholder: 'Betreff hinzufügen',
  },
};
const mail = {
  id: 'mail',
  item: {
    name: 'Eva',
    label: 'Eva',
    personId: 'p1',
    email: true,
    channelId: 'email',
    channelLabel: 'E-Mail',
    channelIcon: 'fa-envelope' as const,
    channelColor: '#1a73e8',
  },
};
const chat = {
  id: 'chat',
  item: {
    name: 'Tom',
    label: 'Tom',
    personId: 'p2',
    email: false,
    channelId: 'chat',
    channelLabel: 'Chat',
    channelIcon: 'fa-comment' as const,
    channelColor: '#25d366',
  },
};
const emptyLookup = { query: '', suggestions: [], changeQuery: vi.fn() };

function Fixture({
  initial,
  send,
}: {
  initial: MultiChannelDraft;
  send: NonNullable<MultiChannelComposerAdapter['send']>;
}) {
  const [draft, setDraft] = useState(initial);
  return (
    <MultiChannelComposer
      labels={labels}
      adapter={{
        draft,
        changeDraft: setDraft,
        query: '',
        changeQuery: vi.fn(),
        suggestions: [],
        addressing: { cc: emptyLookup, bcc: emptyLookup },
        canSend: true,
        send,
      }}
    />
  );
}
Fixture.displayName = 'Fixture';

describe('MultiChannelComposer address fields', () => {
  it('keeps focus on toggles, removes only the closed list, and sends all selected channels', () => {
    const send = vi.fn();
    render(
      <Fixture
        send={send}
        initial={{
          id: 'd',
          revision: 'r',
          recipients: [chat],
          cc: [mail],
          bcc: [],
          subject: 'Subject',
          body: 'Body',
        }}
      />,
    );
    expect(screen.getByRole('textbox', { name: 'Betreff' })).toHaveValue('Subject');
    fireEvent.click(screen.getByRole('button', { name: 'Senden' }));
    expect(send).toHaveBeenCalledWith({
      draftId: 'd',
      revision: 'r',
      channelIds: ['chat', 'email'],
    });
    const cc = screen.getByRole('button', { name: 'Cc' });
    fireEvent.click(cc);
    expect(screen.queryByRole('combobox', { name: 'Cc' })).not.toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'An' })).toBeVisible();
    expect(screen.getByRole('textbox', { name: 'Betreff' })).toHaveValue('Subject');
    fireEvent.click(screen.getByRole('button', { name: 'Senden' }));
    expect(send).toHaveBeenLastCalledWith({ draftId: 'd', revision: 'r', channelIds: ['chat'] });
    fireEvent.click(cc);
    expect(screen.getByRole('combobox', { name: 'Cc' })).toBeVisible();
  });

  it('rejects duplicate people across different recipient IDs', () => {
    const duplicate = { ...mail, id: 'different-id' };
    expect(() =>
      render(
        <Fixture
          send={vi.fn()}
          initial={{
            id: 'd',
            revision: 'r',
            recipients: [mail],
            bcc: [duplicate],
            subject: '',
            body: '',
          }}
        />,
      ),
    ).toThrow(/unique, nonempty person IDs/);
  });

  it('counts Bcc-only recipients for delivery and keeps the subject without recipients', () => {
    const send = vi.fn();
    render(
      <Fixture
        send={send}
        initial={{
          id: 'd',
          revision: 'r',
          recipients: [],
          bcc: [mail],
          subject: 'Kept subject',
          body: '',
        }}
      />,
    );
    expect(screen.getByRole('textbox', { name: 'Betreff' })).toHaveValue('Kept subject');
    fireEvent.click(screen.getByRole('button', { name: 'Senden' }));
    expect(send).toHaveBeenCalledWith({ draftId: 'd', revision: 'r', channelIds: ['email'] });
    fireEvent.click(screen.getByRole('button', { name: 'Bcc' }));
    expect(screen.getByRole('textbox', { name: 'Betreff' })).toHaveValue('Kept subject');
    expect(screen.getByRole('button', { name: 'Senden' })).toBeDisabled();
  });

  it('sends each search query only to its own lookup', () => {
    const toChange = vi.fn();
    const ccChange = vi.fn();
    const bccChange = vi.fn();
    render(
      <MultiChannelComposer
        labels={labels}
        adapter={{
          draft: { id: 'd', revision: 'r', recipients: [], subject: '', body: '' },
          changeDraft: vi.fn(),
          query: '',
          changeQuery: toChange,
          suggestions: [],
          addressing: {
            cc: { ...emptyLookup, changeQuery: ccChange },
            bcc: { ...emptyLookup, changeQuery: bccChange },
          },
        }}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Cc' }));
    fireEvent.click(screen.getByRole('button', { name: 'Bcc' }));
    fireEvent.change(screen.getByRole('combobox', { name: 'Cc' }), {
      target: { value: 'copy' },
    });
    expect(ccChange).toHaveBeenCalledWith('copy');
    expect(toChange).not.toHaveBeenCalled();
    expect(bccChange).not.toHaveBeenCalled();
  });

  it('retains the original recipient search without addressing', () => {
    render(
      <MultiChannelComposer
        labels={labels}
        adapter={{
          draft: { id: 'd', revision: 'r', recipients: [], subject: '', body: '' },
          query: '',
          changeQuery: vi.fn(),
          changeDraft: vi.fn(),
          suggestions: [],
        }}
      />,
    );
    expect(screen.getByRole('combobox', { name: 'Empfänger' })).toBeVisible();
    expect(screen.getByRole('textbox', { name: 'Betreff' })).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Cc' })).not.toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Nachricht' })).toBeVisible();
  });

  it('renders composed content instead of the default text area', () => {
    const changeDraft = vi.fn();
    render(
      <MultiChannelComposer
        labels={labels}
        adapter={{
          draft: { id: 'd', revision: 'r', recipients: [], subject: '', body: 'initial' },
          query: '',
          changeQuery: vi.fn(),
          changeDraft,
          suggestions: [],
        }}
      >
        <input aria-label="Custom editor" defaultValue="composed" />
      </MultiChannelComposer>,
    );
    expect(screen.getByRole('textbox', { name: 'Custom editor' })).toHaveValue('composed');
    expect(screen.queryByRole('textbox', { name: 'Nachricht' })).not.toBeInTheDocument();
    expect(changeDraft).not.toHaveBeenCalled();
  });
});
