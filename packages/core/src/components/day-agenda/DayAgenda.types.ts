import type { ComponentPropsWithRef } from 'react';

import type { ButtonIcon } from '../button/Button.types.js';
import type {
  CalendarEventResponse,
  CalendarEventStatus,
} from '../calendar-time-grid/CalendarTimeGrid.types.js';

export enum AgendaEventKinds {
  Event = 'event',
  Focus = 'focus',
  Suggestion = 'suggestion',
}
export const AGENDA_EVENT_KINDS = ['event', 'focus', 'suggestion'] as const;
export type AgendaEventKind = (typeof AGENDA_EVENT_KINDS)[number];

export enum AgendaSourceTones {
  Work = 'work',
  Team = 'team',
  Subscription = 'subscription',
}
export const AGENDA_SOURCE_TONES = ['work', 'team', 'subscription'] as const;
export type AgendaSourceTone = (typeof AGENDA_SOURCE_TONES)[number];

export interface AgendaEvent {
  id: string;
  title: string;
  sourceLabel: string;
  timeLabel: string;
  kind?: AgendaEventKind;
  sourceTone?: AgendaSourceTone;
  /** Localized location shown in the detail line. */
  location?: string;
  /** Free CSS colour of the calendar; overrides the `sourceTone` stripe colour. */
  color?: string;
  status?: CalendarEventStatus;
  response?: CalendarEventResponse;
  /** Localized visible status text, for example "Abgesagt"; status styles alone are not announced. */
  statusLabel?: string;
  /** Shows the recurrence icon, named by DayAgenda `recurringLabel`. */
  isRecurring?: boolean;
  /** Navigates to the event. Takes precedence over `onSelect`. */
  href?: string;
  /** Opens the event inside the app; the title becomes a native button covering the card. */
  onSelect?: (id: string) => void;
}

export interface AgendaGroup {
  id: string;
  timeLabel: string;
  events: readonly AgendaEvent[];
}

export interface DayAgendaProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  dayLabel: string;
  /** Decorative icon before `dayLabel`. */
  icon?: ButtonIcon;
  groups: readonly AgendaGroup[];
  allDay?: { label: string; events: readonly AgendaEvent[] };
  /** Source legend below the header; omit it to hide the legend. */
  sources?: readonly { label: string; tone: AgendaSourceTone }[];
  previous?: { label: string; navigate: () => void };
  next?: { label: string; navigate: () => void };
  /** Localized name of the recurrence icon, for example "Serientermin". */
  recurringLabel?: string;
}
