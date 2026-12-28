import List from './TabsList.js';
import Panel from './TabsPanel.js';
import { TabsContext, useTabs } from './TabsContext.js';
import useElementRef from './hooks/useElementRef.js';
import TabsIcon from './tabs-icon/TabsIcon.js';
import useTabsReorder from './hooks/useTabsReorder.js';
import { PopupList } from '@chayns-ui/core';
import type { PopupListItem } from '@chayns-ui/core';
import { forwardRef, useCallback, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { TabsAddProps, TabsProps, TabsTabProps } from './Tabs.types.js';

const Tab = forwardRef<HTMLButtonElement, TabsTabProps>(function Tab(
  { children, className, icon, onAuxClick, onKeyDown, onRemove, onClick, value, ...props },
  ref,
) {
  const tabs = useTabs('Tab');
  const selected = tabs.value === value;
  const tabId = `${tabs.baseId}-tab-${value}`;
  const panelId = `${tabs.baseId}-panel-${value}`;
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    if (
      tabs.reorder &&
      event.altKey &&
      event.shiftKey &&
      (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
    ) {
      event.preventDefault();
      const index = tabs.orderedTabs().findIndex(([entry]) => entry === value);
      tabs.reorder(value, index + (event.key === 'ArrowLeft' ? -1 : 1), 'keyboard');
      return;
    }
    if ((event.key === 'Delete' || event.key === 'Backspace') && onRemove) {
      event.preventDefault();
      onRemove(value);
      return;
    }
    const values = [...tabs.tabs.entries()]
      .filter(([, element]) => !element.disabled)
      .sort(([, first], [, second]) =>
        first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      )
      .map(([tabValue]) => tabValue);
    const index = values.indexOf(value);
    let nextIndex = -1;
    if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = values.length - 1;
    else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % values.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + values.length) % values.length;
    }
    if (nextIndex >= 0) {
      event.preventDefault();
      const next = values[nextIndex];
      if (next !== undefined) {
        tabs.select(next);
        tabs.tabs.get(next)?.focus();
      }
    }
  }
  const register = tabs.register;
  const notify = tabs.notify;
  const [, setElement] = useElementRef(ref);
  const setRef = useCallback(
    (node: HTMLButtonElement | null) => {
      register(value, node);
      setElement(node);
    },
    [register, setElement, value],
  );
  useLayoutEffect(() => notify(), [notify, props.disabled]);
  const index = tabs.positions.get(value) ?? -1;
  const movable = !!tabs.reorder && !props.disabled && tabs.positions.size > 1 && index >= 0;
  const describedBy =
    [props['aria-describedby'], movable ? `${tabs.baseId}-reorder-instructions` : undefined]
      .filter(Boolean)
      .join(' ') || undefined;
  const button = (
    <button
      {...props}
      aria-describedby={describedBy}
      aria-controls={panelId}
      aria-selected={selected}
      className={['chayns-tabs__tab', selected && 'chayns-tabs__tab--active', className]
        .filter(Boolean)
        .join(' ')}
      id={tabId}
      draggable={tabs.reorder ? movable : props.draggable}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (event.target instanceof Element && event.target.closest('[data-tabs-remove]')) {
          onRemove?.(value);
        } else tabs.select(value);
      }}
      onAuxClick={(event) => {
        onAuxClick?.(event);
        if (event.defaultPrevented || event.button !== 1 || !onRemove) return;
        event.preventDefault();
        onRemove(value);
      }}
      onKeyDown={handleKeyDown}
      ref={setRef}
      role="tab"
      tabIndex={tabs.entryValue === value ? 0 : -1}
      type="button"
    >
      {icon ? <TabsIcon icon={icon} /> : null}
      {children}
      {onRemove ? (
        <span aria-hidden="true" className="chayns-tabs__remove" data-tabs-remove>
          <TabsIcon icon="fa-xmark" />
        </span>
      ) : null}
    </button>
  );
  if (!movable || !tabs.reorderLabels || !tabs.reorder) return button;
  const labels = tabs.reorderLabels;
  const reorder = tabs.reorder;
  const items: PopupListItem[] = [
    ...(index > 0
      ? [
          {
            icon: 'fa-arrow-left' as const,
            text: labels.moveLeft,
            onClick: () => reorder(value, index - 1, 'menu'),
          },
        ]
      : []),
    ...(index < tabs.positions.size - 1
      ? [
          {
            icon: 'fa-arrow-right' as const,
            text: labels.moveRight,
            onClick: () => reorder(value, index + 1, 'menu'),
          },
        ]
      : []),
  ];
  return <PopupList contextual longPress menuLabel={labels.menu} items={items} trigger={button} />;
});
const Add = forwardRef<HTMLButtonElement, TabsAddProps>(function Add(
  { children, className, ...props },
  ref,
) {
  useTabs('Add');
  return (
    <button
      {...props}
      className={['chayns-tabs__add', className].filter(Boolean).join(' ')}
      ref={ref}
      type="button"
    >
      {children}
    </button>
  );
});
const Root = forwardRef<HTMLDivElement, TabsProps>(function Root(
  {
    appearance = 'attached',
    children,
    className,
    defaultValue,
    onValueChange,
    onReorder,
    onReorderError,
    reorderLabels,
    value,
    ...props
  },
  ref,
) {
  if (
    (onReorder || onReorderError || reorderLabels) &&
    (!onReorder || !onReorderError || !reorderLabels)
  ) {
    throw new Error('Tabs requires onReorder, onReorderError and reorderLabels together.');
  }
  const baseId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [tabMap] = useState(() => new Map<string, HTMLButtonElement>());
  const [registryVersion, setRegistryVersion] = useState(0);
  const reorderState = useTabsReorder(
    tabMap,
    children,
    registryVersion,
    onReorder,
    onReorderError,
    reorderLabels,
  );
  const [selection, setSelection] = useState({ valid: true, entry: value ?? defaultValue });
  const lastProposal = useRef<{ value: string | undefined; next: string } | undefined>(undefined);
  const selectedValue = value ?? internalValue;
  const select = useCallback(
    (next: string) => {
      if (value === undefined) setInternalValue(next);
      onValueChange?.(next);
    },
    [onValueChange, value],
  );
  const notify = useCallback(() => setRegistryVersion((current) => current + 1), []);
  // Share the committed order across all tab menus. The DOM can change order
  // while keeping the same keyed elements and refs.
  const [positions, setPositions] = useState(() => new Map<string, number>());
  useLayoutEffect(() => {
    const entries = reorderState.orderedTabs();
    if (positions.size !== entries.length || entries.some(([key], i) => positions.get(key) !== i)) {
      setPositions(new Map(entries.map(([key], i) => [key, i])));
      notify();
    }
  }, [notify, positions, reorderState]);
  const register = useCallback(
    (tabValue: string, node: HTMLButtonElement | null) => {
      if (node) tabMap.set(tabValue, node);
      else tabMap.delete(tabValue);
      notify();
    },
    [notify, tabMap],
  );
  useLayoutEffect(() => {
    const enabled = [...tabMap.entries()]
      .filter(([, element]) => !element.disabled)
      .sort(([, first], [, second]) =>
        first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      );
    const valid = enabled.some(([tabValue]) => tabValue === selectedValue);
    const next = valid ? selectedValue : enabled[0]?.[0];
    // Reconcile committed DOM order/disabled state before paint; unchanged state is retained.
    setSelection((current) =>
      current.valid === valid && current.entry === next ? current : { valid, entry: next },
    );
    if (valid || next === undefined) {
      lastProposal.current = undefined;
      return;
    }
    if (lastProposal.current?.value === selectedValue && lastProposal.current?.next === next)
      return;
    lastProposal.current = { value: selectedValue, next };
    select(next);
  }, [children, registryVersion, select, selectedValue, tabMap]);
  const panelValue = selection.valid ? selectedValue : undefined;
  const [views, setViews] = useState<{ current: string | undefined; exiting: string | undefined }>({
    current: panelValue,
    exiting: undefined,
  });
  if (views.current !== panelValue) {
    setViews({ current: panelValue, exiting: selection.valid ? views.current : undefined });
  }
  const finishExit = useCallback((exiting: string) => {
    setViews((current) =>
      current.exiting === exiting ? { current: current.current, exiting: undefined } : current,
    );
  }, []);
  const context = useMemo(
    () => ({
      baseId,
      appearance,
      exitingValue: views.exiting,
      finishExit,
      select,
      tabs: tabMap,
      register,
      notify,
      entryValue: selection.entry,
      value: selection.valid ? selectedValue : undefined,
      registryVersion,
      positions,
      reorderLabels,
      reorder: reorderState.reorder,
      orderedTabs: reorderState.orderedTabs,
    }),
    [
      appearance,
      baseId,
      finishExit,
      notify,
      register,
      select,
      selectedValue,
      selection,
      tabMap,
      views.exiting,
      reorderLabels,
      reorderState.reorder,
      reorderState.orderedTabs,
      registryVersion,
      positions,
    ],
  );
  return (
    <TabsContext.Provider value={context}>
      <div
        {...props}
        className={['chayns-tabs', `chayns-tabs--${appearance}`, className]
          .filter(Boolean)
          .join(' ')}
        ref={ref}
      >
        {children}
        {reorderLabels ? (
          <>
            <span className="chayns-tabs__sr-only" id={`${baseId}-reorder-instructions`}>
              {reorderLabels.instructions}
            </span>
            <span aria-live="polite" aria-atomic="true" className="chayns-tabs__sr-only">
              {reorderState.announcement}
            </span>
          </>
        ) : null}
      </div>
    </TabsContext.Provider>
  );
});
Tab.displayName = 'Tabs.Tab';
Add.displayName = 'Tabs.Add';
Root.displayName = 'Tabs';

export const Tabs = Object.assign(Root, { Add, List, Panel, Tab });
