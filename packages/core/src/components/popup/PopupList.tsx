import { useCallback, useRef, type KeyboardEvent } from 'react';

import Icon from '../icon/Icon.js';
import Popup, { PopupContextualTrigger } from './Popup.js';
import type { PopupListProps } from './Popup.types.js';

const PopupList = ({
  className,
  items,
  trigger,
  contextual,
  longPress,
  menuLabel,
}: PopupListProps) => {
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleMenuRef = useCallback((element: HTMLDivElement | null) => {
    element?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus();
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = itemRefs.current.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0 || items.length === 0) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = (index + direction + items.length) % items.length;
      itemRefs.current[nextIndex]?.focus();
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      itemRefs.current[event.key === 'Home' ? 0 : items.length - 1]?.focus();
    }
  };

  return (
    <Popup>
      {contextual ? (
        <PopupContextualTrigger enabled={items.length > 0} longPress={longPress ?? false}>
          {trigger}
        </PopupContextualTrigger>
      ) : (
        <Popup.Trigger asChild>{trigger}</Popup.Trigger>
      )}
      <Popup.Content className={className}>
        <div
          aria-label={menuLabel}
          onKeyDown={handleKeyDown}
          ref={handleMenuRef}
          role="menu"
          tabIndex={-1}
        >
          {items.map((item, index) => (
            <button
              className="chayns-popup-list__item"
              key={`${item.text}-${index}`}
              onClick={item.onClick}
              ref={(element) => {
                itemRefs.current[index] = element;
              }}
              role="menuitem"
              tabIndex={-1}
              type="button"
            >
              <Icon icon={item.icon} />
              <span>{item.text}</span>
            </button>
          ))}
        </div>
      </Popup.Content>
    </Popup>
  );
};

PopupList.displayName = 'PopupList';

export default PopupList;
