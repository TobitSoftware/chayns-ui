import { forwardRef } from 'react';

import Badge from '../badge/Badge.js';
import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import List from '../list/List.js';
import type { ButtonIcon as Icon } from '../button/Button.types.js';
import type { BadgeTone } from '../badge/Badge.types.js';
import type { PriorityRowProps, Priority } from './PriorityRow.types.js';

const markers: Record<Priority, { tone: BadgeTone; icon: Icon }> = {
  urgent: { tone: 'danger', icon: 'fa-circle-exclamation' },
  important: { tone: 'warning', icon: 'fa-triangle-exclamation' },
  info: { tone: 'neutral', icon: 'fa-circle-info' },
};

const PriorityRow = forwardRef<HTMLLIElement, PriorityRowProps>(function PriorityRow(
  {
    action,
    priority,
    priorityLabel,
    subject,
    origin,
    href,
    timeLabel,
    dateTime,
    manualLabel,
    className,
    ...itemProps
  },
  ref,
) {
  const marker = markers[priority];

  return (
    <List.Item
      {...itemProps}
      ref={ref}
      className={['chayns-priority-row', className].filter(Boolean).join(' ')}
      data-priority={priority}
    >
      <Badge tone={marker.tone} disableHover>
        <ButtonIcon icon={marker.icon} /> {priorityLabel}
      </Badge>
      <List.Item.Body className="chayns-priority-row__subject">
        <List.Item.Title>{href ? <a href={href}>{subject}</a> : subject}</List.Item.Title>
        <List.Item.Description>{origin}</List.Item.Description>
      </List.Item.Body>
      {manualLabel ? (
        <span className="chayns-priority-row__manual">
          <ButtonIcon icon="fa-flag" /> {manualLabel}
        </span>
      ) : null}
      <time dateTime={dateTime}>{timeLabel}</time>
      {action}
    </List.Item>
  );
});
PriorityRow.displayName = 'PriorityRow';
export default PriorityRow;
