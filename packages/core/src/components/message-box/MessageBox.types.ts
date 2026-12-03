import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { ButtonIcon } from '../button/Button.types.js';

/** Bodywork contextual notice treatments. */
export enum MessageBoxTones {
  Neutral = 'neutral',
  Admin = 'admin',
  Warning = 'warning',
}
export type MessageBoxTone = 'neutral' | 'admin' | 'warning';

/** Semantic heading level independent of the shared visual heading treatment. */
export enum MessageBoxHeadingLevels {
  One = 1,
  Two = 2,
  Three = 3,
  Four = 4,
  Five = 5,
  Six = 6,
}

export interface MessageBoxBaseProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'role' | 'children'
> {
  heading: string;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  children: ReactNode;
  icon?: ButtonIcon;
  action?: ReactNode;
}

export type MessageBoxProps = MessageBoxBaseProps &
  ({ tone?: 'neutral' | 'admin'; role?: 'note' } | { tone: 'warning'; role?: 'note' | 'alert' });
