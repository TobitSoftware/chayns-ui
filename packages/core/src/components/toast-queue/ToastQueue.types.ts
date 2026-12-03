import type { ComponentPropsWithRef, ReactNode, RefObject } from 'react';

export enum ToastTones {
  Neutral = 'neutral',
  Success = 'success',
  Warning = 'warning',
  Error = 'error',
}
export const TOAST_TONES = ['neutral', 'success', 'warning', 'error'] as const;
export type ToastTone = (typeof TOAST_TONES)[number];

export interface ToastItem {
  id: string;
  tone?: ToastTone;
  title: string;
  description?: string;
  dismissLabel: string;
  action?: ReactNode;
}

export interface ToastQueueProps extends Omit<ComponentPropsWithRef<'section'>, 'children'> {
  'aria-label': string;
  items: readonly ToastItem[];
  onDismiss: (id: string) => void;
  restoreFocusRef?: RefObject<HTMLElement | null>;
}
