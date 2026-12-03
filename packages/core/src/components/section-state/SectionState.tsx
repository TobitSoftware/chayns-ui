import { forwardRef } from 'react';
import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import type { ButtonIcon as IconName } from '../button/Button.types.js';
import Spinner from '../spinner/Spinner.js';
import type { SectionStateProps, SectionStatus } from './SectionState.types.js';

const icons: Record<Exclude<SectionStatus, 'loading'>, IconName> = {
  empty: 'fa-inbox',
  error: 'fa-triangle-exclamation',
  partial: 'fa-triangle-exclamation',
  offline: 'fa-cloud-slash',
};

const SectionState = forwardRef<HTMLDivElement, SectionStateProps>(function SectionState(
  { state, title, action, children, className, role, ...rootProps },
  ref,
) {
  const loading = state === 'loading';
  const compact = state === 'partial' || state === 'offline';

  return (
    <div
      {...rootProps}
      className={['chayns-section-state', className].filter(Boolean).join(' ')}
      data-state={state}
      data-compact={compact || undefined}
      ref={ref}
      role={role ?? (loading ? 'status' : 'note')}
    >
      <div className="chayns-section-state__heading">
        {loading ? (
          <Spinner />
        ) : (
          <span className="chayns-section-state__icon">
            <ButtonIcon icon={icons[state]} />
          </span>
        )}
        <strong>{title}</strong>
      </div>
      {children != null ? <div className="chayns-section-state__body">{children}</div> : null}
      {action != null ? <div className="chayns-section-state__action">{action}</div> : null}
    </div>
  );
});
SectionState.displayName = 'SectionState';

export default SectionState;
