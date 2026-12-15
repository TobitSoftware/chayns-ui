import { forwardRef, useState } from 'react';

import {
  ApprovalCard,
  Avatar,
  Button,
  ComposerFrame,
  ComposerAddressFields,
  List,
  SearchBox,
  SectionState,
  Tag,
  TextArea,
  TextField,
} from '@chayns-ui/core';
import type { ComposerAddressRow, SearchBoxItem } from '@chayns-ui/core';
import type { MessageRecipient, MultiChannelComposerProps } from './MultiChannelComposer.types.js';
import ChannelIcon from './ChannelIcon.js';

function Recipient({ name, label, channelLabel, image }: MessageRecipient) {
  return (
    <>
      <Avatar name={name} {...(image ? { src: image } : {})} size="small" aria-hidden="true" />{' '}
      {label} · {channelLabel}
    </>
  );
}
Recipient.displayName = 'MultiChannelComposerRecipient';

function AddressFields({ adapter, labels }: Pick<MultiChannelComposerProps, 'adapter' | 'labels'>) {
  const { draft, addressing } = adapter;
  const addressLabels = labels.addressing;
  const [ccOpen, setCcOpen] = useState(false);
  const [bccOpen, setBccOpen] = useState(false);
  if (!addressing || !addressLabels)
    throw new Error('Composer: addressing requires address labels.');
  const lists = { to: draft.recipients, cc: draft.cc ?? [], bcc: draft.bcc ?? [] };
  const selected = new Set<string>();
  for (const { item } of [...lists.to, ...lists.cc, ...lists.bcc]) {
    if (!item.personId?.trim() || selected.has(item.personId)) {
      throw new Error('Composer: selected recipients require unique, nonempty person IDs.');
    }
    if (!item.channelIcon || !item.channelColor) {
      throw new Error('Composer: selected recipients require a channel icon and color.');
    }
    selected.add(item.personId);
  }
  const makeRow = (
    field: 'to' | 'cc' | 'bcc',
    label: string,
    inputPlaceholder: string,
  ): ComposerAddressRow<MessageRecipient> => {
    const lookup =
      field === 'to'
        ? {
            query: adapter.query,
            suggestions: adapter.suggestions,
            changeQuery: adapter.changeQuery,
          }
        : addressing[field];
    const key = field === 'to' ? 'recipients' : field;
    const suggestions = lookup.suggestions.filter(({ item }) => {
      if (!item.personId?.trim()) throw new Error('Composer: suggestions require a person ID.');
      return (
        !selected.has(item.personId) &&
        (!adapter.replyChannelId || item.channelId === adapter.replyChannelId)
      );
    });
    return {
      label,
      inputPlaceholder,
      search: {
        inputValue: lookup.query,
        onInputValueChange: lookup.changeQuery,
        suggestions,
        selectedItems: lists[field],
        getItemLabel: (item) => `${item.label} · ${item.channelLabel}`,
        getRemoveItemLabel: (item) => labels.remove(item.label),
        renderSuggestion: (item) => <Recipient {...item} />,
        renderSelectedItem: (item) => (
          <>
            <Avatar
              name={item.name}
              {...(item.image ? { src: item.image } : {})}
              size="small"
              aria-hidden="true"
            />
            <span>{item.label}</span>
            {item.channelIcon && item.channelColor ? (
              <ChannelIcon
                icon={item.channelIcon}
                color={item.channelColor}
                label={item.channelLabel}
              />
            ) : null}
          </>
        ),
        onSelect: (item: SearchBoxItem<MessageRecipient>) => {
          if (!item.item.channelIcon || !item.item.channelColor)
            throw new Error('Composer: selected recipients require a channel icon and color.');
          adapter.changeDraft({ ...draft, [key]: [...lists[field], item] });
        },
        onRemove: (item: SearchBoxItem<MessageRecipient>) =>
          adapter.changeDraft({ ...draft, [key]: lists[field].filter(({ id }) => id !== item.id) }),
      },
    };
  };
  const ccVisible = ccOpen || lists.cc.length > 0;
  const bccVisible = bccOpen || lists.bcc.length > 0;
  const toggle = (field: 'cc' | 'bcc', visible: boolean, setOpen: (open: boolean) => void) => {
    setOpen(!visible);
    if (visible && lists[field].length) adapter.changeDraft({ ...draft, [field]: [] });
  };
  const showSubject = [...lists.to, ...lists.cc, ...lists.bcc].some(({ item }) => item.email);
  return (
    <ComposerAddressFields
      to={makeRow('to', addressLabels.to, addressLabels.toPlaceholder)}
      cc={{
        ...makeRow('cc', addressLabels.cc, addressLabels.ccPlaceholder),
        visible: ccVisible,
        toggle: () => toggle('cc', ccVisible, setCcOpen),
      }}
      bcc={{
        ...makeRow('bcc', addressLabels.bcc, addressLabels.bccPlaceholder),
        visible: bccVisible,
        toggle: () => toggle('bcc', bccVisible, setBccOpen),
      }}
      {...(showSubject
        ? {
            subject: {
              label: labels.subject,
              placeholder: addressLabels.subjectPlaceholder,
              value: draft.subject,
              onChange: (value: string) => adapter.changeDraft({ ...draft, subject: value }),
            },
          }
        : {})}
    />
  );
}
AddressFields.displayName = 'MultiChannelComposerAddressFields';

const MultiChannelComposer = forwardRef<HTMLDivElement, MultiChannelComposerProps>(
  function MultiChannelComposer({ adapter, labels, children, ...frameProps }, ref) {
    const { draft, replyChannelId, deliveries, proposal } = adapter;
    const recipients = adapter.addressing
      ? [...draft.recipients, ...(draft.cc ?? []), ...(draft.bcc ?? [])]
      : draft.recipients;
    const showSubject = recipients.some(({ item }) => item.email);
    const channelIds = [...new Set(recipients.map(({ item }) => item.channelId))].filter(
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
        {...(adapter.addressing
          ? { fields: <AddressFields adapter={adapter} labels={labels} /> }
          : {})}
        {...(adapter.saveStatus !== undefined ? { status: adapter.saveStatus } : {})}
        beforeContent={
          <>
            {adapter.conflict ? <SectionState state="error" title={adapter.conflict} /> : null}
            {!adapter.addressing ? (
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
            ) : null}
            {!adapter.addressing && showSubject ? (
              <TextField
                placeholder={labels.subject}
                value={draft.subject}
                onChange={(event) =>
                  adapter.changeDraft({ ...draft, subject: event.currentTarget.value })
                }
              />
            ) : null}
          </>
        }
        edgeContent={children}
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
        {children == null ? (
          <TextArea
            placeholder={labels.body}
            value={draft.body}
            onChange={(event) => adapter.changeDraft({ ...draft, body: event.currentTarget.value })}
          />
        ) : null}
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
