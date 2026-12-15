import type { ComponentPropsWithRef } from 'react';

import type { ButtonContent, ButtonIcon, ButtonVariant } from '../button/Button.types.js';
export { BUTTON_VARIANTS } from '../button/Button.types.js';
import type { PopupListItem } from '../popup/Popup.types.js';

export interface SplitButtonProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'onClick'
> {
  variant: ButtonVariant;
  children: ButtonContent;
  items: PopupListItem[];
  icon?: ButtonIcon;
  onClick?: ComponentPropsWithRef<'button'>['onClick'];
  disabled?: boolean;
  /** Suppresses hover translation on both controls, preserving press scaling. */
  disableHoverLift?: boolean;
  /** Shows only the primary icon action; requires an icon. */
  collapsed?: boolean;
  /** Called when collapse removes focused secondary content and the primary is disabled. */
  onCollapseFocusFallback?: () => void;
}
