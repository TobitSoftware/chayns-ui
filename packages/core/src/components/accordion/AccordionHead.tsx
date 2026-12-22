import { forwardRef, useLayoutEffect, useRef } from 'react';
import type { MouseEvent } from 'react';

import Icon from '../icon/Icon.js';
import type { AccordionHeadProps } from './Accordion.types.js';
import { useAccordionItemContext } from './AccordionContext.js';

const AccordionHead = forwardRef<HTMLButtonElement, AccordionHeadProps>(function AccordionHead(
  { actions, add, children, className, dragHandle: customHandle, onClick, search, ...buttonProps },
  ref,
) {
  const { disabled, grip, headerId, isOpen, onToggle, panelId } = useAccordionItemContext('Head');
  const dragHandle = grip === null ? undefined : (grip ?? customHandle);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (!event.defaultPrevented) onToggle();
  }

  const searchRoot = useRef<HTMLDivElement>(null);
  const searchHadFocus = useRef(false);

  useLayoutEffect(() => {
    if (isOpen || !searchHadFocus.current) return;
    const active = document.activeElement;
    if (active === document.body || searchRoot.current?.contains(active)) {
      document.getElementById(headerId)?.focus();
    }
    searchHadFocus.current = false;
  }, [headerId, isOpen]);

  const trigger = (
    <button
      {...buttonProps}
      aria-controls={panelId}
      aria-expanded={isOpen}
      className={['chayns-accordion__header', className].filter(Boolean).join(' ')}
      disabled={disabled}
      id={headerId}
      onClick={handleClick}
      ref={ref}
      type="button"
    >
      <span
        aria-hidden="true"
        className="chayns-accordion__chevron"
        data-add={add ? true : undefined}
      >
        <Icon icon={add ? 'fa-plus' : 'fa-chevron-right'} />
      </span>
      {children}
    </button>
  );

  const header = search ? (
    <div className="chayns-accordion__search-header">
      {trigger}
      <div
        aria-hidden={!isOpen}
        className="chayns-accordion__search"
        inert={!isOpen}
        onBlur={(event) => {
          if (event.relatedTarget) searchHadFocus.current = false;
        }}
        onFocus={() => {
          searchHadFocus.current = true;
        }}
        ref={searchRoot}
      >
        <Icon icon="fa-magnifying-glass" interactive={false} />
        <input {...search} disabled={!isOpen || search.disabled} type="search" />
      </div>
    </div>
  ) : (
    trigger
  );

  return (
    <>
      {header}
      {!disabled && (actions || dragHandle) ? (
        <HeadActions actions={actions} dragHandle={dragHandle} />
      ) : null}
    </>
  );
});

function HeadActions({
  actions,
  dragHandle,
}: {
  actions: AccordionHeadProps['actions'];
  dragHandle: AccordionHeadProps['dragHandle'];
}) {
  const strip = useRef<HTMLDivElement>(null);

  // Custom controls can change width independently of the disclosure.
  useLayoutEffect(() => {
    const node = strip.current;
    const root = node?.parentElement;
    if (!node || !root || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      const width = `${node.offsetWidth}px`;
      if (root.style.getPropertyValue('--chayns-accordion-actions-width') !== width) {
        root.style.setProperty('--chayns-accordion-actions-width', width);
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node, { box: 'border-box' });
    return () => {
      observer.disconnect();
      root.style.removeProperty('--chayns-accordion-actions-width');
    };
  }, []);

  return (
    <div className="chayns-accordion__actions" ref={strip}>
      {actions}
      {dragHandle && (
        <button
          {...dragHandle}
          type="button"
          className={['chayns-icon-button', 'chayns-accordion__grip', dragHandle.className]
            .filter(Boolean)
            .join(' ')}
        >
          <Icon icon="fa-grip-dots-vertical" />
        </button>
      )}
    </div>
  );
}

HeadActions.displayName = 'AccordionHeadActions';
AccordionHead.displayName = 'Accordion.Head';

export default AccordionHead;
