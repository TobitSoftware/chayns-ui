import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { ButtonIcon } from '../button/Button.types.js';

export enum ApprovalStates {
  Proposed = 'proposed',
  Running = 'running',
  Success = 'success',
  Error = 'error',
  Rejected = 'rejected',
}
export const APPROVAL_STATES = ['proposed', 'running', 'success', 'error', 'rejected'] as const;
export type ApprovalState = (typeof APPROVAL_STATES)[number];

export interface ApprovalCardProps extends Omit<ComponentPropsWithRef<'div'>, 'title'> {
  title: string;
  origin: string;
  state: ApprovalState;
  status: string;
  icon?: ButtonIcon;
  action?: ReactNode;
  children?: ReactNode;
}
