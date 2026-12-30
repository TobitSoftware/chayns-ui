/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- The confirmed root Tab stop reveals otherwise hidden message actions. */
import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Avatar from '../avatar/Avatar.js';
import Button from '../button/Button.js';
import HoverAction from '../hover-action/HoverAction.js';
import Popup from '../popup/Popup.js';
import ReactionChip from '../reaction-chip/ReactionChip.js';
import type { MessageBubbleProps } from './MessageBubble.types.js';
import {
  MESSAGE_BUBBLE_REACTION_EMOJIS,
  type MessageBubbleReaction,
  type MessageBubbleReactionEmoji,
  type MessageBubbleType,
} from './MessageBubble.types.js';
import { useTimeOpacity } from './useTimeOpacity.js';

interface MessageReactionsProps {
  type: Exclude<MessageBubbleType, 'system'>;
  reactions: readonly MessageBubbleReaction[];
  onHeightChange: (height: number) => void;
  onReactionChange?: (emoji: MessageBubbleReactionEmoji) => void;
  addReactionLabel?: string;
  reactionPickerLabel?: string;
  reactionEmojiLabels?: Readonly<Record<MessageBubbleReactionEmoji, string>>;
}

function MessageReactions({
  type,
  reactions,
  onHeightChange,
  onReactionChange,
  addReactionLabel,
  reactionPickerLabel,
  reactionEmojiLabels,
}: MessageReactionsProps) {
  const [open, setOpen] = useState(false);
  const reactionRow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = reactionRow.current;
    if (!element || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => onHeightChange(element.offsetHeight));
    observer.observe(element);
    onHeightChange(element.offsetHeight);
    return () => observer.disconnect();
  }, [onHeightChange]);

  const seenEmojis = new Set<MessageBubbleReactionEmoji>();
  let selectedCount = 0;
  for (const reaction of reactions) {
    if (!reaction || typeof reaction !== 'object') {
      throw new Error('MessageBubble: every reaction must be an object.');
    }
    if (!MESSAGE_BUBBLE_REACTION_EMOJIS.includes(reaction.emoji)) {
      throw new Error(`MessageBubble: unsupported reaction emoji "${reaction.emoji}".`);
    }
    if (seenEmojis.has(reaction.emoji)) {
      throw new Error(`MessageBubble: duplicate reaction emoji "${reaction.emoji}".`);
    }
    if (
      typeof reaction.count !== 'number' ||
      !Number.isInteger(reaction.count) ||
      reaction.count < 1
    ) {
      throw new Error('MessageBubble: reaction counts must be positive integers.');
    }
    if (
      typeof reaction.countLabel !== 'string' ||
      !reaction.countLabel.trim() ||
      typeof reaction.ariaLabel !== 'string' ||
      !reaction.ariaLabel.trim()
    ) {
      throw new Error('MessageBubble: reactions require nonempty localized labels.');
    }
    if (typeof reaction.selected !== 'boolean') {
      throw new Error('MessageBubble: reaction selected state must be a boolean.');
    }
    seenEmojis.add(reaction.emoji);
    if (reaction.selected) selectedCount += 1;
  }
  if (selectedCount > 1) {
    throw new Error('MessageBubble: at most one reaction may be selected.');
  }

  if (type === 'own') {
    if (reactions.length === 0) return null;
    return (
      <div className="chayns-message-bubble__reaction-row" ref={reactionRow}>
        {reactions.map((reaction) => (
          <span
            aria-label={reaction.ariaLabel}
            className={[
              'chayns-reaction-chip',
              'chayns-message-bubble__reaction-static',
              reaction.selected && 'chayns-message-bubble__reaction-static--selected',
            ]
              .filter(Boolean)
              .join(' ')}
            key={reaction.emoji}
            role="img"
          >
            <span aria-hidden="true">{reaction.emoji}</span>
            <span aria-hidden="true">{reaction.countLabel}</span>
          </span>
        ))}
      </div>
    );
  }

  if (
    typeof onReactionChange !== 'function' ||
    typeof addReactionLabel !== 'string' ||
    !addReactionLabel.trim() ||
    typeof reactionPickerLabel !== 'string' ||
    !reactionPickerLabel.trim() ||
    !reactionEmojiLabels ||
    typeof reactionEmojiLabels !== 'object'
  ) {
    throw new Error(
      'MessageBubble: other and AI reactions require a callback and localized action and picker labels.',
    );
  }
  for (const emoji of MESSAGE_BUBBLE_REACTION_EMOJIS) {
    const label = reactionEmojiLabels[emoji];
    if (typeof label !== 'string' || !label.trim()) {
      throw new Error('MessageBubble: every picker emoji requires a nonempty localized label.');
    }
  }

  return (
    <div className="chayns-message-bubble__reaction-row" ref={reactionRow}>
      {reactions.map((reaction) => (
        <ReactionChip
          aria-label={reaction.ariaLabel}
          countLabel={reaction.countLabel}
          emoji={reaction.emoji}
          key={reaction.emoji}
          onClick={() => onReactionChange(reaction.emoji)}
          pressed={reaction.selected}
        />
      ))}
      <Popup interactiveContent open={open} onOpenChange={setOpen}>
        <Popup.Trigger asChild>
          <Button
            aria-label={addReactionLabel}
            className="chayns-message-bubble__reaction-add"
            icon="fa-face-smile"
            variant="ghost"
          >
            <span aria-hidden="true" className="chayns-message-bubble__reaction-add-plus">
              +
            </span>
          </Button>
        </Popup.Trigger>
        <Popup.Content
          aria-label={reactionPickerLabel}
          className="chayns-message-bubble__reaction-picker"
        >
          <div className="chayns-message-bubble__reaction-options">
            {MESSAGE_BUBBLE_REACTION_EMOJIS.map((emoji) => (
              <Button
                aria-label={reactionEmojiLabels[emoji]}
                key={emoji}
                onClick={() => {
                  onReactionChange(emoji);
                  setOpen(false);
                }}
                variant="ghost"
              >
                {emoji}
              </Button>
            ))}
          </div>
        </Popup.Content>
      </Popup>
    </div>
  );
}
MessageReactions.displayName = 'MessageReactions';

