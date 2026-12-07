import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { ButtonIcon } from '../button/Button.types.js';

/**
 * @description Props for the presentational surface container. `Card` is
 * purely presentational: it exposes no click or keyboard semantics. Forwards
 * all remaining native `div` props, `className` and `ref`.
 */
export interface CardProps extends ComponentPropsWithRef<'div'> {
  /**
   * @description Suppresses the decorative Card hover treatment, keeping the
   * surface visually flat while preserving its non-interactive semantics.
   */
  disableHover?: boolean;
  /**
   * @description Content rendered inside the card surface. Direct Header,
   * Content and Footer parts own their padding; other content remains padded.
   */
  children?: ReactNode;
}

export interface CardHeaderProps extends ComponentPropsWithRef<'header'> {
  /** Optional leading icon rendered in the semantic header area. */
  icon?: ButtonIcon;
  children?: ReactNode;
}

export type CardContentProps = ComponentPropsWithRef<'div'>;
export type CardFooterProps = ComponentPropsWithRef<'footer'>;
