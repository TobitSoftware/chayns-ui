import { forwardRef } from 'react';
import {
  Button,
  Card,
  ContactProfile,
  List,
  RelationshipTrend,
  SectionState,
  Tag,
} from '@chayns-ui/core';
import type {
  ContactChannel,
  ContactHistoryEvent,
  ContactProfileProps,
  RelationshipTrendProps,
} from '@chayns-ui/core';

export interface ContactField {
  id: string;
  label: string;
  value: string;
  provenance?: string;
  editLabel?: string;
}
export interface ContactDossierAdapter {
  identity: { id: string; name: string; context: string; image?: string; status?: string };
  channels?: readonly ContactChannel[];
  events: readonly ContactHistoryEvent[];
  trend?: RelationshipTrendProps;
  fields: readonly ContactField[];
  editField?: (contactId: string, fieldId: string) => void;
}
export interface ContactDossierProps extends Omit<
  ContactProfileProps,
  | 'name'
  | 'context'
  | 'image'
  | 'historyLabel'
  | 'channels'
  | 'events'
  | 'side'
  | 'summary'
  | 'emptyHistory'
> {
  adapter: ContactDossierAdapter;
  labels: { history: string; enrichment: string; empty: string };
}

const ContactDossier = forwardRef<HTMLDivElement, ContactDossierProps>(function ContactDossier(
  { adapter, labels, ...profileProps },
  ref,
) {
  const { identity, channels, events, trend, fields, editField } = adapter;
  const hasSide = trend !== undefined || fields.length > 0;
  return (
    <ContactProfile
      {...profileProps}
      ref={ref}
      name={identity.name}
      context={identity.context}
      {...(identity.image ? { image: identity.image } : {})}
      events={events}
      {...(channels ? { channels } : {})}
      historyLabel={labels.history}
      summary={identity.status ? <Tag>{identity.status}</Tag> : null}
      emptyHistory={<SectionState state="empty" title={labels.empty} />}
      side={
        hasSide ? (
          <>
            {trend ? <RelationshipTrend {...trend} /> : null}
            {fields.length ? (
              <Card disableHover role="region" aria-label={labels.enrichment}>
                <Card.Header role="presentation" icon="fa-sparkles">
                  <span role="heading" aria-level={3}>
                    {labels.enrichment}
                  </span>
                </Card.Header>
                <List aria-label={labels.enrichment}>
                  {fields.map(({ id, label, value, provenance, editLabel }) => (
                    <List.Item key={id}>
                      <List.Item.Body>
                        <List.Item.Title>{label}</List.Item.Title>
                        <List.Item.Description>{value}</List.Item.Description>
                      </List.Item.Body>
                      <List.Item.Trailing>
                        {provenance ? <Tag>{provenance}</Tag> : null}
                        {editLabel && editField ? (
                          <Button variant="ghost" onClick={() => editField(identity.id, id)}>
                            {editLabel}
                          </Button>
                        ) : null}
                      </List.Item.Trailing>
                    </List.Item>
                  ))}
                </List>
              </Card>
            ) : null}
          </>
        ) : null
      }
    />
  );
});
ContactDossier.displayName = 'ContactDossier';
export default ContactDossier;
