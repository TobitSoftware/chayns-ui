import type { ComponentPropsWithRef, RefObject } from 'react';
import type { ButtonIcon } from '../button/Button.types.js';

export interface PaletteCommand {
  id: string;
  label: string;
  category?: string;
  shortcut?: string;
  icon: ButtonIcon;
}

export interface CommandPaletteProps extends Omit<
  ComponentPropsWithRef<'dialog'>,
  'open' | 'children' | 'role' | 'aria-modal'
> {
  'aria-label': string;
  open: boolean;
  query: string;
  /** Optional visible opener for browsers that leave clicked buttons unfocused. */
  openerRef?: RefObject<HTMLElement | null>;
  commands: readonly PaletteCommand[];
  labels: { search: string; close: string; escapeHint: string; empty: string };
  onOpenChange: (open: boolean) => void;
  onQueryChange: (query: string) => void;
  onCommand: (id: string) => void;
}
