import { forwardRef } from 'react';
import type { ComponentPropsWithRef } from 'react';

import ButtonIcon from '../button/button-icon/ButtonIcon.js';

export interface VerificationBadgeProps extends Omit<
  ComponentPropsWithRef<'span'>,
  'role' | 'children'
> {
  'aria-label': string;
}

const VerificationBadge = forwardRef<HTMLSpanElement, VerificationBadgeProps>(
  function VerificationBadge({ className, ...spanProps }, ref) {
    return (
      <span
        {...spanProps}
        className={['chayns-verification-badge', className].filter(Boolean).join(' ')}
        ref={ref}
        role="img"
      >
        <ButtonIcon icon="fa-check" />
      </span>
    );
  },
);
VerificationBadge.displayName = 'VerificationBadge';

export default VerificationBadge;
