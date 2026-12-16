import type { ComponentPropsWithRef } from 'react';

export const ICON_STYLES = ['regular', 'solid', 'light', 'duotone', 'sharp'] as const;
export type IconStyle = (typeof ICON_STYLES)[number];
export enum IconStyles {
  Regular = 'regular',
  Solid = 'solid',
  Light = 'light',
  Duotone = 'duotone',
  Sharp = 'sharp',
}
export type IconName = `fa-${string}` | `fab fa-${string}` | `ts-${string}`;

export interface IconProps extends Omit<
  ComponentPropsWithRef<'span'>,
  'children' | 'dangerouslySetInnerHTML'
> {
  icon: IconName;
  /** Fixed style for previews, takes precedence over active and hover. */
  iconStyle?: IconStyle;
  /** Enables automatic Regular/Solid switching on hover and press. */
  interactive?: boolean;
  /** Explicit weight override: true is Solid, false is Regular. */
  active?: boolean;
}
