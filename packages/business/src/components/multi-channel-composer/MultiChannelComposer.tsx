import { forwardRef } from 'react';

import {
  ApprovalCard,
  Avatar,
  Button,
  ComposerFrame,
  List,
  SearchBox,
  SectionState,
  Tag,
  TextArea,
  TextField,
} from '@chayns-ui/core';
import type { MessageRecipient, MultiChannelComposerProps } from './MultiChannelComposer.types.js';

function Recipient({ name, label, channelLabel, image }: MessageRecipient) {
  return (
    <>
      <Avatar name={name} {...(image ? { src: image } : {})} size="small" aria-hidden="true" />{' '}
      {label} · {channelLabel}
    </>
  );
}
Recipient.displayName = 'MultiChannelComposerRecipient';

const MultiChannelComposer = forwardRef<HTMLDivElement, MultiChannelComposerProps>(
  function MultiChannelComposer({ adapter, labels, ...frameProps }, ref) {
    const { draft, replyChannelId, deliveries, proposal } = adapter;
    const showSubject = draft.recipients.some(({ item }) => item.email);
    const channelIds = [...new Set(draft.recipients.map(({ item }) => item.channelId))].filter(
      (id) => !replyChannelId || replyChannelId === id,
    );
    const failed = deliveries?.filter(({ state }) => state === 'failed').map(({ id }) => id) ?? [];
    const inDelivery = !!deliveries?.length;
    const execute = inDelivery ? adapter.retry : adapter.send;
    const enabled =
      !!execute &&
      ((inDelivery && failed.length > 0) ||
        (!inDelivery && adapter.canSend && channelIds.length > 0));
    const deliver = () =>
      execute?.({
        draftId: draft.id,
        revision: draft.revision,
        channelIds: inDelivery ? failed : channelIds,
      });

    return (
      <ComposerFrame
        {...frameProps}
        ref={ref}
        heading={labels.heading}
        {...(adapter.saveStatus !== undefined ? { status: adapter.saveStatus } : {})}
        footerLeading={
          adapter.requestProposal ? (
            <Button variant="ghost" icon="fa-sparkles" onClick={adapter.requestProposal}>
              {labels.requestProposal}
            </Button>
          ) : null
        }
        actions={
          <>
            {adapter.discard ? (
              <Button variant="ghost" disabled={adapter.sending} onClick={adapter.discard}>
                {labels.discard}
              </Button>
            ) : null}
            {execute ? (
              <Button
                variant="primary"
                icon="fa-paper-plane"
                loading={adapter.sending === true}
                disabled={!enabled}
                onClick={deliver}
              >
                {inDelivery ? labels.retry : labels.send}
              </Button>
            ) : null}
          </>
        }
      >
        {adapter.conflict ? <SectionState state="error" title={adapter.conflict} /> : null}
        <SearchBox
          aria-label={labels.recipients}
          placeholder={labels.recipients}
          inputValue={adapter.query}
          onInputValueChange={adapter.changeQuery}
          getItemLabel={(item) => `${item.label} · ${item.channelLabel}`}
          getRemoveItemLabel={(item) => labels.remove(item.label)}
          selectedItems={draft.recipients}
          suggestions={adapter.suggestions.filter(
            ({ item }) => !replyChannelId || item.channelId === replyChannelId,
          )}
          renderSelectedItem={(item) => <Recipient {...item} />}
          renderSuggestion={(item) => <Recipient {...item} />}
          onSelect={(item) =>
            adapter.changeDraft({ ...draft, recipients: [...draft.recipients, item] })
          }
          onRemove={(item) =>
            adapter.changeDraft({
              ...draft,
              recipients: draft.recipients.filter(({ id }) => id !== item.id),
            })
          }
        />
        {showSubject ? (
          <TextField
            placeholder={labels.subject}
            value={draft.subject}
            onChange={(event) =>
              adapter.changeDraft({ ...draft, subject: event.currentTarget.value })
            }
          />
        ) : null}
        <TextArea
          placeholder={labels.body}
          value={draft.body}
          onChange={(event) => adapter.changeDraft({ ...draft, body: event.currentTarget.value })}
        />
        {proposal ? (
          <ApprovalCard
            title={labels.requestProposal}
            origin={proposal.origin}
            status={proposal.status}
            state="proposed"
            action={
              adapter.decideProposal ? (
                <>
                  <Button
                    variant="outline"
                    icon="fa-check"
                    onClick={() => adapter.decideProposal?.(proposal.id, true)}
                  >
                    {labels.acceptProposal}
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => adapter.decideProposal?.(proposal.id, false)}
                  >
                    {labels.rejectProposal}
                  </Button>
                </>
              ) : null
            }
          >
            {proposal.body}
          </ApprovalCard>
        ) : null}
        {adapter.attachments?.map((item) => (
          <Tag key={item.id}>
            {item.name} · {item.description} {item.action}
          </Tag>
        ))}
        {adapter.addAttachment ? (
          <Button variant="ghost" icon="fa-paperclip" onClick={adapter.addAttachment}>
            {labels.addAttachment}
          </Button>
        ) : null}
        {inDelivery ? (
          <List>
            {deliveries?.map(({ id, channelLabel, status }) => (
              <List.Item key={id}>
                <List.Item.Body>
                  <List.Item.Title>{channelLabel}</List.Item.Title>
                  <List.Item.Description>{status}</List.Item.Description>
                </List.Item.Body>
              </List.Item>
            ))}
          </List>
        ) : null}
      </ComposerFrame>
    );
  },
);
MultiChannelComposer.displayName = 'MultiChannelComposer';
export default MultiChannelComposer;
