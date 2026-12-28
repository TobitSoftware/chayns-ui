import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import type { DragEvent, PointerEvent } from 'react';
import type { TabsContextValue } from '../TabsContext.js';

interface DragState {
  shell: HTMLElement | null;
  value: string;
  index: number;
  order: string[];
  centers: number[];
  edges: number[];
  left: number;
  right: number;
  zoom: number;
  border: number;
  clientX: number;
  inside: boolean;
  frame: number;
  time: number;
}

export default function useTabsDrag(
  listRef: React.RefObject<HTMLDivElement | null>,
  marker: React.RefObject<HTMLSpanElement | null>,
  tabs: TabsContextValue,
) {
  const drag = useRef<DragState | null>(null);
  const removeStart = useRef(false);
  const currentTabs = useRef(tabs);
  const clear = useCallback(() => {
    if (drag.current) {
      cancelAnimationFrame(drag.current.frame);
      drag.current.shell?.classList.remove('chayns-tabs__list-shell--dragging');
    }
    drag.current = null;
    if (marker.current) marker.current.hidden = true;
  }, [marker]);
  useLayoutEffect(() => {
    currentTabs.current = tabs;
    const state = drag.current;
    if (!state) return;
    const entries = tabs.orderedTabs();
    const target = tabs.tabs.get(state.value);
    if (
      !tabs.reorder ||
      !target ||
      target.disabled ||
      entries.length !== state.order.length ||
      entries.some(([value], index) => value !== state.order[index])
    )
      clear();
  }, [clear, tabs]);
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') clear();
    };
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('keydown', key);
      clear();
    };
  }, [clear]);

  function position(state: DragState) {
    const list = listRef.current;
    if (!list || !marker.current) return;
    const coordinate = (state.clientX - state.left) / state.zoom + list.scrollLeft - state.border;
    let index = state.centers.findIndex((center) => coordinate < center);
    if (index < 0) index = state.centers.length;
    state.index = index;
    const edge = state.edges[index] ?? 0;
    marker.current.hidden = false;
    const transform = `translateX(${edge}px)`;
    if (marker.current.style.transform !== transform) marker.current.style.transform = transform;
  }
  function tick(time: number) {
    const list = listRef.current;
    const state = drag.current;
    if (!state || !list) return;
    if (!state.inside) {
      state.time = time;
      state.frame = requestAnimationFrame(tick);
      return;
    }
    const direction =
      state.clientX < state.left + 24 ? -1 : state.clientX > state.right - 24 ? 1 : 0;
    if (state.time && direction)
      list.scrollLeft += direction * 240 * Math.min((time - state.time) / 1000, 0.1);
    state.time = time;
    position(state);
    state.frame = requestAnimationFrame(tick);
  }
  function pointerDown(event: PointerEvent<HTMLDivElement>) {
    removeStart.current =
      event.target instanceof Element && !!event.target.closest('[data-tabs-remove]');
  }
  function dragStart(event: DragEvent<HTMLDivElement>) {
    const list = listRef.current;
    if (!list || !tabs.reorder || event.defaultPrevented || removeStart.current) {
      if (removeStart.current) event.preventDefault();
      return;
    }
    const entries = tabs.orderedTabs();
    const original = entries.findIndex(([, node]) => node === event.target);
    const entry = entries[original];
    if (!entry || entry[1].disabled) return;
    const bounds = list.getBoundingClientRect();
    const zoom = list.currentCSSZoom ?? 1;
    const border = parseFloat(getComputedStyle(list).borderLeftWidth) || 0;
    const scrollOffset = list.scrollLeft - border;
    const rects = entries
      .filter((_, index) => index !== original)
      .map(([, node]) => {
        const rect = node.getBoundingClientRect();
        return {
          left: (rect.left - bounds.left) / zoom + scrollOffset,
          right: (rect.right - bounds.left) / zoom + scrollOffset,
        };
      });
    const centers = rects.map((rect) => (rect.left + rect.right) / 2);
    const edges = rects.map((rect, index) =>
      index ? ((rects[index - 1]?.right ?? rect.left) + rect.left) / 2 : rect.left,
    );
    edges.push(rects.at(-1)?.right ?? 0);
    const state: DragState = {
      shell: list.parentElement,
      value: entry[0],
      index: original,
      order: entries.map(([value]) => value),
      centers,
      edges,
      left: bounds.left,
      right: bounds.right,
      zoom,
      border,
      clientX: event.clientX,
      inside: true,
      frame: 0,
      time: 0,
    };
    drag.current = state;
    state.shell?.classList.add('chayns-tabs__list-shell--dragging');
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', entry[0]);
    state.frame = requestAnimationFrame(tick);
  }
  function dragOver(event: DragEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state || event.defaultPrevented) return;
    const order = currentTabs.current.orderedTabs().map(([value]) => value);
    if (
      order.length !== state.order.length ||
      order.some((value, i) => value !== state.order[i]) ||
      currentTabs.current.tabs.get(state.value)?.disabled
    ) {
      clear();
      return;
    }
    state.clientX = event.clientX;
    state.inside = true;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    position(state);
  }
  function dragLeave(event: DragEvent<HTMLDivElement>) {
    if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))
      return;
    if (drag.current) drag.current.inside = false;
    if (marker.current) marker.current.hidden = true;
  }
  function drop(event: DragEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state) return;
    const order = currentTabs.current.orderedTabs().map(([value]) => value);
    const rect = listRef.current?.getBoundingClientRect();
    const inside =
      !!rect &&
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (
      !event.defaultPrevented &&
      inside &&
      order.length === state.order.length &&
      order.every((value, i) => value === state.order[i]) &&
      !currentTabs.current.tabs.get(state.value)?.disabled
    ) {
      state.clientX = event.clientX;
      position(state);
      event.preventDefault();
      currentTabs.current.reorder?.(state.value, state.index, 'drag');
    }
    clear();
  }
  return { pointerDown, dragStart, dragOver, dragLeave, drop, clear };
}
