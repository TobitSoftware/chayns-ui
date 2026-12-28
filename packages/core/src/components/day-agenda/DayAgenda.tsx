import { forwardRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';

import Icon from '../icon/Icon.js';
import IconButton from '../icon-button/IconButton.js';
import type { AgendaEvent, DayAgendaProps } from './DayAgenda.types.js';

type AgendaEventCardProps = AgendaEvent & { recurringLabel?: string | undefined };
type AgendaEventStyle = CSSProperties & Record<'--chayns-agenda-source', string>;

function AgendaEventCard({
  id,
  title,
  sourceLabel,
  timeLabel,
  kind = 'event',
  sourceTone = 'work',
  location,
  color,
  status,
  response,
  statusLabel,
  isRecurring,
  href,
  onSelect,
  recurringLabel,
}: AgendaEventCardProps) {
  let name: ReactNode = title;
  if (href) name = <a href={href}>{title}</a>;
  else if (onSelect)
    name = (
      <button type="button" onClick={() => onSelect(id)}>
        {title}
      </button>
    );
  const details = [timeLabel, location, sourceLabel, statusLabel].filter(Boolean).join(' · ');
  return (
    <li
      className="chayns-day-agenda__event"
      data-kind={kind}
      data-tone={sourceTone}
      data-selectable={!href && onSelect ? '' : undefined}
      data-tentative={status === 'tentative' || response === 'tentative' ? '' : undefined}
      data-cancelled={status === 'cancelled' ? '' : undefined}
      data-declined={response === 'declined' ? '' : undefined}
      data-needs-action={response === 'needsAction' ? '' : undefined}
      style={color ? ({ '--chayns-agenda-source': color } as AgendaEventStyle) : undefined}
    >
      <div>
        <div className="chayns-day-agenda__event-title">
          {isRecurring ? (
            <Icon icon="fa-arrows-rotate" interactive={false} aria-label={recurringLabel} />
          ) : null}
          {name}
        </div>
        <div className="chayns-day-agenda__event-details">{details}</div>
      </div>
      {kind === 'focus' ? <Icon icon="fa-lock" interactive={false} /> : null}
      {kind === 'suggestion' ? <Icon icon="fa-sparkles" interactive={false} /> : null}
    </li>
  );
}
AgendaEventCard.displayName = 'AgendaEventCard';

const DayAgenda = forwardRef<HTMLDivElement, DayAgendaProps>(function DayAgenda(
  {
    dayLabel,
    icon,
    groups,
    allDay,
    sources,
    previous,
    next,
    recurringLabel,
    className,
    ...rootProps
  },
  ref,
) {
  return (
    <div
      {...rootProps}
      ref={ref}
      className={['chayns-day-agenda', className].filter(Boolean).join(' ')}
    >
      <div className="chayns-day-agenda__header">
        <span className="chayns-day-agenda__heading" role="heading" aria-level={3}>
          {icon ? <Icon icon={icon} interactive={false} /> : null}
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
                <AgendaEventCard key={event.id} {...event} recurringLabel={recurringLabel} />
              ))}
            </ul>
          </div>
        ) : null}
        {groups.map(({ id, timeLabel, events }) => (
          <div className="chayns-day-agenda__group" key={id}>
            <span className="chayns-day-agenda__time">{timeLabel}</span>
            <ul>
              {events.map((event) => (
                <AgendaEventCard key={event.id} {...event} recurringLabel={recurringLabel} />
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
