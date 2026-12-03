import { forwardRef, useCallback, useMemo, useState } from 'react';

import { useAccordionMotion } from '../accordion/hooks/useAccordionMotion.js';
import { AccordionGroupContext } from '../accordion/AccordionContext.js';
import type { AccordionGroupContextValue } from '../accordion/AccordionContext.js';
import type { AccordionGroupProps } from '../accordion/Accordion.types.js';

const AccordionGroup = forwardRef<HTMLDivElement, AccordionGroupProps>(function AccordionGroup(
  { children, className, defaultOpenId = null, onOpenChange, openId, ...rootProps },
  ref,
) {
  const motionRef = useAccordionMotion(true, ref, true);
  const [uncontrolledOpenId, setUncontrolledOpenId] = useState<string | null>(defaultOpenId);

  const isControlled = openId !== undefined;
  const currentOpenId = isControlled ? openId : uncontrolledOpenId;

  const isOpen = useCallback((id: string) => currentOpenId === id, [currentOpenId]);

  const toggle = useCallback(
    (id: string) => {
      const nextOpenId = currentOpenId === id ? null : id;
      if (!isControlled) setUncontrolledOpenId(nextOpenId);
      onOpenChange?.(nextOpenId);
    },
    [currentOpenId, isControlled, onOpenChange],
  );

  const contextValue = useMemo<AccordionGroupContextValue>(
    () => ({ isOpen, toggle }),
    [isOpen, toggle],
  );

  const rootClassName = ['chayns-accordion-group', className].filter(Boolean).join(' ');

  return (
    <AccordionGroupContext.Provider value={contextValue}>
      <div {...rootProps} className={rootClassName} ref={motionRef}>
        {children}
      </div>
    </AccordionGroupContext.Provider>
  );
});

AccordionGroup.displayName = 'AccordionGroup';

export default AccordionGroup;
