import { forwardRef, useId, useState, version } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import Icon from '../icon/Icon.js';

export interface ActivityAction {
  id: string;
  label: string;
  /** Optional content disclosed below the completed step. */
  details?: ReactNode;
}

export interface ActivityDisclosureProps extends Omit<
  ComponentPropsWithoutRef<'button'>,
  'type' | 'children' | 'aria-expanded' | 'aria-controls' | 'dangerouslySetInnerHTML'
> {
  /** Completed steps, oldest first. */
  actions: readonly ActivityAction[];
  /** Localized count. */
  completedLabel: string;
  /** Optional localized duration displayed beside the count. */
  durationLabel?: string;
}

// React 18 drops boolean inert on native elements.
const inertProps = version.startsWith('18.')
  ? ({ inert: '' } as unknown as { inert: boolean })
  : { inert: true };

function Panel({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  return (
    <div id={id} className="chayns-activity__panel" aria-hidden={!open} {...(!open && inertProps)}>
      <div className="chayns-activity__clip">{children}</div>
    </div>
  );
}
Panel.displayName = 'Panel';

function Step({ action }: { action: ActivityAction }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const { label, details } = action;
  if (details == null || typeof details === 'boolean' || details === '') {
    return (
      <li>
        <span className="chayns-activity__step">{label}</span>
      </li>
    );
  }
  return (
    <li>
      <button
        type="button"
        className="chayns-activity__trigger"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <span>{label}</span>
        <Icon icon="fa-chevron-down" className="chayns-activity__chevron" />
      </button>
      <Panel id={id} open={open}>
        <div className="chayns-activity__details">{details}</div>
      </Panel>
    </li>
  );
}
Step.displayName = 'Step';

const ActivityDisclosure = forwardRef<HTMLButtonElement, ActivityDisclosureProps>(
  function ActivityDisclosure(
    { actions, completedLabel, durationLabel, className, onClick, ...props },
    ref,
  ) {
    const [open, setOpen] = useState(false);
    const panelId = useId();
    if (!actions.length) return null;
    if (
      new Set(actions.map((action) => action.id)).size !== actions.length ||
      actions.some((action) => !action.id.trim() || !action.label.trim()) ||
      !completedLabel?.trim()
    ) {
      throw new Error(
        'ActivityDisclosure requires unique, nonempty action IDs and nonempty labels.',
      );
    }
    return (
      <div className="chayns-activity">
        <button
          {...props}
          type="button"
          ref={ref}
          className={['chayns-activity__trigger', className].filter(Boolean).join(' ')}
          aria-controls={panelId}
          aria-expanded={open}
          onClick={(event) => {
            onClick?.(event);
            if (!event.defaultPrevented) setOpen(!open);
          }}
        >
          <Icon icon="fa-chevron-right" className="chayns-activity__chevron" />
          <span>
            {completedLabel}{' '}
            {durationLabel?.trim() && (
              <span className="chayns-activity__duration">· {durationLabel}</span>
            )}
          </span>
        </button>
        <Panel id={panelId} open={open}>
          <ol className="chayns-activity__history">
            {actions.map((action) => (
              <Step key={action.id} action={action} />
            ))}
          </ol>
        </Panel>
      </div>
    );
  },
);
ActivityDisclosure.displayName = 'ActivityDisclosure';
export default ActivityDisclosure;
