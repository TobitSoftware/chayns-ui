import type { MouseEventHandler, ReactNode } from 'react';

import type { ButtonIcon } from '../button/Button.types.js';

interface HoverActionBase {
  id: string;
  icon: ButtonIcon;
  /** Localized Tooltip content, button name and popup dialog name. */
  title: string;
}

export type HoverActionDefinition = HoverActionBase &
  (
    | {
        onClick: MouseEventHandler<HTMLButtonElement>;
        popup?: never;
      }
    | {
        onClick?: MouseEventHandler<HTMLButtonElement>;
        popup: (controls: { close: () => void }) => ReactNode;
      }
  );
