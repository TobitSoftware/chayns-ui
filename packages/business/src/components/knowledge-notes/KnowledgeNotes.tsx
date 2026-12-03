import { forwardRef } from 'react';
import type { ReactNode } from 'react';

import {
  ApprovalCard,
  Button,
  Card,
  List,
  NoteCard,
  SectionState,
  Tag,
  TextArea,
  TextField,
} from '@chayns-ui/core';
import type { CardProps } from '@chayns-ui/core';

export interface LinkedNote {
  id: string;
  revision: string;
  title: string;
  markdown: string;
  preview?: ReactNode;
  context?: readonly { id: string; href: string; label: string }[];
  attachments?: readonly { id: string; href: string; label: string }[];
}
export interface KnowledgeDocument {
  id: string;
  revision: string;
  origin: string;
  markdown: string;
  status: string;
  accepted: boolean;
}
export interface KnowledgeNotesAdapter {
  note: LinkedNote;
  query: string;
  results: readonly { id: string; href: string; label: string; source?: string }[];
  conflict?: string;
  saveStatus?: string;
  saving?: boolean;
  document?: KnowledgeDocument;
  canDictate?: boolean;
  changeMarkdown?: (id: string, value: string) => void;
  save?: (id: string, revision: string, value: string) => void;
  dictate?: (id: string) => void;
  attach?: (id: string) => void;
  search?: (query: string) => void;
  summarize?: (id: string) => void;
  changeDocument?: (id: string, markdown: string) => void;
  acceptDocument?: (id: string, revision: string, markdown: string) => void;
  shareDocument?: (id: string, revision: string) => void;
}
export interface KnowledgeNotesProps extends Omit<CardProps, 'children'> {
  adapter: KnowledgeNotesAdapter;
  labels: {
    body: string;
    save: string;
    dictate: string;
    attach: string;
    knowledge: string;
    search: string;
    empty: string;
    summarize: string;
    document: string;
    documentText: string;
    accept: string;
    share: string;
  };
}

const KnowledgeNotes = forwardRef<HTMLDivElement, KnowledgeNotesProps>(function KnowledgeNotes(
  { adapter, labels, ...cardProps },
  ref,
) {
  const { note, document: generated } = adapter;
  const results = adapter.results;
  return (
    <Card {...cardProps} ref={ref} disableHover>
      <NoteCard
        heading={note.title}
        contextLinks={note.context?.map(({ id, label, href }) => (
          <Tag key={id}>
            <a href={href}>{label}</a>
          </Tag>
        ))}
        actions={
          <>
            {adapter.canDictate && adapter.dictate ? (
              <Button
                variant="ghost"
                icon="fa-microphone"
                onClick={() => adapter.dictate?.(note.id)}
              >
                {labels.dictate}
              </Button>
            ) : null}
            {adapter.attach ? (
              <Button variant="ghost" icon="fa-paperclip" onClick={() => adapter.attach?.(note.id)}>
                {labels.attach}
              </Button>
            ) : null}
            {adapter.save ? (
              <Button
                variant="primary"
                loading={adapter.saving === true}
                onClick={() => adapter.save?.(note.id, note.revision, note.markdown)}
              >
                {labels.save}
              </Button>
            ) : null}
          </>
        }
      >
        {adapter.conflict ? <SectionState state="error" title={adapter.conflict} /> : null}
        {adapter.saveStatus ? <span role="status">{adapter.saveStatus}</span> : null}
        {adapter.changeMarkdown ? (
          <TextArea
            placeholder={labels.body}
            value={note.markdown}
            onChange={(event) => adapter.changeMarkdown?.(note.id, event.currentTarget.value)}
          />
        ) : (
          (note.preview ?? note.markdown)
        )}
        {note.attachments?.map(({ id, href, label }) => (
          <Tag key={id}>
            <a href={href}>{label}</a>
          </Tag>
        ))}
      </NoteCard>
      {adapter.summarize ? (
        <Button variant="outline" icon="fa-sparkles" onClick={() => adapter.summarize?.(note.id)}>
          {labels.summarize}
        </Button>
      ) : null}
      {generated ? (
        <ApprovalCard
          title={labels.document}
          origin={generated.origin}
          state={generated.accepted ? 'success' : 'proposed'}
          status={generated.status}
          action={
            generated.accepted ? (
              adapter.shareDocument ? (
                <Button
                  variant="outline"
                  onClick={() => adapter.shareDocument?.(generated.id, generated.revision)}
                >
                  {labels.share}
                </Button>
              ) : null
            ) : adapter.acceptDocument ? (
              <Button
                variant="primary"
                onClick={() =>
                  adapter.acceptDocument?.(generated.id, generated.revision, generated.markdown)
                }
              >
                {labels.accept}
              </Button>
            ) : null
          }
        >
          {generated.accepted || !adapter.changeDocument ? (
            generated.markdown
          ) : (
            <TextArea
              placeholder={labels.documentText}
              value={generated.markdown}
              onChange={(event) =>
                adapter.changeDocument?.(generated.id, event.currentTarget.value)
              }
            />
          )}
        </ApprovalCard>
      ) : null}
      {adapter.search ? (
        <Card role="region" aria-label={labels.knowledge} disableHover>
          <Card.Header role="presentation">
            <span role="heading" aria-level={3}>
              {labels.knowledge}
            </span>
          </Card.Header>
          <TextField
            placeholder={labels.search}
            type="search"
            value={adapter.query}
            onChange={(event) => adapter.search?.(event.currentTarget.value)}
          />
          {results.length ? (
            <List aria-label={labels.knowledge}>
              {results.map(({ id, href, label, source }) => (
                <List.Item key={id}>
                  <List.Item.Action href={href}>
                    <List.Item.Body>
                      <List.Item.Title>{label}</List.Item.Title>
                      {source ? <List.Item.Description>{source}</List.Item.Description> : null}
                    </List.Item.Body>
                  </List.Item.Action>
                </List.Item>
              ))}
            </List>
          ) : (
            <SectionState state="empty" title={labels.empty} />
          )}
        </Card>
      ) : null}
    </Card>
  );
});
KnowledgeNotes.displayName = 'KnowledgeNotes';

export default KnowledgeNotes;
