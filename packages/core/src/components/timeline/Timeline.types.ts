import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { ButtonIcon } from '../button/Button.types.js';

export enum TimelineTones {
  Accent = 'accent',
  Success = 'success',
  Warning = 'warning',
}

export const TIMELINE_TONES = ['accent', 'success', 'warning'] as const;
export type TimelineTone = (typeof TIMELINE_TONES)[number];

export interface TimelineItem {
  id: string;
  icon: ButtonIcon;
  tone?: TimelineTone;
  dateTime: string;
  timeLabel: string;
  content: ReactNode;
  source?: { href: string; label: string };
}

export interface TimelineProps extends Omit<ComponentPropsWithRef<'ol'>, 'children'> {
  items: readonly TimelineItem[];
}
