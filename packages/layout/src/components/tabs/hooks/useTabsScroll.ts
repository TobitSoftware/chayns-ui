import { useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import type { TabsContextValue } from '../TabsContext.js';

// WebKit rounds scroll offsets to whole pixels, so a list at its end can still
// clip up to one pixel. A smaller tolerance leaves a scroll button without effect.
const CLIP_TOLERANCE = 1;

interface ScrollState {
  reserved: boolean;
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
    reserved: false,
    left: false,
    right: false,
    firstVisibleSelected: false,
  });
  const latest = useRef(tabs);
  const pending = useRef<number | undefined>(undefined);
  const restoreFocus = useRef<'left' | 'right' | undefined>(undefined);
  const anchor = useRef<{ left: number; scroll: number } | undefined>(undefined);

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

    function measure() {
      if (!list || !shell || !slot) return;
      const zoom = list.currentCSSZoom ?? 1;
      const bounds = list.getBoundingClientRect();
      const listLeft = bounds.left + list.clientLeft * zoom;
      const listRight = listLeft + list.clientWidth * zoom;
      const entries = latest.current.orderedTabs().filter(([, tab]) => list.contains(tab));
      for (const [, tab] of entries) resize?.observe(tab);
      const rects = entries.map(([, tab]) => tab.getBoundingClientRect());
      const shellStyles = getComputedStyle(shell);
      const listStyles = getComputedStyle(list);
      const extension =
        latest.current.appearance === 'underline'
          ? (parseFloat(listStyles.paddingLeft) || 0) * zoom
          : 0;
      const fullWidth =
        shell.clientWidth -
        (parseFloat(shellStyles.paddingLeft) || 0) -
        (parseFloat(shellStyles.paddingRight) || 0);
      const contentEnd =
        rects.length === 0
          ? 0
          : Math.max(...rects.map((rect) => (rect.right + extension - listLeft) / zoom)) +
            list.scrollLeft;
      const reserved = contentEnd > fullWidth + 0.5 && fullWidth > slot.offsetWidth * 2;
      const firstVisibleIndex =
        list.clientWidth > 0
          ? rects.findIndex(
              (rect) => rect.width > 0 && rect.right > listLeft && rect.left < listRight,
            )
          : -1;
      const next = {
        reserved,
        left:
          reserved &&
          rects.some((rect) => rect.left - extension < listLeft - CLIP_TOLERANCE * zoom),
        right:
          reserved &&
          rects.some((rect) => rect.right + extension > listRight + CLIP_TOLERANCE * zoom),
        firstVisibleSelected:
          firstVisibleIndex >= 0 && entries[firstVisibleIndex]?.[0] === latest.current.value,
      };
      if (state.left !== next.left) anchor.current = { left: bounds.left, scroll: list.scrollLeft };
      if (document.activeElement === leftRef.current && !next.left) restoreFocus.current = 'left';
      if (document.activeElement === rightRef.current && !next.right)
        restoreFocus.current = 'right';
      setState((current) => {
        if (
          current.reserved === next.reserved &&
          current.left === next.left &&
          current.right === next.right &&
          current.firstVisibleSelected === next.firstVisibleSelected
        )
          return current;
        return next;
      });
    }

    function schedule() {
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
      schedule();
    }
    const mutations = new MutationObserver(schedule);
    mutations.observe(list, { childList: true, subtree: true, characterData: true });
    if (shell.parentElement) mutations.observe(shell.parentElement, { childList: true });
    resize?.observe(shell);
    resize?.observe(list);
    resize?.observe(slot);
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
    state.left,
    state.reserved,
    tabs.registryVersion,
    tabs.value,
  ]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const previous = anchor.current;
    anchor.current = undefined;
    if (!list || !previous || previous.scroll <= 0) return;
    const zoom = list.currentCSSZoom ?? 1;
    const shift = (list.getBoundingClientRect().left - previous.left) / zoom;
    if (!shift) return;
    list.scrollLeft = previous.scroll + shift;
    if (pending.current !== undefined) {
      pending.current = Math.max(
        0,
        Math.min(list.scrollWidth - list.clientWidth, pending.current + shift),
      );
      list.scrollTo({
        left: pending.current,
        behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    }
  }, [listRef, state.left]);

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
    const left = bounds.left + list.clientLeft * zoom;
    const current = list.scrollLeft;
    const start = pending.current ?? current;
    const shift = (start - current) * zoom;
    const right = left + list.clientWidth * zoom;
    const extension =
      latest.current.appearance === 'underline'
        ? (parseFloat(getComputedStyle(list).paddingLeft) || 0) * zoom
        : 0;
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
      (candidate.width + 2 * extension) / zoom > list.clientWidth
        ? direction * Math.min(Math.abs(distance), list.clientWidth)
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
