/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- The confirmed root Tab stop reveals otherwise hidden message actions. */
import { forwardRef, useRef, useState } from 'react';

import Avatar from '../avatar/Avatar.js';
import IconButton from '../icon-button/IconButton.js';
import Tooltip from '../tooltip/Tooltip.js';
import type { MessageBubbleProps } from './MessageBubble.types.js';
import { useTimeOpacity } from './useTimeOpacity.js';

const MessageBubble = forwardRef<HTMLDivElement, MessageBubbleProps>(function MessageBubble(
  {
    id,
    type,
    content,
    userName,
    userImage,
    time,
    locale,
    hoverActions = [],
    onHover,
    onPointerEnter,
    onPointerLeave,
    className,
    ...nativeProps
  },
  ref,
) {
  const bubble = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const opacity = useTimeOpacity(bubble, time !== undefined);
  const hasActions = hoverActions.length > 0;

  if (!locale.trim() || Intl.DateTimeFormat.supportedLocalesOf([locale]).length !== 1) {
    throw new Error('MessageBubble: a supported locale is required.');
  }
  if (time !== undefined && (!(time instanceof Date) || !Number.isFinite(time.getTime()))) {
    throw new Error('MessageBubble: time must be a valid Date.');
  }
  if (hasActions && !nativeProps['aria-label']?.trim() && !nativeProps['aria-labelledby']?.trim()) {
    throw new Error('MessageBubble: hover actions require an aria-label or aria-labelledby.');
  }
  if (userImage !== undefined && !userName?.trim()) {
    throw new Error('MessageBubble: userImage requires a nonempty userName.');
  }
  if (type === 'system' && (userName !== undefined || userImage !== undefined)) {
    throw new Error('MessageBubble: system messages do not have an avatar.');
  }
  const ids = new Set<string>();
  for (const action of hoverActions) {
    if (!action.id.trim() || ids.has(action.id) || !action.title.trim()) {
      throw new Error('MessageBubble: actions require unique nonempty ids and nonempty titles.');
    }
    ids.add(action.id);
  }
  const timeLabel = time
    ? new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(time)
    : undefined;

  return (
    <div
      {...nativeProps}
      id={id}
      ref={ref}
      className={[
        'chayns-message-bubble',
        `chayns-message-bubble--${type}`,
        hasActions && 'chayns-message-bubble--with-actions',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      tabIndex={hasActions ? 0 : undefined}
      data-hovered={hovered || undefined}
      onPointerEnter={(event) => {
        setHovered(true);
        onPointerEnter?.(event);
        if (!event.defaultPrevented) onHover?.(true);
      }}
      onPointerLeave={(event) => {
        setHovered(false);
        onPointerLeave?.(event);
        if (!event.defaultPrevented) onHover?.(false);
      }}
    >
      <div className="chayns-message-bubble__row">
        {userName?.trim() ? (
          <Avatar
            name={userName}
            size="small"
            {...(userImage !== undefined ? { src: userImage } : {})}
          />
        ) : null}
        <div className="chayns-message-bubble__surface" ref={bubble}>
          <div className="chayns-message-bubble__content">{content}</div>
          {time && type !== 'ai' ? (
            <span className="chayns-message-bubble__time-sizer" aria-hidden="true">
              {timeLabel}
            </span>
          ) : null}
          {time ? (
            <time
              className="chayns-message-bubble__time"
              dateTime={time.toISOString()}
              style={{ opacity }}
            >
              {timeLabel}
            </time>
          ) : null}
          {hasActions ? (
            <div className="chayns-message-bubble__actions">
              {hoverActions.map((action) => (
                <Tooltip key={action.id} content={action.title}>
                  <IconButton
                    variant="ghost"
                    icon={action.icon}
                    aria-label={action.title}
                    onClick={action.onClick}
                  />
                </Tooltip>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
});
MessageBubble.displayName = 'MessageBubble';
export default MessageBubble;
