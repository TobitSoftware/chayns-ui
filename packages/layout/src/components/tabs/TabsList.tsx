import { forwardRef, useId, useRef } from 'react';

import { useTabs } from './TabsContext.js';
import type { TabsListProps } from './Tabs.types.js';
import TabsIcon from './tabs-icon/TabsIcon.js';
import useElementRef from './hooks/useElementRef.js';
import useUnderlineIndicator from './hooks/useUnderlineIndicator.js';
import useTabsDrag from './hooks/useTabsDrag.js';
import useTabsScroll from './hooks/useTabsScroll.js';

const List = forwardRef<HTMLDivElement, TabsListProps>(function List(
  {
    children,
    className,
    scrollLeftLabel,
    scrollRightLabel,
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
  if (
    typeof scrollLeftLabel !== 'string' ||
    !scrollLeftLabel.trim() ||
    typeof scrollRightLabel !== 'string' ||
    !scrollRightLabel.trim()
  ) {
    throw new Error('Tabs.List requires non-empty scrollLeftLabel and scrollRightLabel.');
  }
  const generatedId = useId();
  const listId = props.id ?? generatedId;
  const shell = useRef<HTMLDivElement | null>(null);
  const [element, setElement] = useElementRef(ref);
  const left = useRef<HTMLButtonElement | null>(null);
  const right = useRef<HTMLButtonElement | null>(null);
  const leftSlot = useRef<HTMLDivElement | null>(null);
  const indicator = useRef<HTMLSpanElement | null>(null);
  const marker = useRef<HTMLSpanElement | null>(null);
  const drag = useTabsDrag(element, marker, tabs);
  const scroll = useTabsScroll(shell, element, leftSlot, left, right, tabs);
  useUnderlineIndicator(element, indicator, tabs);
  return (
    <div className="chayns-tabs__list-shell" ref={shell}>
      <div
        className={`chayns-tabs__scroll-slot${scroll.left ? ' chayns-tabs__scroll-slot--visible' : ''}`}
        ref={leftSlot}
      >
        <button
          aria-controls={listId}
          aria-label={scrollLeftLabel}
          className="chayns-tabs__scroll"
          hidden={!scroll.left}
          onClick={() => scroll.move(-1)}
          ref={left}
          type="button"
        >
          <TabsIcon icon="fa-chevron-left" />
        </button>
      </div>
      <div
        {...props}
        className={[
          'chayns-tabs__list',
          scroll.firstVisibleSelected && 'chayns-tabs__list--first-visible-selected',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        id={listId}
        ref={setElement}
        role="tablist"
        tabIndex={props.tabIndex ?? -1}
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
      <div
        className={`chayns-tabs__scroll-slot${scroll.right ? ' chayns-tabs__scroll-slot--visible' : ''}`}
      >
        <button
          aria-controls={listId}
          aria-label={scrollRightLabel}
          className="chayns-tabs__scroll"
          hidden={!scroll.right}
          onClick={() => scroll.move(1)}
          ref={right}
          type="button"
        >
          <TabsIcon icon="fa-chevron-right" />
        </button>
      </div>
    </div>
  );
});
List.displayName = 'Tabs.List';
export default List;
