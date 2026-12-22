import { forwardRef, useSyncExternalStore } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { hasText, useDevWarning } from '../../utils/dev-warning.js';
import ActivityLabel from './ActivityLabel.js';
import ActivityStars from './ActivityStars.js';

export interface ActivityStatusProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'role' | 'aria-atomic' | 'children' | 'dangerouslySetInnerHTML'
> {
  /** Stable identity and localized text of the current step. */
  action: { id: string; label: string };
}

const motion = '(prefers-reduced-motion: reduce)';
function subscribe(notify: () => void) {
  const media = window.matchMedia(motion);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}
const prefersReducedMotion = () => window.matchMedia(motion).matches;
const serverSnapshot = () => true;

const ActivityStatus = forwardRef<HTMLDivElement, ActivityStatusProps>(function ActivityStatus(
  { action, className, ...props },
  ref,
) {
  const reduced = useSyncExternalStore(subscribe, prefersReducedMotion, serverSnapshot);
  // Labels are runtime data. Keep the activity visible until a missing text arrives.
  const label = hasText(action.label) ? action.label : '';
  const identity = hasText(action.id) ? action.id : label;
  useDevWarning(
    !hasText(action.id) || !label,
    'ActivityStatus requires a nonempty action ID and label.',
  );
  return (
    <div
      {...props}
      ref={ref}
      role="status"
      aria-atomic="true"
      className={['chayns-activity-status', className].filter(Boolean).join(' ')}
    >
      <ActivityStars running={!reduced} />
      <ActivityLabel text={label} identity={identity} reduced={reduced} />
      <span className="chayns-activity__status">{label}</span>
    </div>
  );
});
ActivityStatus.displayName = 'ActivityStatus';
export default ActivityStatus;
