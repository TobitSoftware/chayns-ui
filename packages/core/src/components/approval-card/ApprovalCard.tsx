import { forwardRef, useLayoutEffect, useRef } from 'react';

import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import Spinner from '../spinner/Spinner.js';
import type { ApprovalCardProps } from './ApprovalCard.types.js';

const ApprovalCard = forwardRef<HTMLDivElement, ApprovalCardProps>(function ApprovalCard(
  { action, state, title, origin, status, icon = 'fa-sparkles', children, className, ...rootProps },
  ref,
) {
  const hasActionFocus = useRef(false);
  const indicator = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = indicator.current;
    if (
      !node ||
      !hasActionFocus.current ||
      node.ownerDocument.activeElement !== node.ownerDocument.body
    )
      return;
    hasActionFocus.current = false;
    node.focus();
  }, [state, action]);

  return (
    <div
      {...rootProps}
      className={['chayns-approval-card', className].filter(Boolean).join(' ')}
      data-state={state}
      ref={ref}
    >
      <div className="chayns-approval-card__header">
        <span className="chayns-approval-card__icon">
          {state === 'running' ? <Spinner /> : <ButtonIcon icon={icon} />}
        </span>
        <div>
          <div className="chayns-approval-card__title">{title}</div>
          <div className="chayns-approval-card__origin">{origin}</div>
        </div>
        <div className="chayns-approval-card__status" role="status" tabIndex={-1} ref={indicator}>
          {status}
        </div>
      </div>
      <div className="chayns-approval-card__details">{children}</div>
      {action ? (
        <div
          className="chayns-approval-card__actions"
          onFocus={() => {
            hasActionFocus.current = true;
          }}
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
              hasActionFocus.current = false;
          }}
        >
          {action}
        </div>
      ) : null}
    </div>
  );
});
ApprovalCard.displayName = 'ApprovalCard';
export default ApprovalCard;
