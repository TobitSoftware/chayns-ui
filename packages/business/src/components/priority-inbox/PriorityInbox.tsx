import { forwardRef, useId } from 'react';
import {
  Accordion,
  Button,
  Card,
  ContextMenu,
  List,
  PRIORITIES,
  PriorityRow,
  SectionState,
} from '@chayns-ui/core';
import type { CardProps, Priority } from '@chayns-ui/core';

export interface PriorityMessage {
  id: string;
  priority: Priority;
  subject: string;
  origin: string;
  receivedAt: number;
  timeLabel: string;
  href?: string;
  manualPriority?: boolean;
  canChangePriority?: boolean;
}

export interface PriorityPage {
  loading?: boolean;
  error?: string;
  loadMore?: () => void;
}

export interface PriorityInboxAdapter {
  messages: readonly PriorityMessage[];
  pages: Partial<Record<Priority, PriorityPage>>;
  changePriority?: (id: string, priority: Priority) => void;
}

export interface PriorityInboxLabels extends Record<Priority, string> {
  empty: string;
  loadMore: string;
  priorities: string;
  manual: string;
}

export interface PriorityInboxProps extends Omit<CardProps, 'children'> {
  adapter: PriorityInboxAdapter;
  labels: PriorityInboxLabels;
}

const PriorityInbox = forwardRef<HTMLDivElement, PriorityInboxProps>(function PriorityInbox(
  { adapter, labels, ...cardProps },
  ref,
) {
  const groupId = useId();
  return (
    <Card {...cardProps} ref={ref}>
      {PRIORITIES.map((priority) => {
        const heading = labels[priority];
        const page = adapter.pages[priority];
        const messages = adapter.messages
          .filter((item) => item.priority === priority)
          .sort((a, b) => b.receivedAt - a.receivedAt);
        const load = page?.loadMore ? (
          <Button variant="ghost" loading={page.loading === true} onClick={page.loadMore}>
            {labels.loadMore}
          </Button>
        ) : null;
        const content = (
          <>
            {messages.length ? (
              <List aria-label={heading}>
                {messages.map((message) => (
                  <PriorityRow
                    key={message.id}
                    priority={priority}
                    priorityLabel={heading}
                    subject={message.subject}
                    origin={message.origin}
                    timeLabel={message.timeLabel}
                    dateTime={new Date(message.receivedAt).toISOString()}
                    {...(message.href ? { href: message.href } : {})}
                    {...(message.manualPriority ? { manualLabel: labels.manual } : {})}
                    action={
                      message.canChangePriority && adapter.changePriority ? (
                        <ContextMenu
                          aria-label={labels.priorities}
                          items={PRIORITIES.filter((level) => level !== priority).map((level) => ({
                            id: level,
                            icon: 'fa-flag',
                            text: labels[level],
                            onClick: () => adapter.changePriority?.(message.id, level),
                          }))}
                        />
                      ) : null
                    }
                  />
                ))}
              </List>
            ) : !page?.error ? (
              <SectionState
                state={page?.loading ? 'loading' : 'empty'}
                title={page?.loading ? labels.loadMore : labels.empty}
              />
            ) : null}
            {page?.error ? <SectionState state="error" title={page.error} action={load} /> : load}
          </>
        );
        if (priority === 'info')
          return (
            <Accordion key={priority} id={`${groupId}-info`} title={heading}>
              {content}
            </Accordion>
          );
        return (
          <Card key={priority} role="region" aria-label={heading} disableHover>
            <Card.Header role="presentation">
              <span role="heading" aria-level={3}>
                {heading}
              </span>
            </Card.Header>
            {content}
          </Card>
        );
      })}
    </Card>
  );
});
PriorityInbox.displayName = 'PriorityInbox';

export default PriorityInbox;
