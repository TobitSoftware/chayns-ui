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

export enum ProgressVariants {
  Compact = 'compact',
}

export type ProgressVariant = 'compact';

interface PercentageProgress {
  segments?: never;
  max?: never;
  remainingLabel?: never;
  remainingValueText?: never;
}

export interface SimpleProgress extends PercentageProgress {
  variant?: never;
  valueText?: never;
  percentageText?: never;
}

export interface CompactProgress extends PercentageProgress {
  variant: ProgressVariant;
  /** Localized consumption and limit, displayed together. */
  valueText: string;
  /** Localized actual percentage, including the percent sign. */
  percentageText: string;
}

type SegmentedProgress = {
  variant?: never;
  percentageText?: never;
  segments: readonly ProgressSegment[];
  max: number;
  /** Localized consumption and maximum. */
  valueText: string;
} & (
  | { remainingLabel: string; remainingValueText: string }
  | { remainingLabel?: never; remainingValueText?: never }
);

export type ProgressProps = ProgressBaseProps &
  (SimpleProgress | CompactProgress | SegmentedProgress);
