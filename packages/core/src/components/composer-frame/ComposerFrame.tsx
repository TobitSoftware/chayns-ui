import { forwardRef } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import Icon from '../icon/Icon.js';

export interface ComposerFrameProps extends ComponentPropsWithRef<'div'> {
  heading: string;
  status?: string;
  fields?: ReactNode;
  beforeContent?: ReactNode;
  edgeContent?: ReactNode;
  footerLeading?: ReactNode;
  actions?: ReactNode;
}

const ComposerFrame = forwardRef<HTMLDivElement, ComposerFrameProps>(function ComposerFrame(
  {
    heading,
    status,
    fields,
    beforeContent,
    edgeContent,
    footerLeading,
    actions,
    children,
    className,
    ...rootProps
  },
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
          <Icon icon="fa-pen-to-square" interactive={false} /> {heading}
        </span>
        <span className="chayns-composer-frame__status" role="status">
          {status}
        </span>
      </div>
      {fields}
      <div className="chayns-composer-frame__body">
        {beforeContent}
        {edgeContent != null ? (
          <div className="chayns-composer-frame__content">{edgeContent}</div>
        ) : null}
        {children}
      </div>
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
