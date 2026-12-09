import { forwardRef } from 'react';

import Icon from '../icon/Icon.js';
import IconButton from '../icon-button/IconButton.js';
import type { AgendaEvent, DayAgendaProps } from './DayAgenda.types.js';

function AgendaEventCard({
  title,
  sourceLabel,
  timeLabel,
  kind = 'event',
  sourceTone = 'work',
  href,
}: AgendaEvent) {
  const name = href ? <a href={href}>{title}</a> : title;
  return (
    <li className="chayns-day-agenda__event" data-kind={kind} data-tone={sourceTone}>
      <div>
        <div className="chayns-day-agenda__event-title">{name}</div>
        <div className="chayns-day-agenda__event-details">
          {timeLabel} · {sourceLabel}
        </div>
      </div>
      {kind === 'focus' ? <Icon icon="fa-lock" interactive={false} /> : null}
      {kind === 'suggestion' ? <Icon icon="fa-sparkles" interactive={false} /> : null}
    </li>
  );
}
AgendaEventCard.displayName = 'AgendaEventCard';

const DayAgenda = forwardRef<HTMLDivElement, DayAgendaProps>(function DayAgenda(
  { dayLabel, groups, allDay, sources, previous, next, className, ...rootProps },
  ref,
) {
  return (
    <div
      {...rootProps}
      ref={ref}
      className={['chayns-day-agenda', className].filter(Boolean).join(' ')}
    >
      <div className="chayns-day-agenda__header">
        <span role="heading" aria-level={3}>
          {dayLabel}
        </span>
        <div className="chayns-day-agenda__navigation">
          {previous ? (
            <IconButton
              variant="ghost"
              icon="fa-chevron-left"
              aria-label={previous.label}
              onClick={previous.navigate}
            />
          ) : null}
          {next ? (
            <IconButton
              variant="ghost"
              icon="fa-chevron-right"
              aria-label={next.label}
              onClick={next.navigate}
            />
          ) : null}
        </div>
      </div>
      {sources?.length ? (
        <div className="chayns-day-agenda__sources">
          {sources.map(({ label, tone }) => (
            <span key={label} data-tone={tone}>
              {label}
            </span>
          ))}
        </div>
      ) : null}
      <div className="chayns-day-agenda__groups">
        {allDay?.events.length ? (
          <div className="chayns-day-agenda__group">
            <span className="chayns-day-agenda__time">{allDay.label}</span>
            <ul>
              {allDay.events.map((event) => (
                <AgendaEventCard key={event.id} {...event} />
              ))}
            </ul>
          </div>
        ) : null}
        {groups.map(({ id, timeLabel, events }) => (
          <div className="chayns-day-agenda__group" key={id}>
            <span className="chayns-day-agenda__time">{timeLabel}</span>
            <ul>
              {events.map((event) => (
                <AgendaEventCard key={event.id} {...event} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
});
DayAgenda.displayName = 'DayAgenda';
export default DayAgenda;
