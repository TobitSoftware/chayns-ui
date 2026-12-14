import { forwardRef, useId, useLayoutEffect, useMemo, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';

import Icon from '../icon/Icon.js';
import {
  isSameDay,
  layoutAllDayEvents,
  layoutTimedEvents,
  minutesOfDay,
  SHORT_EVENT_MINUTES,
} from './calendar-time-grid-layout.js';
import type { CalendarGridEvent, CalendarTimeGridProps } from './CalendarTimeGrid.types.js';

type GridStyle = CSSProperties & Record<`--chayns-calendar-time-grid-${string}`, string | number>;

const HOURS = Array.from({ length: 23 }, (_, index) => index + 1);
const hourOffset = (minutes: number) =>
  `calc(var(--chayns-calendar-time-grid-hour) * ${minutes / 60})`;

const eventState = ({ color, status, response }: CalendarGridEvent) => ({
  style: color ? { '--chayns-calendar-time-grid-event-color': color } : {},
  data: {
    'data-tentative': status === 'tentative' || response === 'tentative' ? '' : undefined,
    'data-cancelled': status === 'cancelled' ? '' : undefined,
    'data-declined': response === 'declined' ? '' : undefined,
    'data-needs-action': response === 'needsAction' ? '' : undefined,
  },
});

function EventTitle({ event }: { event: CalendarGridEvent }) {
  return (
    <span className="chayns-calendar-time-grid__event-title">
      {event.isRecurring ? <Icon icon="fa-arrows-rotate" interactive={false} /> : null}
      <span>{event.title}</span>
    </span>
  );
}
EventTitle.displayName = 'CalendarTimeGridEventTitle';

const CalendarTimeGrid = forwardRef<HTMLDivElement, CalendarTimeGridProps>(
  function CalendarTimeGrid(
    {
      days,
      events,
      now,
      weekLabel,
      scrollToHour = 8,
      selectedEventId,
      labels,
      onSelectEvent,
      className,
      style,
      ...rootProps
    },
    ref,
  ) {
    const id = useId();
    const scrollerRef = useRef<HTMLDivElement>(null);
    const bodyRef = useRef<HTMLDivElement>(null);
    const headRef = useRef<HTMLDivElement>(null);
    const timed = useMemo(() => layoutTimedEvents(days, events), [days, events]);
    const allDay = useMemo(() => layoutAllDayEvents(days, events), [days, events]);
    const todayIndex = days.findIndex((day) => isSameDay(day, now));
    const nowOffset = hourOffset(minutesOfDay(now));

    useLayoutEffect(() => {
      const scroller = scrollerRef.current;
      // Day columns span exactly 24 hours; the body adds the Bodywork top gap.
      const column = bodyRef.current?.lastElementChild;
      if (!scroller || !(column instanceof HTMLElement)) return;
      scroller.scrollTop = (column.offsetHeight / 24) * Math.min(24, Math.max(0, scrollToHour));
    }, [scrollToHour]);

    // Focused events must not hide under the sticky header (WCAG 2.4.11).
    useLayoutEffect(() => {
      const scroller = scrollerRef.current;
      const head = headRef.current;
      if (!scroller || !head) return;
      const update = () => {
        scroller.style.scrollPaddingBlockStart = `${head.offsetHeight}px`;
      };
      update();
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(update);
      observer.observe(head);
      return () => observer.disconnect();
    }, []);

    const rootStyle: GridStyle = { ...style, '--chayns-calendar-time-grid-days': days.length };

    const renderButton = (
      event: CalendarGridEvent,
      layout: CSSProperties,
      content: ReactNode,
      short: boolean,
    ) => {
      const state = eventState(event);
      return (
        <button
          key={event.id}
          type="button"
          className="chayns-calendar-time-grid__event"
          {...state.data}
          data-short={short ? '' : undefined}
          aria-current={event.id === selectedEventId ? 'true' : undefined}
          aria-label={labels.eventAriaLabel(event)}
          style={{ ...state.style, ...layout }}
          onClick={() => onSelectEvent(event.id)}
        >
          {content}
        </button>
      );
    };

    return (
      <div
        role="group"
        {...rootProps}
        ref={ref}
        style={rootStyle}
        className={['chayns-calendar-time-grid', className].filter(Boolean).join(' ')}
      >
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The scroll region must be keyboard-scrollable even without events (CAL-006). */}
        <div className="chayns-calendar-time-grid__scroller" ref={scrollerRef} tabIndex={0}>
          <div className="chayns-calendar-time-grid__head" ref={headRef}>
            <div className="chayns-calendar-time-grid__week">{weekLabel}</div>
            {days.map((day, index) => {
              const header = labels.formatDayHeader(day);
              return (
                <div
                  key={day.getTime()}
                  id={`${id}-day-${index}`}
                  className="chayns-calendar-time-grid__day-header"
                  aria-current={index === todayIndex ? 'date' : undefined}
                >
                  <span className="chayns-calendar-time-grid__weekday">{header.weekday}</span>{' '}
                  <span className="chayns-calendar-time-grid__date">{header.date}</span>
                </div>
              );
            })}
            {allDay.lanes > 0 ? (
              <>
                <div className="chayns-calendar-time-grid__all-day-spacer" />
                <div
                  className="chayns-calendar-time-grid__all-day"
                  role="group"
                  aria-label={labels.allDay}
                >
                  {allDay.segments.map(({ event, startIndex, span, lane }) =>
                    renderButton(
                      event,
                      { gridColumn: `${startIndex + 1} / span ${span}`, gridRow: lane + 1 },
                      <EventTitle event={event} />,
                      true,
                    ),
                  )}
                </div>
              </>
            ) : null}
          </div>
          <div className="chayns-calendar-time-grid__body" ref={bodyRef}>
            <div className="chayns-calendar-time-grid__hours" aria-hidden="true">
              {HOURS.map((hour) => (
                <span key={hour} style={{ insetBlockStart: hourOffset(hour * 60) }}>
                  {labels.formatHour(hour)}
                </span>
              ))}
              {todayIndex !== -1 ? (
                <span
                  className="chayns-calendar-time-grid__now-pill"
                  style={{ insetBlockStart: nowOffset }}
                >
                  {labels.formatNow(now)}
                </span>
              ) : null}
            </div>
            {timed.map((segments, index) => (
              <div
                key={index}
                role="group"
                aria-labelledby={`${id}-day-${index}`}
                className="chayns-calendar-time-grid__day"
              >
                {segments.map(({ event, top, bottom, column, columns }) => {
                  const short = bottom - top <= SHORT_EVENT_MINUTES;
                  return renderButton(
                    event,
                    {
                      insetBlockStart: hourOffset(top),
                      blockSize: `calc(${hourOffset(bottom - top)} - 2px)`,
                      insetInlineStart: column === 0 ? '2px' : `${(column / columns) * 100}%`,
                      insetInlineEnd:
                        column === columns - 1
                          ? '2px'
                          : `${((columns - column - 1) / columns) * 100}%`,
                    },
                    <>
                      <EventTitle event={event} />
                      {short ? null : (
                        <span className="chayns-calendar-time-grid__event-details">
                          {labels.formatTimeRange(event.start, event.end)}
                          {event.location ? ` · ${event.location}` : null}
                        </span>
                      )}
                    </>,
                    short,
                  );
                })}
                {index === todayIndex ? (
                  <span
                    className="chayns-calendar-time-grid__now-line"
                    aria-hidden="true"
                    style={{ insetBlockStart: nowOffset }}
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  },
);
CalendarTimeGrid.displayName = 'CalendarTimeGrid';
export default CalendarTimeGrid;
