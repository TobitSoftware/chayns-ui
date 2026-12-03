import type { ComponentPropsWithRef } from 'react';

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
  href?: string;
}
export interface AgendaGroup {
  id: string;
  timeLabel: string;
  events: readonly AgendaEvent[];
}

export interface DayAgendaProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  dayLabel: string;
  groups: readonly AgendaGroup[];
  allDay?: { label: string; events: readonly AgendaEvent[] };
  sources?: readonly { label: string; tone: AgendaSourceTone }[];
  previous?: { label: string; navigate: () => void };
  next?: { label: string; navigate: () => void };
}
