import type { ComponentPropsWithRef } from 'react';

/** Weekday indices correspond to Date.getDay(). */
export enum CalendarWeekdays {
  Sunday = 0,
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5,
  Saturday = 6,
}

export const CALENDAR_WEEKDAYS = [0, 1, 2, 3, 4, 5, 6] as const;
export type CalendarWeekday = (typeof CALENDAR_WEEKDAYS)[number];

type WeekdayLabels = readonly [string, string, string, string, string, string, string];

export interface CalendarDatePickerLabels {
  previousMonth: string;
  nextMonth: string;
  placeholder: string;
  /** Both sets of weekday labels start with Sunday, regardless of display order. */
  weekdays: WeekdayLabels;
  shortWeekdays: WeekdayLabels;
  formatMonth: (value: Date) => string;
  formatDate: (value: Date) => string;
}

export interface CalendarDatePickerProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'role' | 'children' | 'onChange'
> {
  'aria-label': string;
  firstWeekday: CalendarWeekday;
  today: Date;
  value: Date | null;
  minDate?: Date;
  maxDate?: Date;
  /**
   * Visual-only band for inclusive local dates, for example the week shown in a
   * time grid. It does not change selection or keyboard behaviour.
   */
  highlightedRange?: { start: Date; end: Date };
  labels: CalendarDatePickerLabels;
  onChange: (value: Date) => void;
}
