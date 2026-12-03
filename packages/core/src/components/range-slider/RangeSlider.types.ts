import type { ComponentPropsWithRef, ReactNode } from 'react';

export type RangeSliderValue = readonly [lower: number, upper: number];

type RangeInputProps = Omit<
  ComponentPropsWithRef<'input'>,
  | 'type'
  | 'min'
  | 'max'
  | 'step'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'disabled'
  | 'aria-valuetext'
> & { 'aria-label': string };

export interface RangeSliderProps extends Omit<ComponentPropsWithRef<'div'>, 'children' | 'role'> {
  label: ReactNode;
  lowerInputProps: RangeInputProps;
  upperInputProps: RangeInputProps;
  min: number;
  max: number;
  step?: number;
  value: RangeSliderValue;
  disabled?: boolean;
  formatValue: (value: number) => string;
  formatRange: (value: RangeSliderValue) => string;
  onValueChange: (value: RangeSliderValue) => void;
}
