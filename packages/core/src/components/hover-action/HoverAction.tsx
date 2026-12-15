import { useState } from 'react';

import IconButton from '../icon-button/IconButton.js';
import Popup from '../popup/Popup.js';
import { TooltipBase } from '../tooltip/Tooltip.js';
import type { HoverActionDefinition } from './HoverAction.types.js';

function HoverAction({ action }: { action: HoverActionDefinition }) {
  const [open, setOpen] = useState(false);
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null);
  const button = (
    <TooltipBase content={action.title} enabled={!open}>
      <IconButton
        variant="ghost"
        icon={action.icon}
        aria-label={action.title}
        ref={setTrigger}
        {...(action.onClick ? { onClick: action.onClick } : {})}
      />
    </TooltipBase>
  );

  if (!action.popup) return button;

  return (
    <Popup interactiveContent open={open} onOpenChange={setOpen}>
      <Popup.Trigger asChild>{button}</Popup.Trigger>
      <Popup.Content aria-label={action.title}>
        {open
          ? action.popup({
              close: () => {
                setOpen(false);
                if (trigger?.isConnected) trigger.focus();
              },
            })
          : null}
      </Popup.Content>
    </Popup>
  );
}
HoverAction.displayName = 'HoverAction';
export default HoverAction;