// Reuse the formatter for adjacent messages in the same render task. Do not
// keep the browser's implicit time zone or a request's locale across tasks.
let currentFormat: { locale: string; formatter: Intl.DateTimeFormat } | undefined;
function formatTime(locale: string, timestamp: number) {
  if (!currentFormat)
    queueMicrotask(() => {
      currentFormat = undefined;
    });
  if (currentFormat?.locale !== locale) {
    currentFormat = {
      locale,
      formatter: new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }),
    };
  }
  return currentFormat.formatter.format(timestamp);
}

const MessageBubble = forwardRef<HTMLDivElement, MessageBubbleProps>(function MessageBubble(
  {
    id,
    type,
    content,
    userName,
    userImage,
    showAvatar = true,
    time,
    locale,
    hoverActions = [],
    reactions,
    onReactionChange,
    addReactionLabel,
    reactionPickerLabel,
    reactionEmojiLabels,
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
  const hasAvatar = showAvatar && Boolean(userName?.trim());
  const hasReactionRow = reactions !== undefined && (type !== 'own' || reactions.length > 0);
  const [reactionRowHeight, setReactionRowHeight] = useState<number>();
  const handleReactionRowHeightChange = useCallback((height: number) => {
    setReactionRowHeight((current) => (current === height ? current : height));
  }, []);

  const timestamp = time === undefined ? undefined : time instanceof Date ? time.getTime() : NaN;
  const timeLabel = useMemo(() => {
    if (!locale.trim() || Intl.DateTimeFormat.supportedLocalesOf([locale]).length !== 1) {
      throw new Error('MessageBubble: a supported locale is required.');
    }
    if (timestamp === undefined) return undefined;
    if (!Number.isFinite(timestamp)) throw new Error('MessageBubble: time must be a valid Date.');
    return formatTime(locale, timestamp);
  }, [locale, timestamp]);
  if (hasActions && !nativeProps['aria-label']?.trim() && !nativeProps['aria-labelledby']?.trim()) {
    throw new Error('MessageBubble: hover actions require an aria-label or aria-labelledby.');
  }
  if (userImage !== undefined && !userName?.trim()) {
    throw new Error('MessageBubble: userImage requires a nonempty userName.');
  }
  if (type === 'system' && (userName !== undefined || userImage !== undefined)) {
    throw new Error('MessageBubble: system messages do not have an avatar.');
  }
  if (reactions !== undefined && !Array.isArray(reactions)) {
    throw new Error('MessageBubble: reactions must be an array.');
  }
  if (type === 'system' && reactions !== undefined) {
    throw new Error('MessageBubble: system messages do not accept reactions.');
  }
  const ids = new Set<string>();
  for (const action of hoverActions) {
    if (!action.id.trim() || ids.has(action.id) || !action.title.trim()) {
      throw new Error('MessageBubble: actions require unique nonempty ids and nonempty titles.');
    }
    ids.add(action.id);
  }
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
        onPointerEnter?.(event);
        if (!event.defaultPrevented) onHover?.(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (!event.defaultPrevented) onHover?.(false);
      }}
    >
      <div className="chayns-message-bubble__row">
        {hasAvatar && userName ? (
          <Avatar
            name={userName}
            size="small"
            {...(userImage !== undefined ? { src: userImage } : {})}
          />
        ) : null}
        <div className="chayns-message-bubble__stack">
          <div
            className="chayns-message-bubble__surface"
            ref={bubble}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
          >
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
                  <HoverAction key={action.id} action={action} />
                ))}
              </div>
            ) : null}
            {reactions !== undefined && (type !== 'own' || reactions.length > 0) ? (
              <MessageReactions
                onHeightChange={handleReactionRowHeightChange}
                reactions={reactions}
                type={type}
                {...(onReactionChange !== undefined ? { onReactionChange } : {})}
                {...(addReactionLabel !== undefined ? { addReactionLabel } : {})}
                {...(reactionEmojiLabels !== undefined ? { reactionEmojiLabels } : {})}
                {...(reactionPickerLabel !== undefined ? { reactionPickerLabel } : {})}
              />
            ) : null}
          </div>
          {hasReactionRow ? (
            <div
              aria-hidden="true"
              className="chayns-message-bubble__reaction-spacer"
              style={{
                blockSize: reactionRowHeight === undefined ? undefined : reactionRowHeight / 2,
              }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
});
MessageBubble.displayName = 'MessageBubble';
export default MessageBubble;
