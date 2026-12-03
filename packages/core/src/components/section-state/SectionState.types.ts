import type { ComponentPropsWithRef, ReactNode } from 'react';

export enum SectionStates {
  Empty = 'empty',
  Loading = 'loading',
  Error = 'error',
  Partial = 'partial',
  Offline = 'offline',
}

export const SECTION_STATES = ['empty', 'loading', 'error', 'partial', 'offline'] as const;
export type SectionStatus = (typeof SECTION_STATES)[number];

export interface SectionStateProps extends Omit<ComponentPropsWithRef<'div'>, 'title'> {
  state: SectionStatus;
  title: string;
  action?: ReactNode;
}
