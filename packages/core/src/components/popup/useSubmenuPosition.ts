import { useLayoutEffect, type RefObject } from 'react';

import { overlayViewport } from '../../hooks/overlayViewport.js';

export const finePointer = '(hover: hover) and (pointer: fine)';

function geometry(button: HTMLElement) {
  const dialog = button.closest('.chayns-popup')!;
  const bounds = dialog.getBoundingClientRect();
  const view = button.ownerDocument.defaultView!;
  const style = view.getComputedStyle(dialog);
  const viewport = overlayViewport(view, style);
  const width = parseFloat(style.minInlineSize);
  const gap = parseFloat(style.paddingLeft);
  const left = bounds.left - viewport.left;
  const right = viewport.right - bounds.right;
  return {
    bounds,
    width,
    gap,
    viewport,
    left: left > right,
    fits: Math.max(left, right) >= width + gap,
  };
}

export function hasSideSpace(button: HTMLElement) {
  return geometry(button).fits;
}

function resetInlineLayout(element: HTMLElement) {
  element.removeAttribute('data-floating');
  element.style.cssText = '';
}

export function useSubmenuPosition(
  trigger: RefObject<HTMLButtonElement | null>,
  panel: RefObject<HTMLDivElement | null>,
  open: boolean,
  touch: boolean,
) {
  useLayoutEffect(() => {
    const button = trigger.current;
    const element = panel.current;
    // Retain the last mode and coordinates until reopening. Closing a flyout
    // must never start the inline grid transition or move the following rows.
    if (!open || !button || !element) return;
    const media = button.ownerDocument.defaultView?.matchMedia?.(finePointer);
    if (touch || !media) {
      resetInlineLayout(element);
      return;
    }
    return observePosition(button, element, media);
  }, [open, panel, trigger, touch]);
}

function observePosition(button: HTMLElement, element: HTMLElement, media: MediaQueryList) {
  const view = button.ownerDocument.defaultView!;
  const content = element.firstElementChild as HTMLElement;
  const update = () => {
    const { bounds, width, gap, left, fits, viewport } = geometry(button);
    if (!media.matches || !fits) {
      resetInlineLayout(element);
      return;
    }
    const row = button.getBoundingClientRect();
    element.dataset.floating ??= 'true';
    element.style.setProperty('--chayns-submenu-max-height', viewport.height + 'px');
    // The transparent padding connects the row and its flyout across the gap.
    const bridge = gap + (left ? row.left - bounds.left : bounds.right - row.right);
    element.style.maxWidth = viewport.width + 'px';
    element.style.width = width + bridge + 'px';
    element.style.paddingLeft = left ? '0px' : bridge + 'px';
    element.style.paddingRight = left ? bridge + 'px' : '0px';
    element.style.left = (left ? bounds.left - gap - width : row.right) + 'px';
    const height = content.offsetHeight;
    element.style.top = Math.max(viewport.top, Math.min(row.top, viewport.bottom - height)) + 'px';
  };
  update();
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
  observer?.observe(button);
  observer?.observe(content);
  const dialog = button.closest('.chayns-popup')!;
  observer?.observe(dialog);
  // The overlay can move after a resize without changing its dimensions.
  const positionObserver = new MutationObserver(update);
  positionObserver.observe(dialog, { attributes: true, attributeFilter: ['style'] });
  media.addEventListener('change', update);
  view.addEventListener('resize', update);
  view.addEventListener('scroll', update, true);
  return () => {
    observer?.disconnect();
    positionObserver.disconnect();
    media.removeEventListener('change', update);
    view.removeEventListener('resize', update);
    view.removeEventListener('scroll', update, true);
  };
}
