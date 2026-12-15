import { Component, forwardRef, useId, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';

import Button from '../button/Button.js';
import Icon from '../icon/Icon.js';
import PopupList from '../popup/PopupList.js';
import type { SplitButtonProps } from './SplitButton.types.js';

interface CollapseFocusProps {
  children: ReactNode;
  collapsed: boolean;
  disabled: boolean;
  onCollapseFocusFallback: (() => void) | undefined;
  primaryRef: RefObject<HTMLButtonElement | null>;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

class CollapseFocus extends Component<CollapseFocusProps> {
  // Capture portal focus before React removes the menu and its trigger.
  override getSnapshotBeforeUpdate(previous: CollapseFocusProps) {
    if (previous.collapsed || !this.props.collapsed) return false;
    const active = document.activeElement;
    const trigger = this.props.triggerRef.current;
    const menuId = trigger?.getAttribute('aria-controls');
    const menu = menuId ? document.getElementById(menuId) : null;
    return active === trigger || Boolean(active && menu?.contains(active));
  }

  override componentDidUpdate(
    _previous: CollapseFocusProps,
    _state: unknown,
    restoreFocus: boolean,
  ) {
    if (!restoreFocus) return;
    if (this.props.disabled) this.props.onCollapseFocusFallback?.();
    else this.props.primaryRef.current?.focus();
  }

  override render() {
    return this.props.children;
  }
}

const SplitButton = forwardRef<HTMLDivElement, SplitButtonProps>(function SplitButton(
  {
    children,
    className,
    collapsed = false,
    disabled,
    disableHoverLift = false,
    icon,
    items,
    onClick,
    onCollapseFocusFallback,
    variant,
    ...containerProps
  },
  ref,
) {
  const labelId = useId();
  const primaryRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  if (collapsed && !icon) {
    throw new Error('SplitButton requires an icon when collapsed.');
  }

  return (
    <CollapseFocus
      collapsed={collapsed}
      disabled={disabled ?? false}
      onCollapseFocusFallback={onCollapseFocusFallback}
      primaryRef={primaryRef}
      triggerRef={triggerRef}
    >
      <div
        {...containerProps}
        className={['chayns-split-button', collapsed && 'chayns-split-button--collapsed', className]
          .filter(Boolean)
          .join(' ')}
        ref={ref}
      >
        <Button
          aria-labelledby={labelId}
          className="chayns-split-button__primary"
          disabled={disabled}
          disableHoverLift={disableHoverLift}
          {...(icon ? { icon } : {})}
          onClick={onClick}
          ref={primaryRef}
          variant={variant}
        >
          <span className="chayns-split-button__label" id={labelId}>
            {children}
          </span>
        </Button>
        {!collapsed ? (
          <PopupList
            items={items}
            trigger={
              <button
                aria-labelledby={labelId}
                aria-haspopup="menu"
                className={[
                  'chayns-button',
                  'chayns-split-button__trigger',
                  `chayns-button--${variant}`,
                  disableHoverLift && 'chayns-button--no-hover-lift',
                ]
                  .filter(Boolean)
                  .join(' ')}
                {...(disabled ? { disabled: true } : {})}
                ref={triggerRef}
                type="button"
              >
                <span aria-hidden="true" className="chayns-split-button__chevron">
                  <Icon icon="fa-chevron-down" />
                </span>
              </button>
            }
          />
        ) : null}
      </div>
    </CollapseFocus>
  );
});

SplitButton.displayName = 'SplitButton';

export default SplitButton;
