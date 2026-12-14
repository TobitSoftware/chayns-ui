import type { CalendarGridEvent } from './CalendarTimeGrid.types.js';

export const MINUTES_PER_DAY = 24 * 60;
/** Events of at most this duration render as a single line (CAL-007). */
export const SHORT_EVENT_MINUTES = 30;
/** Minimum visual duration: the 18u minimum height of a 48u hour (CAL-001). */
const MIN_VISUAL_MINUTES = (18 / 48) * 60;

export interface TimedSegment {
  event: CalendarGridEvent;
  /** Minutes after local midnight. */
  top: number;
  /** Minutes after local midnight, at most 1440. */
  bottom: number;
  column: number;
  columns: number;
}

export interface AllDaySegment {
  event: CalendarGridEvent;
  /** Index of the first visible day. */
  startIndex: number;
  /** Number of visible days covered. */
  span: number;
  lane: number;
}

export const startOfDay = (value: Date) =>
  new Date(value.getFullYear(), value.getMonth(), value.getDate());

export const addDays = (value: Date, amount: number) =>
  new Date(value.getFullYear(), value.getMonth(), value.getDate() + amount);

export const isSameDay = (left: Date, right: Date) =>
  left.getFullYear() === right.getFullYear() &&
  left.getMonth() === right.getMonth() &&
  left.getDate() === right.getDate();

/** Local wall-clock minutes, so DST days keep their 24 rows (CAL-005). */
export const minutesOfDay = (value: Date) => value.getHours() * 60 + value.getMinutes();

/** All-day events and timed events of at least 24 hours belong above the grid (C6). */
export const isSpanningEvent = (event: CalendarGridEvent) =>
  Boolean(event.allDay) || event.end.getTime() - event.start.getTime() >= 86_400_000;

/** Clips timed events per day and assigns overlap columns (CAL-005, CAL-008). */
export const layoutTimedEvents = (
  days: readonly Date[],
  events: readonly CalendarGridEvent[],
): TimedSegment[][] =>
  days.map((day) => {
    const dayStart = startOfDay(day);
    const nextDay = addDays(dayStart, 1);
    const segments = events
      .filter(
        (event) =>
          !isSpanningEvent(event) &&
          event.start < nextDay &&
          (event.end > dayStart || event.start.getTime() >= dayStart.getTime()),
      )
      .map((event) => {
        const top = event.start < dayStart ? 0 : minutesOfDay(event.start);
        const bottom = event.end >= nextDay ? MINUTES_PER_DAY : minutesOfDay(event.end);
        return { event, top, bottom: Math.max(top, bottom), column: 0, columns: 1 };
      })
      .sort((left, right) => left.top - right.top || right.bottom - left.bottom);

    let cluster: TimedSegment[] = [];
    let columnEnds: number[] = [];
    let clusterEnd = -1;
    const closeCluster = () => {
      for (const segment of cluster) segment.columns = columnEnds.length;
      cluster = [];
      columnEnds = [];
    };
    for (const segment of segments) {
      const visualEnd = Math.max(segment.bottom, segment.top + MIN_VISUAL_MINUTES);
      if (segment.top >= clusterEnd) closeCluster();
      let column = columnEnds.findIndex((end) => end <= segment.top);
      if (column === -1) column = columnEnds.push(visualEnd) - 1;
      else columnEnds[column] = visualEnd;
      segment.column = column;
      cluster.push(segment);
      clusterEnd = Math.max(clusterEnd, visualEnd);
    }
    closeCluster();
    return segments;
  });

/** Places all-day events in lanes over the visible days they span (CAL-005, CAL-008). */
export const layoutAllDayEvents = (
  days: readonly Date[],
  events: readonly CalendarGridEvent[],
): { segments: AllDaySegment[]; lanes: number } => {
  const [firstDay] = days;
  if (!firstDay) return { segments: [], lanes: 0 };
  const first = startOfDay(firstDay);
  // Rounding absorbs the one-hour difference of DST days.
  const dayIndex = (value: Date) =>
    Math.round((startOfDay(value).getTime() - first.getTime()) / 86_400_000);

  const segments = events
    .filter(isSpanningEvent)
    .map((event) => {
      const startIndex = dayIndex(event.start);
      // All-day ends are exclusive; a timed end after midnight still covers its day.
      const endsAtMidnight = minutesOfDay(event.end) === 0;
      const endIndex = Math.max(
        startIndex + 1,
        dayIndex(event.end) + (event.allDay || endsAtMidnight ? 0 : 1),
      );
      return { event, from: Math.max(0, startIndex), to: Math.min(days.length, endIndex) };
    })
    .filter(({ from, to }) => from < to)
    .sort((left, right) => left.from - right.from || right.to - left.to);

  const laneEnds: number[] = [];
  const placed = segments.map(({ event, from, to }) => {
    let lane = laneEnds.findIndex((end) => end <= from);
    if (lane === -1) lane = laneEnds.push(to) - 1;
    else laneEnds[lane] = to;
    return { event, startIndex: from, span: to - from, lane };
  });
  return { segments: placed, lanes: laneEnds.length };
};
