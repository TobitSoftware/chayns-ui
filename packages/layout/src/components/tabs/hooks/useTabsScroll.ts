import { useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import type { TabsContextValue } from '../TabsContext.js';

// WebKit rounds scroll offsets to whole pixels, so a list at its end can still
// clip up to one pixel. A smaller tolerance leaves a scroll button without effect.
const CLIP_TOLERANCE = 1;

interface ScrollState {
  left: boolean;
  right: boolean;
  firstVisibleSelected: boolean;
}

export default function useTabsScroll(
  shellRef: RefObject<HTMLDivElement | null>,
  listRef: RefObject<HTMLDivElement | null>,
  slotRef: RefObject<HTMLDivElement | null>,
  leftRef: RefObject<HTMLButtonElement | null>,
  rightRef: RefObject<HTMLButtonElement | null>,
  tabs: TabsContextValue,
) {
  const [state, setState] = useState<ScrollState>({
    left: false,
    right: false,
    firstVisibleSelected: false,
  });
  const latest = useRef(tabs);
  const pending = useRef<number | undefined>(undefined);
  const restoreFocus = useRef<'left' | 'right' | undefined>(undefined);

  useLayoutEffect(() => {
    latest.current = tabs;
  }, [tabs]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const shell = shellRef.current;
    const slot = slotRef.current;
    if (!list || !shell || !slot) return;
    let frame: number | undefined;
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : undefined;

    // Bounds are relative to the scroll content. Scrolling changes only the offset,
    // so measuring every tab and sorting DOM order again on each frame is unnecessary.
    let items: { value: string; left: number; right: number }[] = [];
    let width = 0;
    let button = 0;
    let extension = 0;
    let dirty = true;

    function measure() {
      if (!list || !slot) return;
      const offset = list.scrollLeft;
      if (dirty) {
        dirty = false;
        const zoom = list.currentCSSZoom ?? 1;
        const origin = list.getBoundingClientRect().left;
        const start = offset - list.clientLeft;
        width = list.clientWidth;
        button = slot.offsetWidth;
        extension =
          latest.current.appearance === 'underline'
            ? parseFloat(getComputedStyle(list).paddingLeft) || 0
            : 0;
        items = latest.current.orderedTabs().flatMap(([value, tab]) => {
          if (!list.contains(tab)) return [];
          resize?.observe(tab);
          const rect = tab.getBoundingClientRect();
          if (!rect.width) return [];
          return [
            {
              value,
              left: (rect.left - origin) / zoom + start,
              right: (rect.right - origin) / zoom + start,
            },
          ];
        });
      }
      const start = (items[0]?.left ?? 0) - extension;
      const end = (items.at(-1)?.right ?? 0) + extension;
      const overflow = width > button * 2 && end > width + CLIP_TOLERANCE;
      const left = overflow && offset > Math.max(0, start);
      const right = overflow && end > offset + width + CLIP_TOLERANCE;
      const visibleStart = offset + (left ? button : 0);
      const visibleEnd = offset + width - (right ? button : 0);
      const first = items.find((item) => item.right > visibleStart && item.left < visibleEnd);
      const firstVisibleSelected = width > 0 && !!first && first.value === latest.current.value;
      if (document.activeElement === leftRef.current && !left) restoreFocus.current = 'left';
      if (document.activeElement === rightRef.current && !right) restoreFocus.current = 'right';
      setState((current) => {
        if (
          current.left === left &&
          current.right === right &&
          current.firstVisibleSelected === firstVisibleSelected
        )
          return current;
        return { left, right, firstVisibleSelected };
      });
    }

    function schedule() {
      dirty = true;
      requestMeasure();
    }

    function requestMeasure() {
      if (frame !== undefined) return;
      frame = requestAnimationFrame(() => {
        frame = undefined;
        measure();
      });
    }
    function clearPending() {
      pending.current = undefined;
    }
    function scrolled() {
      if (pending.current !== undefined && Math.abs(list!.scrollLeft - pending.current) < 0.5)
        clearPending();
      requestMeasure();
    }
    // Native focus scrolling can leave a partially visible tab under a chevron.
    function revealFocus(event: FocusEvent) {
      const tab = event.target;
      if (!list || !(tab instanceof HTMLElement) || !tab.matches('[role="tab"]:focus-visible'))
        return;
      const edge = parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0;
      if (!edge) return;
      clearPending();
      const zoom = list.currentCSSZoom ?? 1;
      const bounds = list.getBoundingClientRect();
      const rect = tab.getBoundingClientRect();
      const start = (rect.left - bounds.left) / zoom - list.clientLeft - extension - edge;
      const end =
        (rect.right - bounds.left) / zoom - list.clientLeft + extension + edge - list.clientWidth;
      if (start < 0 && end <= 0) list.scrollLeft += start;
      else if (end > 0 && start >= 0) list.scrollLeft += end;
    }
    const mutations = new MutationObserver(schedule);
    mutations.observe(list, { childList: true, subtree: true, characterData: true });
    if (shell.parentElement) mutations.observe(shell.parentElement, { childList: true });
    resize?.observe(shell);
    resize?.observe(list);
    resize?.observe(slot);
    list.addEventListener('focusin', revealFocus);
    list.addEventListener('scroll', scrolled, { passive: true });
    list.addEventListener('scrollend', clearPending);
    list.addEventListener('pointerdown', clearPending);
    list.addEventListener('wheel', clearPending, { passive: true });
    window.addEventListener('resize', schedule);
    measure();
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      resize?.disconnect();
      mutations.disconnect();
      list.removeEventListener('focusin', revealFocus);
      list.removeEventListener('scroll', scrolled);
      list.removeEventListener('scrollend', clearPending);
      list.removeEventListener('pointerdown', clearPending);
      list.removeEventListener('wheel', clearPending);
      window.removeEventListener('resize', schedule);
    };
  }, [
    leftRef,
    listRef,
    rightRef,
    shellRef,
    slotRef,
    tabs.appearance,
    tabs.registryVersion,
    tabs.value,
  ]);

  useLayoutEffect(() => {
    const removed = restoreFocus.current;
    if (!removed) return;
    restoreFocus.current = undefined;
    if (removed === 'left' && state.right) rightRef.current?.focus();
    else if (removed === 'right' && state.left) leftRef.current?.focus();
    else {
      const context = latest.current;
      const selected = context.value === undefined ? undefined : context.tabs.get(context.value);
      const entry =
        context.entryValue === undefined ? undefined : context.tabs.get(context.entryValue);
      const target =
        selected && !selected.disabled ? selected : entry && !entry.disabled ? entry : null;
      if (target) target.focus();
      else listRef.current?.focus();
    }
  }, [leftRef, listRef, rightRef, state]);

  function move(direction: -1 | 1) {
    const list = listRef.current;
    if (!list) return;
    const zoom = list.currentCSSZoom ?? 1;
    const bounds = list.getBoundingClientRect();
    const styles = getComputedStyle(list);
    const edge = Math.min(parseFloat(styles.scrollPaddingLeft) || 0, (list.clientWidth - 1) / 2);
    const left = bounds.left + (list.clientLeft + edge) * zoom;
    const current = list.scrollLeft;
    const start = pending.current ?? current;
    const shift = (start - current) * zoom;
    const available = list.clientWidth - 2 * edge;
    const right = left + available * zoom;
    const extension =
      latest.current.appearance === 'underline' ? (parseFloat(styles.paddingLeft) || 0) * zoom : 0;
    const rects = latest.current
      .orderedTabs()
      .filter(([, tab]) => list.contains(tab))
      .map(([, tab]) => tab.getBoundingClientRect());
    const candidate =
      direction === 1
        ? rects.find((rect) => rect.right + extension > right + shift + CLIP_TOLERANCE * zoom)
        : rects.findLast((rect) => rect.left - extension < left + shift - CLIP_TOLERANCE * zoom);
    if (!candidate) return;
    const distance =
      direction === 1
        ? (candidate.right + extension - right - shift) / zoom
        : (candidate.left - extension - left - shift) / zoom;
    const step =
      (candidate.width + 2 * extension) / zoom > available
        ? direction * Math.min(Math.abs(distance), available)
        : distance;
    const target = Math.max(0, Math.min(list.scrollWidth - list.clientWidth, start + step));
    pending.current = target;
    list.scrollTo({
      left: target,
      behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }

  return { ...state, move };
}
