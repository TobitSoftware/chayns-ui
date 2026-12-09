import { forwardRef } from 'react';

import Avatar from '../avatar/Avatar.js';
import Icon from '../icon/Icon.js';
import List from '../list/List.js';
import Tag from '../tag/Tag.js';
import type { ContactProfileProps } from './ContactProfile.types.js';

const ContactProfile = forwardRef<HTMLDivElement, ContactProfileProps>(function ContactProfile(
  {
    name,
    context,
    image,
    historyLabel,
    channels,
    events,
    summary,
    emptyHistory,
    side,
    className,
    ...rootProps
  },
  ref,
) {
  return (
    <div
      {...rootProps}
      ref={ref}
      className={['chayns-contact-profile', className].filter(Boolean).join(' ')}
      data-with-side={side ? '' : undefined}
    >
      <div className="chayns-contact-profile__card">
        <div className="chayns-contact-profile__header">
          <Avatar size="large" name={name} {...(image ? { src: image } : {})} aria-hidden="true" />
          <div className="chayns-contact-profile__identity">
            <div className="chayns-contact-profile__name" role="heading" aria-level={3}>
              {name}
            </div>
            <div className="chayns-contact-profile__context">{context}</div>
          </div>
          {summary}
        </div>
        {channels?.length ? (
          <div className="chayns-contact-profile__channels">
            {channels.map(({ id, icon, label, href }) => (
              <Tag key={id}>
                <a href={href}>
                  <Icon icon={icon} interactive={false} /> {label}
                </a>
              </Tag>
            ))}
          </div>
        ) : null}
        <div className="chayns-contact-profile__history">
          <div role="heading" aria-level={4} className="chayns-contact-profile__history-heading">
            {historyLabel}
          </div>
          {events.length ? (
            <List aria-label={historyLabel}>
              {events.map(({ id, icon, title, sourceLabel, dateTime, timeLabel, href }) => {
                const details = (
                  <>
                    <List.Item.Leading>
                      <Icon icon={icon} interactive={false} />
                    </List.Item.Leading>
                    <List.Item.Body>
                      <List.Item.Title>{title}</List.Item.Title>
                      <List.Item.Description>{sourceLabel}</List.Item.Description>
                    </List.Item.Body>
                    <List.Item.Trailing>
                      <time dateTime={dateTime}>{timeLabel}</time>
                    </List.Item.Trailing>
                  </>
                );
                return (
                  <List.Item key={id} className="chayns-contact-profile__event">
                    {href ? (
                      <List.Item.Action href={href}>{details}</List.Item.Action>
                    ) : (
                      <span className="chayns-contact-profile__event-static">{details}</span>
                    )}
                  </List.Item>
                );
              })}
            </List>
          ) : (
            emptyHistory
          )}
        </div>
      </div>
      {side ? <div className="chayns-contact-profile__side">{side}</div> : null}
    </div>
  );
});
ContactProfile.displayName = 'ContactProfile';

export default ContactProfile;
