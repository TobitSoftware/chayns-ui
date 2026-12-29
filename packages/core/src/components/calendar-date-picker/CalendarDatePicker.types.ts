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
  /** Accessible name of the week number column. Provide it with `formatWeekNumber`. */
  weekNumber?: string;
  /** Visible heading of the week number column, for example "KW". Provide it with `formatWeekNumber`. */
  shortWeekNumber?: string;
}

export enum CalendarDatePickerModes {
  Single = 'single',
  Range = 'range',
}

export const CALENDAR_DATE_PICKER_MODES = ['single', 'range'] as const;
export type CalendarDatePickerMode = (typeof CALENDAR_DATE_PICKER_MODES)[number];

export interface CalendarDateRange {
  start: Date;
  /** Inclusive. Omitted while the user is choosing the second date. */
  end?: Date;
}

interface CalendarDatePickerBaseProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'role' | 'children' | 'onChange'
> {
  'aria-label': string;
  firstWeekday: CalendarWeekday;
  today: Date;
  minDate?: Date;
  maxDate?: Date;
  labels: CalendarDatePickerLabels;
  /**
   * Shows a leading column with the returned week number for each displayed week.
   * Receives the first displayed local day of that week, according to `firstWeekday`.
   */
  formatWeekNumber?: (weekStart: Date) => string;
}

export interface CalendarDatePickerSingleProps extends CalendarDatePickerBaseProps {
  mode?: 'single';
  value: Date | null;
  /**
   * Visual-only band for inclusive local dates, for example the week shown in a
   * time grid. It does not change selection or keyboard behaviour.
   */
  highlightedRange?: { start: Date; end: Date };
  onChange: (value: Date) => void;
}

export interface CalendarDatePickerRangeProps extends CalendarDatePickerBaseProps {
  mode: 'range';
  value: CalendarDateRange | null;
  onChange: (value: CalendarDateRange) => void;
  highlightedRange?: never;
  'aria-multiselectable'?: never;
}

export type CalendarDatePickerProps = CalendarDatePickerSingleProps | CalendarDatePickerRangeProps;
