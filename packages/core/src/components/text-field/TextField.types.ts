import type { ComponentPropsWithRef, ReactNode } from 'react';

/** Field geometry, independent of global density. */
export enum TextFieldSizes {
  Default = 'default',
  Compact = 'compact',
}

export type TextFieldSize = 'default' | 'compact';

/** Props for a native single-line input with optional help and error content. */
export interface TextFieldBaseProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'aria-describedby' | 'aria-invalid' | 'children' | 'size'
> {
  /** Numeric sizes retain the native input attribute. */
  size?: TextFieldSize | ComponentPropsWithRef<'input'>['size'];
  /** Supporting content linked to the input. */
  helpText?: ReactNode;
  /** Validation content linked to the input and reflected through aria-invalid. */
  error?: ReactNode;
  /** Visible, consumer-provided counter content. */
  counter?: ReactNode;
  /** Single-line trailing text and its localized spoken description. */
  unit?: { symbol: string; label: string };
  /** Localized status while validation is pending. An error takes precedence. */
  validationPending?: string;

  /** Description IDs are generated from the documented help/error slots. */
  'aria-describedby'?: never;

  /** Invalid state is derived exclusively from the documented error slot. */
  'aria-invalid'?: never;
}

export type TextFieldProps = TextFieldBaseProps &
  (
    | { clearLabel?: never; onValueChange?: never }
    | {
        type: 'search';
        clearLabel: string;
        value: string;
        defaultValue?: never;
        unit?: never;
        onValueChange: (value: string) => void;
      }
  );
