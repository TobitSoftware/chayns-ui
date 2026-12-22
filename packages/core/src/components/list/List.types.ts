import type { ComponentPropsWithRef, ReactNode } from 'react';

import type { HoverActionDefinition } from '../hover-action/HoverAction.types.js';

export type ListProps = ComponentPropsWithRef<'ul'>;

export enum ListItemAppearances {
  Default = 'default',
  ThreeLine = 'three-line',
  Responsive = 'responsive',
}
export const LIST_ITEM_APPEARANCES = ['default', 'three-line', 'responsive'] as const;
export type ListItemAppearance = (typeof LIST_ITEM_APPEARANCES)[number];

export type ListItemHoverAction = HoverActionDefinition;

export interface ListItemProps extends ComponentPropsWithRef<'li'> {
  /** Highlights the row with accent-201, taking precedence over hover/current backgrounds. */
  active?: boolean;
  /** Three-line shows sender and preview. Responsive wraps static rows with trailing controls. */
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
