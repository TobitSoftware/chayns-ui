import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { ButtonIcon } from '../button/Button.types.js';
import type { ContextMenuAlignment } from '../context-menu/ContextMenu.types.js';

export interface PopupProps {
  /** Preferred opening direction. Left aligns right edges, right aligns left edges. */
  alignment?: ContextMenuAlignment;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Non-modal dialog with keyboard navigation. Provide an accessible name on Popup.Content. */
  interactiveContent?: boolean;
  closeOnEscape?: boolean;
  closeOnOutsidePress?: boolean;
}
export interface PopupTriggerProps extends Omit<
  ComponentPropsWithRef<'button'>,
  'children' | 'type' | 'aria-controls' | 'aria-expanded'
> {
  children: ReactNode;
  /** Internal composition escape hatch for PopupList and hover-action triggers. */
  asChild?: boolean;
  type?: never;
}
export type PopupContentProps = ComponentPropsWithRef<'div'>;
export interface PopupListItem {
  icon: ButtonIcon;
  text: string;
  onClick: () => void;
}
interface PopupListBaseProps {
  trigger: ReactNode;
  items: PopupListItem[];
  className?: string;
}
export type PopupListProps = PopupListBaseProps &
  (
    | { contextual: true; longPress?: boolean; menuLabel: string }
    | { contextual?: false; longPress?: never; menuLabel?: never }
  );

export interface PopupSubmenuProps extends Omit<PopupTriggerProps, 'asChild'> {
  label: ReactNode;
}
