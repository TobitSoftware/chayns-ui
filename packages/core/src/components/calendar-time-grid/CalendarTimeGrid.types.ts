import type { ComponentPropsWithRef } from 'react';

/** Status of the event itself, as delivered by the calendar provider. */
export enum CalendarEventStatuses {
  Confirmed = 'confirmed',
  Tentative = 'tentative',
  Cancelled = 'cancelled',
}
export const CALENDAR_EVENT_STATUSES = ['confirmed', 'tentative', 'cancelled'] as const;
export type CalendarEventStatus = (typeof CALENDAR_EVENT_STATUSES)[number];

/** The current user's own response to the event. */
export enum CalendarEventResponses {
  None = 'none',
  Organizer = 'organizer',
  Accepted = 'accepted',
  Tentative = 'tentative',
  Declined = 'declined',
  NeedsAction = 'needsAction',
}
export const CALENDAR_EVENT_RESPONSES = [
  'none',
  'organizer',
  'accepted',
  'tentative',
  'declined',
  'needsAction',
] as const;
export type CalendarEventResponse = (typeof CALENDAR_EVENT_RESPONSES)[number];

export interface CalendarGridEvent {
  id: string;
  title: string;
  /** Local start. The caller converts provider times into the displayed time zone. */
  start: Date;
  /** Local end. For all-day events this is exclusive: the midnight after the last day. */
  end: Date;
  allDay?: boolean;
  location?: string;
  isRecurring?: boolean;
  /** CSS colour of the event's calendar. Only used as an accent; falls back to `--muted`. */
  color?: string;
  status?: CalendarEventStatus;
  response?: CalendarEventResponse;
}

export interface CalendarDayHeader {
  weekday: string;
  date: string;
}

export interface CalendarTimeGridLabels {
  /** Label of the all-day row, for example "Ganztägig". */
  allDay: string;
  /** Hour label on the scale, for example "09:00". */
  formatHour: (hour: number) => string;
  formatDayHeader: (day: Date) => CalendarDayHeader;
  /** Time shown on the now pill, for example "13:07". */
  formatNow: (now: Date) => string;
  /** Visible time of a timed event, for example "09:00 – 09:30". */
  formatTimeRange: (start: Date, end: Date) => string;
  /** Complete accessible name of an event: title, time, location and status. */
  eventAriaLabel: (event: CalendarGridEvent) => string;
}

export interface CalendarTimeGridProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'onSelect'
> {
  /** Localized accessible name of the whole grid. */
  'aria-label': string;
  /** One or more consecutive local days, each at local midnight. */
  days: readonly Date[];
  events: readonly CalendarGridEvent[];
  /** Current local time. The consumer updates it; the grid runs no timer. */
  now: Date;
  /** Localized calendar week text for the top-left corner, for example "KW 51". */
  weekLabel: string;
  /** Hour scrolled to the top on mount and when changed. Defaults to 8. */
  scrollToHour?: number;
  selectedEventId?: string;
  labels: CalendarTimeGridLabels;
  onSelectEvent: (id: string) => void;
}
