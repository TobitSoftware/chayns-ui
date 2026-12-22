import { forwardRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

import IconButton from '../icon-button/IconButton.js';
import Icon from '../icon/Icon.js';
import Popup, { PopupRoot } from '../popup/Popup.js';
import type { ContextMenuProps } from './ContextMenu.types.js';

function focusFirstCommand(surface: HTMLDivElement) {
  surface.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus({ preventScroll: true });
}

const ContextMenu = forwardRef<HTMLButtonElement, ContextMenuProps>(function ContextMenu(
  { items, target, alignment, contentProps, ...triggerProps },
  ref,
) {
  const [open, setOpen] = useState(false);
  const ordinary = items.filter((item) => !item.destructive);
  const destructive = items.filter((item) => item.destructive);
  const hasItems = items.length > 0;
  const disabled = !hasItems || triggerProps.disabled === true;

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const commands = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role=menuitem]'),
    );
    if (!commands.length || !(event.target instanceof HTMLButtonElement)) return;
    const current = commands.indexOf(event.target);
    if (current === -1) return;
    event.preventDefault();
    let next = current;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = commands.length - 1;
    if (event.key === 'ArrowDown') next = (current + 1) % commands.length;
    if (event.key === 'ArrowUp') next = (current - 1 + commands.length) % commands.length;
    commands[next]?.focus();
  }

  return (
    <div
      className="chayns-context-menu__scope"
      onContextMenu={(event) => {
        if (!target || disabled || event.defaultPrevented) return;
        event.preventDefault();
        setOpen(true);
      }}
    >
      {target}
      <PopupRoot
        open={!disabled && open}
        onOpenChange={setOpen}
        focusMenu={focusFirstCommand}
        menuAlignment={alignment}
      >
        <Popup.Trigger asChild ref={ref}>
          <IconButton
            {...triggerProps}
            disabled={disabled}
            aria-haspopup="menu"
            icon="fa-ellipsis"
            variant="ghost"
          />
        </Popup.Trigger>
        <Popup.Content
          {...contentProps}
          className={['chayns-context-menu', contentProps?.className].filter(Boolean).join(' ')}
        >
          <div
            role="menu"
            aria-label={triggerProps['aria-label']}
            tabIndex={-1}
            onKeyDown={handleKeys}
          >
            {[...ordinary, ...destructive].map((item, index) => (
              <div role="none" key={item.id}>
                {ordinary.length > 0 && ordinary.length === index ? (
                  <div role="separator" className="chayns-context-menu__divider" />
                ) : null}
                <button
                  type="button"
                  tabIndex={-1}
                  role="menuitem"
                  onClick={item.onClick}
                  data-destructive={item.destructive ? true : undefined}
                  className="chayns-context-menu__item"
                >
                  <Icon icon={item.icon} />
                  <span>{item.text}</span>
                  {item.shortcut ? (
                    <kbd className="chayns-context-menu__shortcut">{item.shortcut}</kbd>
                  ) : null}
                </button>
              </div>
            ))}
          </div>
        </Popup.Content>
      </PopupRoot>
    </div>
  );
});
ContextMenu.displayName = 'ContextMenu';

export default ContextMenu;
