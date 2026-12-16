import type { ComponentPropsWithRef, ReactNode, MouseEventHandler } from 'react';
import type { ButtonIcon } from '../button/Button.types.js';

export interface ContextMenuItem {
  id: string;
  text: string;
  icon: ButtonIcon;
  destructive?: boolean;
  shortcut?: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

export interface ContextMenuProps extends Omit<
  ComponentPropsWithRef<'button'>,
  'type' | 'aria-controls' | 'aria-expanded' | 'aria-haspopup' | 'aria-labelledby' | 'children'
> {
  'aria-label': string;
  items: readonly ContextMenuItem[];
  /** A sibling target that can also open the anchored menu on right-click. */
  contentProps?: Omit<ComponentPropsWithRef<'div'>, 'children' | 'dangerouslySetInnerHTML'>;
  target?: ReactNode;
}
