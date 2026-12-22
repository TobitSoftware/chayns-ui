import type { ComponentPropsWithRef, ReactNode } from 'react';

/** Named configuration values; existing literal props and value lists remain supported. */
export enum AccordionAppearances {
  Default = 'default',
  List = 'list',
}

export const ACCORDION_APPEARANCES = ['default', 'list'] as const;
export type AccordionAppearance = (typeof ACCORDION_APPEARANCES)[number];

/**
 * @description Props for a single disclosure accordion: a header button that
 * expands and collapses an associated content region. Nesting an `Accordion`
 * inside another `Accordion`'s content is automatically detected via React
 * context and rendered as the "Wrapped" presentation — there is no separate
 * component or prop for that case.
 */
export interface AccordionProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'id' | 'title'
> {
  /**
   * @description Visible, localized header label used as the accordion's
   * accessible name.
   */
  title?: ReactNode;
  /** Replace the chevron with a static plus for an add form. */
  add?: boolean;

  /** Optional second line used by the list presentation. */
  subtitle?: ReactNode;

  /** Optional leading image or icon used by list-style accordion rows. */
  leading?: ReactNode;

  /** Selects the compact two-line list presentation from Bodywork. */
  appearance?: AccordionAppearance;

  /**
   * @description Panel content revealed when the accordion is open. Ordinary
   * content and nested Accordions or AccordionGroups belong together in one
   * Accordion.Content. Wrapped Accordions and nested group frames always align
   * with the parent content inset, including with existing direct nesting.
   */
  children?: ReactNode;

  /**
   * @description Controlled open state. Ignored when the accordion is
   * rendered inside an `AccordionGroup`, which owns exclusivity instead.
   */
  open?: boolean;

  /**
   * @description Uncontrolled initial open state. Ignored when inside an
   * `AccordionGroup`.
   * @default false
   */
  defaultOpen?: boolean;

  /**
   * @description Called with the next open state on user toggle, for both
   * the controlled and uncontrolled usage.
   */
  onOpenChange?: (open: boolean) => void;

  /**
   * @description Disables the header trigger, preventing toggling.
   * @default false
   */
  disabled?: boolean;

  /**
   * @description Stable id used to wire the header and panel via ARIA and,
   * inside an `AccordionGroup`, to identify this item. Falls back to a
   * generated id when omitted.
   */
  id?: string;

  /**
   * @description Additional class names appended to the accordion root
   * element.
   */
  className?: string;
}

/**
 * @description Props for a group of mutually exclusive accordions: at most
 * one child `Accordion` is open at a time, and the group renders its
 * children as one joined surface.
 */
export interface AccordionGroupProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  reorder?: AccordionReorder;
  /**
   * @description `Accordion` items belonging to the group.
   */
  children?: ReactNode;

  /**
   * @description Controlled id of the currently open item, or `null` when
   * all items are closed.
   */
  openId?: string | null;

  /**
   * @description Uncontrolled id of the initially open item.
   * @default null
   */
  defaultOpenId?: string | null;

  /**
   * @description Called with the next open item id, or `null` when the group
   * closes entirely, for both the controlled and uncontrolled usage.
   */
  onOpenChange?: (openId: string | null) => void;

  /**
   * @description Additional class names appended to the group root element.
   */
  className?: string;
}

/** Native input props for the separately focusable, controlled header search. */
export interface AccordionHeadSearchProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'defaultValue' | 'value' | 'onChange'
> {
  'aria-label': string;
  value: string;
  onChange: NonNullable<ComponentPropsWithRef<'input'>['onChange']>;
}

/** Native props for the application-operated handle that moves the whole Accordion. */
export interface AccordionHeadDragHandleProps extends Omit<
  ComponentPropsWithRef<'button'>,
  'type' | 'children' | 'dangerouslySetInnerHTML'
> {
  'aria-label': string;
}

export interface AccordionHeadProps extends Omit<ComponentPropsWithRef<'button'>, 'children'> {
  children?: ReactNode;
  /** Replace the chevron with a static plus for an add form. */
  add?: boolean;
  /** Independent controls such as ContextMenu, outside the disclosure button. */
  actions?: ReactNode;
  /** Supply a localized name, drag events and a keyboard alternative for reordering. */
  dragHandle?: AccordionHeadDragHandleProps;
  /** Optionally search the open panel using a consumer-controlled value. */
  search?: AccordionHeadSearchProps;
}

export interface AccordionHeadContentProps extends Omit<
  ComponentPropsWithRef<'span'>,
  'title' | 'children'
> {
  title: ReactNode;
  subtitle?: ReactNode;
  className?: string;
}

export interface AccordionPartProps extends ComponentPropsWithRef<'span'> {
  children?: ReactNode;
  className?: string;
}

/** Owns panel native props/ref and the padding of ordinary content; nested structures may be siblings. */
export interface AccordionContentProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  children?: ReactNode;
}

/** Controlled order. Indices refer to the final order and start at zero. */
export interface AccordionReorder {
  order: readonly string[];
  canMove: (id: string, index: number) => boolean;
  onReorder: (id: string, index: number) => void;
  handleLabel: (id: string) => string;
  instructions: string;
  announcement: (id: string, index: number, total: number) => string;
}
