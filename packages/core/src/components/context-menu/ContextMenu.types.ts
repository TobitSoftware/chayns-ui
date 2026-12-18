import type { ComponentPropsWithRef, ReactNode, MouseEventHandler } from 'react';
import type { ButtonIcon } from '../button/Button.types.js';

export enum ContextMenuAlignments {
  TopLeft = 'top-left',
  TopCenter = 'top-center',
  TopRight = 'top-right',
  BottomLeft = 'bottom-left',
  BottomCenter = 'bottom-center',
  BottomRight = 'bottom-right',
}

export const CONTEXT_MENU_ALIGNMENTS = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
] as const;
export type ContextMenuAlignment = (typeof CONTEXT_MENU_ALIGNMENTS)[number];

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
  /** Preferred opening direction. Left aligns right edges, right aligns left edges. */
  alignment?: ContextMenuAlignment;
  contentProps?: Omit<ComponentPropsWithRef<'div'>, 'children' | 'dangerouslySetInnerHTML'>;
  /** A sibling target that can also open the anchored menu on right-click. */
  target?: ReactNode;
}
