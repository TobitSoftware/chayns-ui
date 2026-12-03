import { forwardRef } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import ButtonIcon from '../button/button-icon/ButtonIcon.js';

export interface ComposerFrameProps extends ComponentPropsWithRef<'div'> {
  heading: string;
  status?: string;
  footerLeading?: ReactNode;
  actions?: ReactNode;
}

const ComposerFrame = forwardRef<HTMLDivElement, ComposerFrameProps>(function ComposerFrame(
  { heading, status, footerLeading, actions, children, className, ...rootProps },
  ref,
) {
  return (
    <div
      {...rootProps}
      ref={ref}
      className={['chayns-composer-frame', className].filter(Boolean).join(' ')}
    >
      <div className="chayns-composer-frame__header">
        <span className="chayns-composer-frame__heading" role="heading" aria-level={3}>
          <ButtonIcon icon="fa-pen-to-square" /> {heading}
        </span>
        <span className="chayns-composer-frame__status" role="status">
          {status}
        </span>
      </div>
      <div className="chayns-composer-frame__body">{children}</div>
      {footerLeading || actions ? (
        <div className="chayns-composer-frame__footer">
          {footerLeading}
          <div className="chayns-composer-frame__actions">{actions}</div>
        </div>
      ) : null}
    </div>
  );
});
ComposerFrame.displayName = 'ComposerFrame';

export default ComposerFrame;
