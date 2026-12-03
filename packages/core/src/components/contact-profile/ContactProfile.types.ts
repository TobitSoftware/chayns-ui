import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { ButtonIcon } from '../button/Button.types.js';

export interface ContactChannel {
  id: string;
  label: string;
  href: string;
  icon: ButtonIcon;
}

export interface ContactHistoryEvent {
  id: string;
  icon: ButtonIcon;
  title: string;
  sourceLabel: string;
  timeLabel: string;
  dateTime: string;
  href?: string;
}

export interface ContactProfileProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'context'
> {
  name: string;
  context: string;
  image?: string;
  historyLabel: string;
  channels?: readonly ContactChannel[];
  events: readonly ContactHistoryEvent[];
  summary?: ReactNode;
  emptyHistory?: ReactNode;
  side?: ReactNode;
}

export interface RelationshipTrendProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'title'
> {
  title: string;
  trendLabel: string;
  summary: string;
  firstLabel: string;
  lastLabel: string;
  low: number;
  high: number;
  samples: readonly { id: string; value: number; label: string }[];
  increasing?: boolean;
}
