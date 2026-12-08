import { forwardRef } from 'react';

import type { IconButtonProps } from './IconButton.types.js';
import ButtonIcon from '../button/button-icon/ButtonIcon.js';

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    'aria-busy': ariaBusy,
    className,
    disabled,
    disableHoverLift = false,
    icon,
    isActive,
    loading = false,
    type = 'button',
    variant,
    ...buttonProps
  },
  ref,
) {
  if (isActive !== undefined && variant !== 'ghost') {
    throw new Error('IconButton: isActive is only supported for variant="ghost".');
  }
  const resolvedClassName = [
    'chayns-icon-button',
    disableHoverLift && 'chayns-button--no-hover-lift',
    `chayns-icon-button--${variant}`,
    loading ? 'chayns-icon-button--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      {...buttonProps}
      aria-busy={loading ? true : ariaBusy}
      aria-pressed={isActive ?? buttonProps['aria-pressed']}
      data-active={isActive ? true : undefined}
      className={resolvedClassName}
      disabled={loading || disabled}
      ref={ref}
      type={type}
    >
      <ButtonIcon icon={loading ? 'fa-spinner' : icon} />
    </button>
  );
});

IconButton.displayName = 'IconButton';

export default IconButton;
