import type {
  Avatar as CoreAvatar,
  AvatarProps,
  Badge as CoreBadge,
  BadgeProps,
  ButtonIcon,
  ButtonVariant,
  SplitButtonProps,
} from '@chayns-ui/core';
import type { ComponentPropsWithRef, ReactElement, ReactNode } from 'react';

/** Named configuration values; the literal prop values and the value list are equivalent. */
export enum AppLayoutAppearances {
  Accent = 'accent',
  Surface = 'surface',
}

export const APP_LAYOUT_APPEARANCES = ['accent', 'surface'] as const;
export type AppLayoutAppearance = (typeof APP_LAYOUT_APPEARANCES)[number];

export interface AppLayoutProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  children: ReactNode;
  /** accent colors the shell; surface keeps it neutral and tints the selected item. */
  appearance?: AppLayoutAppearance;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
}
export type AppLayoutHeaderProps = ComponentPropsWithRef<'header'>;
export type AppLayoutLogoProps = ComponentPropsWithRef<'img'>;
export interface AppLayoutNavigationProps extends ComponentPropsWithRef<'nav'> {
  /** A non-ghost SplitButton with an icon; the sidebar controls its collapsed state. */
  splitButton?: ReactElement<
    SplitButtonProps & { icon: ButtonIcon; variant: Exclude<ButtonVariant, 'ghost'> }
  >;
}
export interface NavigationItemContent {
  /** Leading FontAwesome icon; content and routing remain application-owned. */
  icon?: `fa-${string}`;
  label: ReactNode;
  badge?: ReactElement<BadgeProps, typeof CoreBadge>;
  children?: ReactNode;
  isActive?: boolean;
  /** Omit this item from rendering. */
  isHidden?: boolean;
}
export type AppLayoutNavigationItemProps = NavigationItemContent &
  (
    | (Omit<ComponentPropsWithRef<'a'>, 'children'> & { href: string })
    | (Omit<ComponentPropsWithRef<'button'>, 'children' | 'type'> & {
        href?: undefined;
        type?: never;
      })
  );
type OmitBadge<T> = T extends unknown ? Omit<T, 'badge'> : never;
export type AppLayoutContentProps = ComponentPropsWithRef<'main'>;
export type AppLayoutFooterProps = ComponentPropsWithRef<'footer'>;
export type AppLayoutFooterItemProps = OmitBadge<AppLayoutNavigationItemProps> &
  (
    | {
        /** Shows a small Core Avatar instead of an icon; `label` remains the accessible name. */
        avatar: ReactElement<AvatarProps, typeof CoreAvatar>;
        icon?: never;
      }
    | { avatar?: never }
  );
export interface AppLayoutCollapseToggleProps extends Omit<
  ComponentPropsWithRef<'button'>,
  'children' | 'type' | 'aria-label'
> {
  collapseLabel: string;
  expandLabel: string;
  children?: ReactNode;
}
