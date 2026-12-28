import type { AccordionHeadDragHandleProps } from './Accordion.types.js';
import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';

/**
 * Nesting depth of the current accordion subtree. Depth 0 is a top-level
 * accordion; any depth greater than 0 renders as an automatically detected
 * wrapped (nested) accordion. Each open panel provides an incremented depth to
 * its content.
 */
export const AccordionDepthContext = createContext<number>(0);

/** Exclusive open-state contract shared by an AccordionGroup with its items. */
export interface AccordionGroupContextValue {
  grip: ((id: string) => AccordionHeadDragHandleProps | undefined) | undefined;
  /** Whether the item registered under this id is the open one. */
  isOpen: (id: string) => boolean;

  /** Toggles the item registered under this id within the group. */
  toggle: (id: string) => void;
}

/**
 * Present when an Accordion is rendered inside an AccordionGroup. Items then
 * share the group's exclusive open state instead of owning local state.
 */
export const AccordionGroupContext = createContext<AccordionGroupContextValue | null>(null);

export interface AccordionItemContextValue {
  grip: AccordionHeadDragHandleProps | undefined;
  hasActions: boolean;
  disabled: boolean;
  hasContentPadding: boolean;
  nestedContent: ReactNode;
  headerId: string;
  isOpen: boolean;
  panelId: string;
  onToggle: () => void;
}

export const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

export function useAccordionItemContext(part: string) {
  const context = useContext(AccordionItemContext);

  if (context === null) {
    throw new Error(`Accordion.${part} must be used inside Accordion`);
  }

  return context;
}
