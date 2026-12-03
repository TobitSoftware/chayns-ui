import { forwardRef } from 'react';
import type { ReactNode } from 'react';

import {
  Banner,
  Button,
  Card,
  ConversationEntry,
  List,
  ReactionChip,
  SectionState,
} from '@chayns-ui/core';
import type { CardProps } from '@chayns-ui/core';

export interface ThreadReaction {
  id: string;
  label: string;
  countLabel: string;
  emoji: string;
  reacted: boolean;
  canReact?: boolean;
}

export interface ThreadEntry {
  id: string;
  author: string;
  authorImage?: string;
  /** Identifies an AI or other special source, when applicable. */
  origin?: string;
  occurredAt: number;
  timeLabel: string;
  content: ReactNode;
  revoked?: boolean;
  reactions?: readonly ThreadReaction[];
}

export interface ThreadReactionRequest {
  objectId: string;
  entryId: string;
  reactionId: string;
  reacted: boolean;
}

export interface TeamTalkThreadAdapter {
  objectId: string;
  entries: readonly ThreadEntry[];
  pendingMessage?: string;
  loadOlder?: () => void;
  revealNew?: () => void;
  changeReaction?: (request: ThreadReactionRequest) => void;
  loading?: boolean;
  error?: string;
}

export interface TeamTalkThreadProps extends Omit<CardProps, 'children'> {
  adapter: TeamTalkThreadAdapter;
  labels: { title: string; empty: string; older: string; reveal: string; revoked: string };
  composer?: ReactNode;
}

const TeamTalkThread = forwardRef<HTMLDivElement, TeamTalkThreadProps>(function TeamTalkThread(
  { adapter, composer, labels, ...cardProps },
  ref,
) {
  const entries = Array.from(adapter.entries).sort((a, b) => b.occurredAt - a.occurredAt);
  return (
    <Card {...cardProps} ref={ref}>
      <Card.Header role="presentation">
        <span role="heading" aria-level={3}>
          {labels.title}
        </span>
      </Card.Header>
      {composer}
      {adapter.pendingMessage ? (
        <Banner tone="neutral">
          {adapter.pendingMessage}
          {adapter.revealNew ? (
            <Button variant="ghost" onClick={adapter.revealNew}>
              {labels.reveal}
            </Button>
          ) : null}
        </Banner>
      ) : null}
      {entries.length ? (
        <List aria-label={labels.title}>
          {entries.map(
            ({
              id,
              author,
              origin,
              authorImage,
              occurredAt,
              timeLabel,
              content,
              revoked,
              reactions,
            }) => (
              <ConversationEntry
                key={id}
                author={author}
                dateTime={new Date(occurredAt).toISOString()}
                timeLabel={timeLabel}
                {...(origin ? { origin } : {})}
                {...(authorImage ? { authorImage } : {})}
                reactions={
                  revoked
                    ? null
                    : reactions?.map((reaction) => (
                        <ReactionChip
                          key={reaction.id}
                          pressed={reaction.reacted}
                          countLabel={reaction.countLabel}
                          emoji={reaction.emoji}
                          aria-label={reaction.label}
                          disabled={!reaction.canReact || !adapter.changeReaction}
                          onClick={() =>
                            adapter.changeReaction?.({
                              objectId: adapter.objectId,
                              entryId: id,
                              reactionId: reaction.id,
                              reacted: !reaction.reacted,
                            })
                          }
                        />
                      ))
                }
              >
                {revoked ? labels.revoked : content}
              </ConversationEntry>
            ),
          )}
        </List>
      ) : (
        <SectionState
          state={adapter.loading ? 'loading' : 'empty'}
          title={adapter.loading ? labels.older : labels.empty}
        />
      )}
      {adapter.error ? <SectionState state="error" title={adapter.error} /> : null}
      {adapter.loadOlder ? (
        <Button variant="ghost" loading={adapter.loading === true} onClick={adapter.loadOlder}>
          {labels.older}
        </Button>
      ) : null}
    </Card>
  );
});
TeamTalkThread.displayName = 'TeamTalkThread';
export default TeamTalkThread;
