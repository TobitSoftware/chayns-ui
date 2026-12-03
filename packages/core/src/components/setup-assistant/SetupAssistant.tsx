import { forwardRef, useLayoutEffect, useRef } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import Button from '../button/Button.js';
import ButtonIcon from '../button/button-icon/ButtonIcon.js';

export interface SetupStep {
  id: string;
  label: string;
  completed: boolean;
}

export interface SetupAssistantProps extends ComponentPropsWithRef<'div'> {
  steps: readonly SetupStep[];
  currentId: string;
  heading: string;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  backLabel?: string;
  advance?: { label: string; onClick: () => void; disabled?: boolean };
  onStepChange: (id: string) => void;
  children: ReactNode;
}

const SetupAssistant = forwardRef<HTMLDivElement, SetupAssistantProps>(function SetupAssistant(
  {
    steps,
    currentId,
    heading,
    headingLevel = 3,
    backLabel,
    advance,
    onStepChange,
    children,
    className,
    ...rootProps
  },
  ref,
) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const localNavigation = useRef<{ id: string; origin: Element | null } | null>(null);
  const active = steps.findIndex(({ id }) => id === currentId);
  const previous = active > 0 ? steps[active - 1] : undefined;
  const Heading = `h${headingLevel}` as const;

  useLayoutEffect(() => {
    if (localNavigation.current === null || localNavigation.current.id === currentId) return;
    const doc = titleRef.current?.ownerDocument;
    if (
      doc &&
      (doc.activeElement === doc.body || doc.activeElement === localNavigation.current.origin)
    ) {
      titleRef.current?.focus();
    }
    localNavigation.current = null;
  }, [currentId]);

  function navigate(id: string) {
    localNavigation.current = { id: currentId, origin: document.activeElement };
    onStepChange(id);
  }

  return (
    <div
      {...rootProps}
      className={['chayns-setup-assistant', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      <ol className="chayns-setup-assistant__steps">
        {steps.map(({ id, label, completed }, index) => {
          const current = currentId === id;
          const state = current ? 'current' : completed ? 'completed' : 'upcoming';
          const content = (
            <>
              <span className="chayns-setup-assistant__marker" aria-hidden="true">
                {state === 'completed' ? <ButtonIcon icon="fa-check" /> : index + 1}
              </span>
              <span>{label}</span>
            </>
          );
          return (
            <li key={id} data-state={state} aria-current={current ? 'step' : undefined}>
              {state === 'completed' ? (
                <button
                  type="button"
                  className="chayns-setup-assistant__step"
                  onClick={() => navigate(id)}
                >
                  {content}
                </button>
              ) : (
                <span className="chayns-setup-assistant__step">{content}</span>
              )}
            </li>
          );
        })}
      </ol>
      <Heading ref={titleRef} tabIndex={-1} className="chayns-setup-assistant__heading">
        {heading}
      </Heading>
      <div className="chayns-setup-assistant__content">{children}</div>
      {advance || (backLabel && previous?.completed) ? (
        <div className="chayns-setup-assistant__actions">
          {backLabel && previous?.completed ? (
            <Button variant="ghost" onClick={() => navigate(previous.id)}>
              {backLabel}
            </Button>
          ) : null}
          {advance ? (
            <Button
              variant="primary"
              disabled={advance.disabled}
              onClick={() => {
                localNavigation.current = { id: currentId, origin: document.activeElement };
                advance.onClick();
              }}
            >
              {advance.label}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});
SetupAssistant.displayName = 'SetupAssistant';

export default SetupAssistant;
