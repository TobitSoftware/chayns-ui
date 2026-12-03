import { forwardRef } from 'react';
import type { ComponentPropsWithRef } from 'react';

import Avatar from '../avatar/Avatar.js';
import type { AvatarProps } from '../avatar/Avatar.types.js';
import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import Checkbox from '../checkbox/Checkbox.js';
import List from '../list/List.js';
import type { Priority } from '../priority-row/PriorityRow.types.js';

export interface TaskRowProps extends Omit<ComponentPropsWithRef<'li'>, 'title' | 'children'> {
  title: string;
  priority: Priority;
  priorityLabel: string;
  completed: boolean;
  completionLabel: string;
  onCompletionChange?: (checked: boolean) => void;
  assignee?: Pick<AvatarProps, 'name' | 'src'>;
  source?: { href: string; label: string };
  deadline?: { dateTime: string; label: string; due?: boolean };
}

const TaskRow = forwardRef<HTMLLIElement, TaskRowProps>(function TaskRow(
  {
    assignee,
    title,
    source,
    deadline,
    className,
    priority,
    priorityLabel,
    completed,
    completionLabel,
    onCompletionChange,
    ...listProps
  },
  ref,
) {
  return (
    <List.Item
      {...listProps}
      className={['chayns-task-row', className].filter(Boolean).join(' ')}
      ref={ref}
      data-priority={priority}
      data-completed={completed || undefined}
    >
      <Checkbox
        checked={completed}
        disabled={!onCompletionChange}
        aria-label={completionLabel}
        onChange={(event) => onCompletionChange?.(event.currentTarget.checked)}
      >
        <span className="chayns-visually-hidden">{completionLabel}</span>
      </Checkbox>
      <List.Item.Status label={priorityLabel} />
      <List.Item.Body className="chayns-task-row__content">
        <List.Item.Title className="chayns-task-row__title">{title}</List.Item.Title>
        {source ? (
          <List.Item.Description>
            <a href={source.href}>
              <ButtonIcon icon="fa-link" /> {source.label}
            </a>
          </List.Item.Description>
        ) : null}
      </List.Item.Body>
      {deadline ? (
        <time
          className="chayns-task-row__deadline"
          data-due={deadline.due}
          dateTime={deadline.dateTime}
        >
          {deadline.label}
        </time>
      ) : null}
      {assignee ? <Avatar {...assignee} className="chayns-task-row__avatar" size="small" /> : null}
    </List.Item>
  );
});
TaskRow.displayName = 'TaskRow';

export default TaskRow;
