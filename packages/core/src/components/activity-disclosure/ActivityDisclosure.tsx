import { forwardRef, useId, useState, useSyncExternalStore } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import Icon from '../icon/Icon.js';
import ActivityLabel from './ActivityLabel.js';
import ActivityStars from './ActivityStars.js';

export interface ActivityAction {
  id: string;
  label: string;
}

export interface ActivityDisclosureProps extends Omit<
  ComponentPropsWithoutRef<'button'>,
  'type' | 'children' | 'aria-expanded' | 'aria-controls' | 'dangerouslySetInnerHTML'
> {
  /** Oldest first. The last entry is current while running. */
  actions: readonly ActivityAction[];
  /** Localized summary including the count. Its presence completes the sequence. */
  completedLabel?: string;
}

const motion = '(prefers-reduced-motion: reduce)';
function subscribe(notify: () => void) {
  const media = window.matchMedia(motion);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}
const prefersReducedMotion = () => window.matchMedia(motion).matches;
const serverSnapshot = () => true;

const ActivityDisclosure = forwardRef<HTMLButtonElement, ActivityDisclosureProps>(
  function ActivityDisclosure(
    { actions, completedLabel, className, disabled, onClick, ...props },
    ref,
  ) {
    const [expanded, setExpanded] = useState(false);
    const reduced = useSyncExternalStore(subscribe, prefersReducedMotion, serverSnapshot);
    const panelId = useId();
    const last = actions.at(-1);
    if (!last) return null;
    if (
      new Set(actions.map((action) => action.id)).size !== actions.length ||
      actions.some((action) => !action.id.trim() || !action.label.trim()) ||
      completedLabel?.trim() === ''
    ) {
      throw new Error(
        'ActivityDisclosure requires unique, nonempty action IDs and nonempty labels.',
      );
    }
    const complete = completedLabel !== undefined;
    const text = completedLabel ?? last.label;
    const history = complete ? actions : actions.slice(0, -1);
    const available = history.length > 0;
    const open = available && expanded;
    return (
      <div className="chayns-activity">
        <button
          {...props}
          type="button"
          ref={ref}
          disabled={!available || disabled}
          className={['chayns-activity__trigger', className].filter(Boolean).join(' ')}
          aria-label={props['aria-label'] ?? text}
          aria-controls={available ? panelId : undefined}
          aria-expanded={available ? open : undefined}
          onClick={(event) => {
            onClick?.(event);
            if (!event.defaultPrevented) setExpanded(!open);
          }}
        >
          <ActivityStars running={!complete && !reduced} />
          <ActivityLabel
            text={text}
            identity={complete ? 'done' : 'action:' + last.id}
            complete={complete}
            reduced={reduced}
          />
          {available && <Icon icon="fa-chevron-down" className="chayns-activity__chevron" />}
        </button>
        <span role="status" aria-atomic="true" className="chayns-activity__status">
          {text}
        </span>
        <div id={panelId} className="chayns-activity__panel" aria-hidden={!open}>
          <div className="chayns-activity__clip">
            <ol className="chayns-activity__history">
              {history.map((action) => (
                <li key={action.id}>
                  <span>{action.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    );
  },
);
ActivityDisclosure.displayName = 'ActivityDisclosure';
export default ActivityDisclosure;
