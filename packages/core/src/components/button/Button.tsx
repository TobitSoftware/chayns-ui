import { forwardRef } from 'react';

import type { ButtonProps } from './Button.types.js';
import ButtonIcon from './button-icon/ButtonIcon.js';

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    'aria-busy': ariaBusy,
    children,
    className,
    disabled,
    disableHoverLift = false,
    icon,
    isActive,
    loading = false,
    radius = 'pill',
    type = 'button',
    variant,
    ...buttonProps
  },
  ref,
) {
  if (isActive !== undefined && variant !== 'ghost') {
    throw new Error('Button: isActive is only supported for variant="ghost".');
  }
  const resolvedClassName = [
    'chayns-button',
    disableHoverLift && 'chayns-button--no-hover-lift',
    `chayns-button--${variant}`,
    radius !== 'pill' && `chayns-button--radius-${radius}`,
    loading ? 'chayns-button--loading' : '',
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
      {loading ? <ButtonIcon icon="fa-spinner" /> : icon ? <ButtonIcon icon={icon} /> : null}
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
