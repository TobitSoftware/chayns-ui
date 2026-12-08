import type { ComponentPropsWithRef, MouseEventHandler, ReactNode } from 'react';

import type { ButtonIcon } from '../button/Button.types.js';

export enum MessageBubbleTypes {
  Own = 'own',
  Other = 'other',
  System = 'system',
  Ai = 'ai',
}

export const MESSAGE_BUBBLE_TYPES = ['own', 'other', 'system', 'ai'] as const;
export type MessageBubbleType = (typeof MESSAGE_BUBBLE_TYPES)[number];

export interface MessageBubbleHoverAction {
  id: string;
  icon: ButtonIcon;
  onClick: MouseEventHandler<HTMLButtonElement>;
  /** Already localized visible hint and accessible name of the action. */
  title: string;
}

export interface MessageBubbleBaseProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'content' | 'tabIndex'
> {
  /** Native ID of the message root, not a separate business identifier. */
  id: string;
  /** Consumer-owned content, including any dynamic content actions. */
  content: ReactNode;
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

export type MessageBubbleProps = MessageBubbleBaseProps & MessageBubbleIdentity;
