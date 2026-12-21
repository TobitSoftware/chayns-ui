import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { HoverActionDefinition } from '../hover-action/HoverAction.types.js';

export enum MessageBubbleTypes {
  Own = 'own',
  Other = 'other',
  System = 'system',
  Ai = 'ai',
}

export const MESSAGE_BUBBLE_TYPES = ['own', 'other', 'system', 'ai'] as const;
export type MessageBubbleType = (typeof MESSAGE_BUBBLE_TYPES)[number];

export enum MessageBubbleReactionEmojis {
  ThumbsUp = '👍',
  ThumbsDown = '👎',
  Laugh = '😂',
  SweatSmile = '😅',
  Heart = '❤️',
}

export const MESSAGE_BUBBLE_REACTION_EMOJIS = ['👍', '👎', '😂', '😅', '❤️'] as const;
export type MessageBubbleReactionEmoji = (typeof MESSAGE_BUBBLE_REACTION_EMOJIS)[number];

export interface MessageBubbleReaction {
  emoji: MessageBubbleReactionEmoji;
  count: number;
  countLabel: string;
  ariaLabel: string;
  selected: boolean;
}

export type MessageBubbleHoverAction = HoverActionDefinition;

export interface MessageBubbleBaseProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'content' | 'tabIndex'
> {
  /** Native ID of the message root, not a separate business identifier. */
  id: string;
  /** Consumer-owned content, including any dynamic content actions. */
  content: ReactNode;
  /** Hides the avatar while retaining the message identity props. Defaults to true. */
  showAvatar?: boolean;
  time?: Date;
  /** Explicit formatting locale; the time uses the browser time zone. */
  locale: string;
  /** With nonempty actions, aria-label or aria-labelledby must name the root. */
  hoverActions?: readonly MessageBubbleHoverAction[];
  /** Reports pointer entry and exit, independently of keyboard focus. */
  onHover?: (hovered: boolean) => void;
}

type MessageBubbleIdentity =
  | { type: MessageBubbleType; userImage?: never; userName?: never }
  | {
      type: Exclude<MessageBubbleType, 'system'>;
      userName: string;
      userImage?: string;
    };

type MessageBubbleReactionConfiguration =
  | {
      reactions?: undefined;
      onReactionChange?: (emoji: MessageBubbleReactionEmoji) => void;
      addReactionLabel?: string;
      reactionPickerLabel?: string;
      reactionEmojiLabels?: Readonly<Record<MessageBubbleReactionEmoji, string>>;
    }
  | {
      type: 'own';
      reactions: readonly MessageBubbleReaction[];
      onReactionChange?: never;
      addReactionLabel?: never;
      reactionPickerLabel?: never;
      reactionEmojiLabels?: never;
    }
  | {
      type: 'other' | 'ai';
      reactions: readonly MessageBubbleReaction[];
      onReactionChange: (emoji: MessageBubbleReactionEmoji) => void;
      addReactionLabel: string;
      reactionPickerLabel: string;
      reactionEmojiLabels: Readonly<Record<MessageBubbleReactionEmoji, string>>;
    };

export type MessageBubbleProps = MessageBubbleBaseProps &
  MessageBubbleIdentity &
  MessageBubbleReactionConfiguration;
