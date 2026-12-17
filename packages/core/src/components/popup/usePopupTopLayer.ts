import { useCallback, useEffect, useLayoutEffect, type RefObject } from 'react';

import { closestModal } from './usePopupPortal.js';

const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const topLayerOrder = new WeakMap<HTMLElement, number>();
const failedPromotions = new WeakSet<HTMLElement>();
let lastPromotion = 0;

export function getPopupTopLayerOrder(surface: HTMLElement) {
  return topLayerOrder.get(surface) ?? 0;
}

export function closestOpenPopover(element: Element | null) {
  try {
    return element?.closest(':popover-open') ?? null;
  } catch {
    return null;
  }
}

function hasFixedContainingBlock(target: HTMLElement) {
  const view = target.ownerDocument.defaultView;
  if (!view) return false;

  const modal = closestModal(target);
  for (let element: HTMLElement | null = target; element; element = element.parentElement) {
    const style = view.getComputedStyle(element);
    if (
      style.display !== 'contents' &&
      ([
        style.transform,
        style.translate,
        style.rotate,
        style.scale,
        style.perspective,
        style.filter,
        style.backdropFilter,
      ].some((value) => value && value !== 'none') ||
        /\b(layout|paint|strict|content)\b/.test(style.contain) ||
        /\b(transform|translate|rotate|scale|perspective|filter|backdrop-filter|contain|content-visibility)\b/.test(
          style.willChange,
        ) ||
        style.contentVisibility === 'auto')
    ) {
      return true;
    }

    // Ancestors above a native top-layer dialog do not contain its fixed descendants.
    if (modal === element) break;
  }

  return false;
}

function otherModalHasPriority(trigger: HTMLElement) {
  const modal = closestModal(trigger);
  const document = trigger.ownerDocument;
  const focusedModal = closestModal(document.activeElement);
  if (focusedModal && focusedModal !== modal) return true;

  return (
    !modal &&
    Array.from(document.querySelectorAll('dialog[open]')).some((dialog) => closestModal(dialog))
  );
}

function releaseTopLayer(surface: HTMLElement) {
  if (!surface.hasAttribute('data-chayns-popup-top-layer')) return;
  try {
    if (closestOpenPopover(surface) === surface) surface.hidePopover();
  } catch {
    // Removing the owned attribute also clears native popover state during teardown.
  } finally {
    topLayerOrder.delete(surface);
    surface.removeAttribute('popover');
    surface.removeAttribute('data-chayns-popup-top-layer');
  }
}

/** Promote the same DOM node only when fixed positioning or nested painting requires it. */
export function usePopupTopLayer(
  surfaceRef: RefObject<HTMLDivElement | null>,
  target: HTMLElement | null,
) {
  useClientLayoutEffect(() => {
    const surface = surfaceRef.current;
    return () => {
      if (surface) releaseTopLayer(surface);
    };
  }, [surfaceRef, target]);

  return useCallback(
    (surface: HTMLElement, trigger: HTMLElement) => {
      if (
        !target ||
        surface.parentElement !== target ||
        !surface.isConnected ||
        surface.hasAttribute('popover') ||
        failedPromotions.has(surface) ||
        typeof surface.showPopover !== 'function' ||
        typeof surface.hidePopover !== 'function'
      ) {
        return;
      }

      try {
        if (
          !closestOpenPopover(trigger)?.classList.contains('chayns-popup') &&
          !hasFixedContainingBlock(target)
        ) {
          return;
        }

        if (otherModalHasPriority(trigger)) return;

        surface.setAttribute('popover', 'manual');
        surface.setAttribute('data-chayns-popup-top-layer', '');
        surface.showPopover();
        if (closestOpenPopover(surface) === surface) {
          topLayerOrder.set(surface, ++lastPromotion);
          return;
        }
      } catch {
        // A detached, inactive or unsupported element keeps its CSS-positioned fallback.
      }

      failedPromotions.add(surface);
      releaseTopLayer(surface);
    },
    [target],
  );
}
