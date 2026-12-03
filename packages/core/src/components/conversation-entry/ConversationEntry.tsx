import { forwardRef } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import Avatar from '../avatar/Avatar.js';
import List from '../list/List.js';
import Tag from '../tag/Tag.js';

export interface ConversationEntryProps extends ComponentPropsWithRef<'li'> {
  author: string;
  authorImage?: string;
  origin?: string;
  dateTime: string;
  timeLabel: string;
  reactions?: ReactNode;
}

const ConversationEntry = forwardRef<HTMLLIElement, ConversationEntryProps>(
  function ConversationEntry(
    {
      author,
      authorImage,
      className,
      children,
      origin,
      dateTime,
      timeLabel,
      reactions,
      ...itemProps
    },
    ref,
  ) {
    return (
      <List.Item
        {...itemProps}
        ref={ref}
        className={['chayns-conversation-entry', className].filter(Boolean).join(' ')}
      >
        <div className="chayns-conversation-entry__header">
          <Avatar
            name={author}
            {...(authorImage ? { src: authorImage } : {})}
            size="small"
            aria-hidden="true"
          />
          <strong>{author}</strong>
          {origin ? <Tag>{origin}</Tag> : null}
          <time dateTime={dateTime}>{timeLabel}</time>
        </div>
        <div className="chayns-conversation-entry__body">{children}</div>
        {reactions ? <div className="chayns-conversation-entry__reactions">{reactions}</div> : null}
      </List.Item>
    );
  },
);
ConversationEntry.displayName = 'ConversationEntry';
export default ConversationEntry;
