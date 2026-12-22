import type { ComponentPropsWithRef } from 'react';

type ProgressbarAriaProps =
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-valuemax'
  | 'aria-valuemin'
  | 'aria-valuenow'
  | 'aria-valuetext';

export interface ProgressSegment {
  label: string;
  value: number;
  /** A CSS color, preferably a semantic token reference. */
  color: string;
  /** Localized reading of this segment's value. */
  valueText: string;
}

export interface ProgressBaseProps extends Omit<
  ComponentPropsWithRef<'div'>,
  ProgressbarAriaProps | 'children' | 'role' | 'tabIndex'
> {
  label: string;
  rootProps?: Omit<ComponentPropsWithRef<'div'>, 'children'> & Record<`data-${string}`, unknown>;
  value: number;
  children?: never;
  role?: never;
  tabIndex?: never;
  'aria-label'?: never;
  'aria-labelledby'?: never;
  'aria-valuemax'?: never;
  'aria-valuemin'?: never;
  'aria-valuenow'?: never;
  'aria-valuetext'?: never;
}

export interface SimpleProgress {
  segments?: never;
  max?: never;
  valueText?: never;
  remainingLabel?: never;
  remainingValueText?: never;
}

type SegmentedProgress = {
  segments: readonly ProgressSegment[];
  max: number;
  /** Localized consumption and maximum. */
  valueText: string;
} & (
  | { remainingLabel: string; remainingValueText: string }
  | { remainingLabel?: never; remainingValueText?: never }
);

export type ProgressProps = ProgressBaseProps & (SimpleProgress | SegmentedProgress);
