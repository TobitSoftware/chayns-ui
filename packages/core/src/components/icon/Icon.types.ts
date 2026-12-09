import type { ComponentPropsWithRef } from 'react';

export type IconName = `fa-${string}` | `fab fa-${string}` | `ts-${string}`;

export interface IconProps extends Omit<
  ComponentPropsWithRef<'span'>,
  'children' | 'dangerouslySetInnerHTML'
> {
  icon: IconName;
  /** Enables automatic Regular/Solid switching on hover and press. */
  interactive?: boolean;
  /** Explicit weight override: true is Solid, false is Regular. */
  active?: boolean;
}
