import { useAccordionReorder } from './useAccordionReorder.js';
import { forwardRef, useCallback, useMemo, useState } from 'react';

import { AccordionGroupContext } from '../accordion/AccordionContext.js';
import type { AccordionGroupContextValue } from '../accordion/AccordionContext.js';
import type { AccordionGroupProps } from '../accordion/Accordion.types.js';

const AccordionGroup = forwardRef<HTMLDivElement, AccordionGroupProps>(function AccordionGroup(
  { children, className, reorder, defaultOpenId = null, onOpenChange, openId, ...rootProps },
  ref,
) {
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

  const { grip, feedback } = useAccordionReorder(reorder);
  const contextValue = useMemo<AccordionGroupContextValue>(
    () => ({ isOpen, toggle, grip }),
    [isOpen, toggle, grip],
  );

  const rootClassName = ['chayns-accordion-group', className].filter(Boolean).join(' ');

  return (
    <AccordionGroupContext.Provider value={contextValue}>
      <div {...rootProps} className={rootClassName} ref={ref}>
        {children}
        {feedback}
      </div>
    </AccordionGroupContext.Provider>
  );
});

AccordionGroup.displayName = 'AccordionGroup';

export default AccordionGroup;
