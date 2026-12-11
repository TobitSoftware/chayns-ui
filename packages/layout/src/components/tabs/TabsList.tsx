import { forwardRef, useRef } from 'react';

import { useTabs } from './TabsContext.js';
import type { TabsListProps } from './Tabs.types.js';
import useElementRef from './hooks/useElementRef.js';
import useUnderlineIndicator from './hooks/useUnderlineIndicator.js';
import useTabsDrag from './hooks/useTabsDrag.js';

const List = forwardRef<HTMLDivElement, TabsListProps>(function List(
  {
    children,
    className,
    onPointerDown,
    onDragStart,
    onDragOver,
    onDragLeave,
    onDragEnd,
    onDrop,
    ...props
  },
  ref,
) {
  const tabs = useTabs('List');
  const [element, setElement] = useElementRef(ref);
  const indicator = useRef<HTMLSpanElement | null>(null);
  const marker = useRef<HTMLSpanElement | null>(null);
  const drag = useTabsDrag(element, marker, tabs);
  useUnderlineIndicator(element, indicator, tabs);
  return (
    // The active tab, not the tablist container, owns roving keyboard focus.
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus
    <div
      {...props}
      className={['chayns-tabs__list', className].filter(Boolean).join(' ')}
      ref={setElement}
      role="tablist"
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (!event.defaultPrevented) drag.pointerDown(event);
      }}
      onDragStart={(event) => {
        onDragStart?.(event);
        if (!event.defaultPrevented) drag.dragStart(event);
      }}
      onDragOver={(event) => {
        onDragOver?.(event);
        if (!event.defaultPrevented) drag.dragOver(event);
      }}
      onDragEnd={(event) => {
        onDragEnd?.(event);
        drag.clear();
      }}
      onDragLeave={(event) => {
        onDragLeave?.(event);
        drag.dragLeave(event);
      }}
      onDrop={(event) => {
        onDrop?.(event);
        drag.drop(event);
      }}
    >
      {children}
      {tabs.reorder ? (
        <span aria-hidden="true" className="chayns-tabs__reorder-marker" hidden ref={marker} />
      ) : null}
      {tabs.appearance === 'underline' ? (
        <span aria-hidden="true" className="chayns-tabs__indicator" ref={indicator} />
      ) : null}
    </div>
  );
});
List.displayName = 'Tabs.List';
export default List;
