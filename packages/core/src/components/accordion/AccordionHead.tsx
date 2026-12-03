import { forwardRef, useLayoutEffect, useRef } from 'react';
import type { MouseEvent } from 'react';

import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import type { AccordionHeadProps } from './Accordion.types.js';
import { useAccordionItemContext } from './AccordionContext.js';

const AccordionHead = forwardRef<HTMLButtonElement, AccordionHeadProps>(function AccordionHead(
  { children, className, onClick, search, ...buttonProps },
  ref,
) {
  const { disabled, headerId, isOpen, onToggle, panelId } = useAccordionItemContext('Head');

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
      <span aria-hidden="true" className="chayns-accordion__chevron">
        <ButtonIcon icon="fa-chevron-right" />
      </span>
      {children}
    </button>
  );

  if (!search) return trigger;
  return (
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
        <ButtonIcon icon="fa-magnifying-glass" />
        <input {...search} disabled={!isOpen || search.disabled} type="search" />
      </div>
    </div>
  );
});

AccordionHead.displayName = 'Accordion.Head';

export default AccordionHead;
