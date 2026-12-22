import type { ComponentPropsWithRef, ReactNode } from 'react';

export enum RadioGroupAppearances {
  Default = 'default',
  Cards = 'cards',
}
export const RADIO_GROUP_APPEARANCES = ['default', 'cards'] as const;
export type RadioGroupAppearance = (typeof RADIO_GROUP_APPEARANCES)[number];

/** Props for a labelled native radio fieldset. */
export interface RadioGroupProps extends Omit<
  ComponentPropsWithRef<'fieldset'>,
  'children' | 'name'
> {
  /** Present the options as a responsive card grid. */
  appearance?: RadioGroupAppearance;
  /** Optional visible, localized group label rendered as its legend. */
  label?: Exclude<ReactNode, boolean | null | undefined>;
  /** Shared native name forwarded to every Radio. */
  name: string;
  /** Controlled selected option value. */
  value?: string;
  /** Initial selected option value for uncontrolled use. */
  defaultValue?: string;
  /** Called after native radio selection changes. */
  onValueChange?: (value: string) => void;
  /** RadioGroup.Radio children. */
  children: ReactNode;
}

/** Props for a visible-label radio option inside RadioGroup. */
export interface RadioProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'children' | 'type' | 'name' | 'checked' | 'defaultChecked' | 'onChange'
> {
  /** Stable value that identifies this option in its group. */
  value: string;
  /** Visible, localized option label. */
  children: Exclude<ReactNode, boolean | null | undefined>;

  /** Optional localized supporting text associated with the radio label. */
  description?: ReactNode;
  /** Localized allowance on a card. */
  quota?: ReactNode;
  /** Formatted price on a card. */
  price?: ReactNode;
  /** Billing period including its localized separator. */
  period?: ReactNode;
  /** Informative card status independent of the checked state. */
  status?: ReactNode;

  /** RadioGroup owns the input type and selection relationship. */
  type?: never;
  name?: never;
  checked?: never;
  defaultChecked?: never;
  onChange?: ComponentPropsWithRef<'input'>['onChange'];
}
