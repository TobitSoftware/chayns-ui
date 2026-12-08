import type { ComponentPropsWithRef, MouseEventHandler, ReactNode } from 'react';

import type { ButtonIcon } from '../button/Button.types.js';

export type ListProps = ComponentPropsWithRef<'ul'>;

export enum ListItemAppearances {
  Default = 'default',
  ThreeLine = 'three-line',
}
export const LIST_ITEM_APPEARANCES = ['default', 'three-line'] as const;
export type ListItemAppearance = (typeof LIST_ITEM_APPEARANCES)[number];

export interface ListItemHoverAction {
  id: string;
  icon: ButtonIcon;
  onClick: MouseEventHandler<HTMLButtonElement>;
  /** Localized Tooltip content and accessible name. */
  title: string;
}

export interface ListItemProps extends ComponentPropsWithRef<'li'> {
  /** Three-line shows sender, subject and up to two preview lines. */
  appearance?: ListItemAppearance;
  /** Icon actions overlaid on the first text line on hover or keyboard focus. */
  hoverActions?: readonly ListItemHoverAction[];
}

export interface ListItemBodyProps extends ListItemPartProps {
  /** Noninteractive, localized sender shown above the title. */
  sender?: ReactNode;
  /** Noninteractive metadata, for example time and an informative attachment icon. */
  info?: ReactNode;
  /** Noninteractive status beside the title, for example List.Item.Status. */
  status?: ReactNode;
}

export type ListItemActionProps =
  | (Omit<ComponentPropsWithRef<'a'>, 'children'> & { children: ReactNode; href: string })
  | (Omit<ComponentPropsWithRef<'button'>, 'children' | 'type'> & {
      children: ReactNode;
      href?: never;
      type?: never;
    });

export interface ListItemPartProps extends ComponentPropsWithRef<'span'> {
  children: ReactNode;
  className?: string;
}

export interface ListItemStatusProps extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  /** Localized description of the otherwise colour-only status dot. */
  label: Exclude<ReactNode, boolean | null | undefined>;
}
