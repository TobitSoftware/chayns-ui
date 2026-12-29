import { useLayoutEffect, useState, type RefObject } from 'react';

export const finePointer = '(hover: hover) and (pointer: fine)';

function geometry(button: HTMLElement) {
  const dialog = button.closest('.chayns-popup')!;
  const bounds = dialog.getBoundingClientRect();
  const width = parseFloat(getComputedStyle(dialog).minInlineSize);
  const gap = parseFloat(getComputedStyle(dialog).paddingLeft);
  const right = window.innerWidth - bounds.right;
  return {
    bounds,
    width,
    gap,
    left: bounds.left > right,
    fits: Math.max(bounds.left, right) >= width + gap,
  };
}

export function hasSideSpace(button: HTMLElement) {
  return geometry(button).fits;
}

export function useSubmenuPosition(
  trigger: RefObject<HTMLButtonElement | null>,
  panel: RefObject<HTMLDivElement | null>,
  enabled: boolean,
) {
  const [floating, setFloating] = useState(false);
  useLayoutEffect(() => {
    const button = trigger.current;
    const element = panel.current;
    const media = window.matchMedia?.(finePointer);
    if (!enabled || !button || !element || !media) return;
    return observePosition(button, element, media, setFloating);
  }, [enabled, panel, trigger]);
  return floating && enabled;
}

function observePosition(
  button: HTMLElement,
  element: HTMLElement,
  media: MediaQueryList,
  setFloating: (value: boolean) => void,
) {
  const content = element.firstElementChild as HTMLElement;
  const update = () => {
    const { bounds, width, gap, left, fits } = geometry(button);
    const side = media.matches && fits;
    setFloating(side);
    if (!side) {
      element.style.cssText = '';
      return;
    }
    const row = button.getBoundingClientRect();
    const height = content.offsetHeight;
    // The transparent padding connects the row and its flyout across the gap.
    const bridge = gap + (left ? row.left - bounds.left : bounds.right - row.right);
    element.style.width = width + bridge + 'px';
    element.style.paddingLeft = left ? '0px' : bridge + 'px';
    element.style.paddingRight = left ? bridge + 'px' : '0px';
    element.style.left = (left ? bounds.left - gap - width : row.right) + 'px';
    element.style.top = Math.max(0, Math.min(row.top, window.innerHeight - height)) + 'px';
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
  window.addEventListener('resize', update);
  window.addEventListener('scroll', update, true);
  return () => {
    observer?.disconnect();
    positionObserver.disconnect();
    media.removeEventListener('change', update);
    window.removeEventListener('resize', update);
    window.removeEventListener('scroll', update, true);
    element.style.cssText = '';
    setFloating(false);
  };
}
