import { forwardRef, useLayoutEffect, useRef } from 'react';
import type { MouseEvent } from 'react';

import Icon from '../icon/Icon.js';
import type { AccordionHeadProps } from './Accordion.types.js';
import { useAccordionItemContext } from './AccordionContext.js';

const AccordionHead = forwardRef<HTMLButtonElement, AccordionHeadProps>(function AccordionHead(
  { actions, add, children, className, dragHandle: _dragHandle, onClick, search, ...buttonProps },
  ref,
) {
  // The root resolves custom and group handles before choosing the layout.
  void _dragHandle;
  const { disabled, grip, hasActions, headerId, isOpen, onToggle, panelId } =
    useAccordionItemContext('Head');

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
      {hasActions ? <HeadActions actions={actions} dragHandle={grip} /> : null}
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

  // Mirror only this strip's state. The panel may contain another accordion,
  // and a menu can move focus to a portal while its trigger stays expanded.
  useLayoutEffect(() => {
    const node = strip.current;
    const root = node?.parentElement;
    if (!node || !root) return;
    const sync = () => {
      root.toggleAttribute(
        'data-actions-active',
        node.matches(':hover, :focus-within') || !!node.querySelector('[aria-expanded="true"]'),
      );
    };
    const events = ['mouseenter', 'mouseleave', 'focusin', 'focusout'];
    for (const event of events) node.addEventListener(event, sync);
    const observer = new MutationObserver(sync);
    observer.observe(node, { subtree: true, childList: true, attributeFilter: ['aria-expanded'] });
    sync();
    return () => {
      observer.disconnect();
      for (const event of events) node.removeEventListener(event, sync);
      root.removeAttribute('data-actions-active');
    };
  }, []);

  // Custom controls can change width independently of the disclosure.
  useLayoutEffect(() => {
    const node = strip.current;
    const root = node?.parentElement;
    if (!node || !root || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      // Keep fractional border-box widths at the reflow threshold.
      const width = getComputedStyle(node).width;
      if (root.style.getPropertyValue('--chayns-accordion-actions-width') !== width) {
        root.style.setProperty('--chayns-accordion-actions-width', width);
      }
    };
    measure();
    // Reflow can resize both the strip and an observed parent panel.
    // Keep the initial layout synchronous and later writes out of observer delivery.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    observer.observe(node, { box: 'border-box' });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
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
