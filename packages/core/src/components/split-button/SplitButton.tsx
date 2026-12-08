import { forwardRef, useId } from 'react';

import Button from '../button/Button.js';
import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import PopupList from '../popup/PopupList.js';
import type { SplitButtonProps } from './SplitButton.types.js';

const SplitButton = forwardRef<HTMLDivElement, SplitButtonProps>(function SplitButton(
  {
    children,
    className,
    disabled,
    disableHoverLift = false,
    icon,
    items,
    onClick,
    variant,
    ...containerProps
  },
  ref,
) {
  const labelId = useId();

  return (
    <div
      {...containerProps}
      className={['chayns-split-button', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      <Button
        aria-labelledby={labelId}
        className="chayns-split-button__primary"
        disabled={disabled}
        disableHoverLift={disableHoverLift}
        {...(icon ? { icon } : {})}
        onClick={onClick}
        variant={variant}
      >
        <span id={labelId}>{children}</span>
      </Button>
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
            type="button"
          >
            <span aria-hidden="true" className="chayns-split-button__chevron">
              <ButtonIcon icon="fa-chevron-down" />
            </span>
          </button>
        }
      />
    </div>
  );
});

SplitButton.displayName = 'SplitButton';

export default SplitButton;
