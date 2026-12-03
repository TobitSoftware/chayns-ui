import type { ComponentPropsWithRef, ReactNode } from 'react';

export enum Priorities {
  Urgent = 'urgent',
  Important = 'important',
  Info = 'info',
}
export const PRIORITIES = ['urgent', 'important', 'info'] as const;
export type Priority = (typeof PRIORITIES)[number];

export interface PriorityRowProps extends Omit<ComponentPropsWithRef<'li'>, 'children'> {
  priority: Priority;
  priorityLabel: string;
  subject: string;
  origin: string;
  timeLabel: string;
  dateTime: string;
  href?: string;
  manualLabel?: string;
  action?: ReactNode;
}
