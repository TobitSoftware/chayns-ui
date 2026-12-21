import MessageBubble from './MessageBubble.js';
import { MessageBubbleReactionEmojis, MessageBubbleTypes } from './MessageBubble.types.js';
import type { MessageBubbleReactionEmoji, MessageBubbleType } from './MessageBubble.types.js';

export const kind: MessageBubbleType = MessageBubbleTypes.Ai;
export const literal: MessageBubbleType = 'own';
export const reactionEmoji: MessageBubbleReactionEmoji = MessageBubbleReactionEmojis.Heart;
const reactionEmojiLabels = {
  [MessageBubbleReactionEmojis.ThumbsUp]: 'Thumbs up',
  [MessageBubbleReactionEmojis.ThumbsDown]: 'Thumbs down',
  [MessageBubbleReactionEmojis.Laugh]: 'Laugh',
  [MessageBubbleReactionEmojis.SweatSmile]: 'Smile',
  [MessageBubbleReactionEmojis.Heart]: 'Heart',
};
export const popupAction = (
  <MessageBubble
    id="popup"
    type="other"
    locale="de-DE"
    content="Hallo"
    aria-label="Nachricht"
    hoverActions={[
      {
        id: 'more',
        icon: 'fa-ellipsis',
        title: 'Mehr',
        popup: ({ close }) => <button onClick={close}>Fertig</button>,
      },
    ]}
  />
);
export const missingActionBehavior = (
  <MessageBubble
    id="empty"
    type="other"
    locale="de-DE"
    content="Hallo"
    // @ts-expect-error An action requires onClick or popup.
    hoverActions={[{ id: 'empty', icon: 'fa-plus', title: 'Leer' }]}
  />
);
export const valid = (
  <MessageBubble id="message" type="other" locale="de-DE" content="Hallo" userName="Anna" />
);
export const hiddenAvatar = (
  <MessageBubble
    id="message-with-hidden-avatar"
    type="other"
    locale="de-DE"
    content="Hallo"
    userName="Anna"
    showAvatar={false}
  />
);
export const controlledReactions = (
  <MessageBubble
    id="message-with-reactions"
    type="other"
    locale="en"
    content="Hello"
    reactions={[
      {
        emoji: MessageBubbleReactionEmojis.ThumbsUp,
        count: 2,
        countLabel: '2',
        ariaLabel: 'Thumbs up, 2 reactions',
        selected: false,
      },
    ]}
    onReactionChange={() => undefined}
    addReactionLabel="Add reaction"
    reactionPickerLabel="Choose a reaction"
    reactionEmojiLabels={reactionEmojiLabels}
  />
);
export const staticOwnReactions = (
  <MessageBubble
    id="own-message-with-reactions"
    type="own"
    locale="en"
    content="Hello"
    reactions={[
      {
        emoji: MessageBubbleReactionEmojis.Heart,
        count: 2,
        countLabel: '2',
        ariaLabel: 'Heart, 2 reactions',
        selected: true,
      },
    ]}
  />
);
export const noSystemReactions = (
  // @ts-expect-error System messages do not support reactions.
  <MessageBubble
    id="system-message"
    type="system"
    locale="en"
    content="System message"
    reactions={[]}
  />
);
export const requiresReactionCallback = (
  // @ts-expect-error Other and AI reactions require callback and localized labels.
  <MessageBubble id="message" type="ai" locale="en" content="Hello" reactions={[]} />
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
