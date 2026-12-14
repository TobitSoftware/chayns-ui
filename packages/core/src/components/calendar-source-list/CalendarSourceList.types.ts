import type { ComponentPropsWithRef, ReactNode } from 'react';

export interface CalendarSource {
  id: string;
  /** Visible, localized calendar name; also the checkbox label. */
  name: string;
  /** CSS colour of the calendar, shown as an 8px dot. Falls back to `--muted`. */
  color?: string;
  checked: boolean;
  /** Optional trailing control, for example an IconButton that opens a menu. */
  action?: ReactNode;
}

export interface CalendarSourceGroup {
  id: string;
  /** Localized group heading, for example "Meine Kalender". */
  label: string;
  sources: readonly CalendarSource[];
}

export interface CalendarSourceListProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'onToggle'
> {
  groups: readonly CalendarSourceGroup[];
  onToggle: (id: string, checked: boolean) => void;
  /** Optional actions below the groups, for example "Kalender verwalten". */
  footer?: ReactNode;
}
