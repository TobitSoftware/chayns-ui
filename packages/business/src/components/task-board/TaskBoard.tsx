import { forwardRef } from 'react';
import { ApprovalCard, Button, Card, List, SectionState, TaskRow, Timeline } from '@chayns-ui/core';
import type { ApprovalState, CardProps, TaskRowProps, TimelineItem } from '@chayns-ui/core';

export interface BoardTask extends Pick<
  TaskRowProps,
  | 'title'
  | 'completionLabel'
  | 'priority'
  | 'priorityLabel'
  | 'completed'
  | 'assignee'
  | 'source'
  | 'deadline'
> {
  id: string;
  canComplete?: boolean;
  canReopen?: boolean;
}
export interface TaskProposal {
  id: string;
  title: string;
  origin: string;
  status: string;
  details: string;
  state: ApprovalState;
  canDecide?: boolean;
}
export interface TaskFollowUp extends TimelineItem {
  action?: { label: string };
}
export interface TaskBoardAdapter {
  tasks: readonly BoardTask[];
  proposals?: readonly TaskProposal[];
  followUps?: readonly TaskFollowUp[];
  changeCompletion?: (id: string, value: boolean) => void;
  decideProposal?: (id: string, accepted: boolean) => void;
  followUp?: (id: string) => void;
  failure?: string;
}
export interface TaskBoardProps extends Omit<CardProps, 'children'> {
  adapter: TaskBoardAdapter;
  labels: {
    title: string;
    empty: string;
    proposals: string;
    followUps: string;
    accept: string;
    reject: string;
  };
}

const TaskBoard = forwardRef<HTMLDivElement, TaskBoardProps>(function TaskBoard(
  { adapter, labels, ...cardProps },
  ref,
) {
  return (
    <Card {...cardProps} ref={ref}>
      <Card.Header role="presentation">
        <span role="heading" aria-level={3}>
          {labels.title}
        </span>
      </Card.Header>
      {adapter.failure ? <SectionState state="error" title={adapter.failure} /> : null}
      {adapter.tasks.length ? (
        <List aria-label={labels.title}>
          {adapter.tasks.map(({ id, canComplete, canReopen, ...task }) => {
            const canChange = task.completed ? canReopen : canComplete;
            return (
              <TaskRow
                key={id}
                {...task}
                {...(canChange && adapter.changeCompletion
                  ? {
                      onCompletionChange: (value: boolean) => adapter.changeCompletion?.(id, value),
                    }
                  : {})}
              />
            );
          })}
        </List>
      ) : (
        <SectionState state="empty" title={labels.empty} />
      )}
      {adapter.proposals?.length ? (
        <Card role="region" aria-label={labels.proposals} disableHover>
          <Card.Header role="presentation">
            <span role="heading" aria-level={3}>
              {labels.proposals}
            </span>
          </Card.Header>
          {adapter.proposals.map(({ id, state, title, origin, status, details, canDecide }) => (
            <ApprovalCard
              key={id}
              state={state}
              title={title}
              origin={origin}
              status={status}
              action={
                state === 'proposed' && canDecide && adapter.decideProposal ? (
                  <>
                    <Button variant="primary" onClick={() => adapter.decideProposal?.(id, true)}>
                      {labels.accept}
                    </Button>
                    <Button variant="ghost" onClick={() => adapter.decideProposal?.(id, false)}>
                      {labels.reject}
                    </Button>
                  </>
                ) : null
              }
            >
              {details}
            </ApprovalCard>
          ))}
        </Card>
      ) : null}
      {adapter.followUps?.length ? (
        <Card role="region" aria-label={labels.followUps} disableHover>
          <Card.Header role="presentation">
            <span role="heading" aria-level={3}>
              {labels.followUps}
            </span>
          </Card.Header>
          <Timeline
            items={adapter.followUps.map(({ action, content, ...entry }) => ({
              ...entry,
              content: (
                <>
                  {content}
                  {action && adapter.followUp ? (
                    <Button variant="ghost" onClick={() => adapter.followUp?.(entry.id)}>
                      {action.label}
                    </Button>
                  ) : null}
                </>
              ),
            }))}
          />
        </Card>
      ) : null}
    </Card>
  );
});
TaskBoard.displayName = 'TaskBoard';

export default TaskBoard;
