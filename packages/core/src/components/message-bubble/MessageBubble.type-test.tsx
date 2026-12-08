import MessageBubble from './MessageBubble.js';
import { MessageBubbleTypes } from './MessageBubble.types.js';
import type { MessageBubbleType } from './MessageBubble.types.js';

export const kind: MessageBubbleType = MessageBubbleTypes.Ai;
export const literal: MessageBubbleType = 'own';
export const valid = (
  <MessageBubble id="message" type="other" locale="de-DE" content="Hallo" userName="Anna" />
);

export const missingName = (
  // @ts-expect-error An image requires a name for identity and fallback.
  <MessageBubble id="m" type="own" locale="de-DE" content="" userImage="/" />
);
export const systemAvatar = (
  // @ts-expect-error System messages have no avatar.
  <MessageBubble id="m" type="system" locale="de-DE" content="" userName="A" />
);
// @ts-expect-error The component owns its focus entry point.
export const tabIndex = <MessageBubble id="m" type="ai" locale="de-DE" content="" tabIndex={0} />;
export const children = (
  // @ts-expect-error The explicit content slot replaces children.
  <MessageBubble id="m" type="ai" locale="de-DE" content="">
    Hallo
  </MessageBubble>
);
