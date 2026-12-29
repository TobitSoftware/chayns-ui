import { useEffect } from 'react';
import type { RefObject } from 'react';

import { createSafeAreaProbe } from './overlayViewport.js';

/** Positions a non-modal surface at its trigger and keeps it inside the viewport. */
export function useOverlayPosition(
  surfaceRef: RefObject<HTMLElement | null>,
  trigger: HTMLElement | null,
  open: boolean,
  placement: 'bottom' | 'top' | `${'bottom' | 'top'}-${'left' | 'center' | 'right'}` = 'bottom',
  gap = 0,
  matchTriggerWidth = false,
  followMotion = false,
  beforeMeasure?: (surface: HTMLElement, trigger: HTMLElement) => void,
) {
  useEffect(() => {
    const surface = surfaceRef.current;
    if (!open || surface === null || trigger === null) return undefined;

    const view = trigger.ownerDocument.defaultView ?? window;
    const { style } = surface;
    const { probe, measure } = createSafeAreaProbe(surface, trigger);

    let frame: number | undefined;
    const appliedStyles = new Map<string, { requested: string; serialized: string }>();

    function setStyle(property: string, value: string) {
      const current = style.getPropertyValue(property);
      const previous = appliedStyles.get(property);
      if (current === value || (previous?.requested === value && previous.serialized === current))
        return;

      style.setProperty(property, value);
      // Browsers can round fractional CSS pixels when serializing inline styles.
      appliedStyles.set(property, {
        requested: value,
        serialized: style.getPropertyValue(property),
      });
    }

    function update() {
      if (!surface?.isConnected || !trigger?.isConnected) return;
      beforeMeasure?.(surface, trigger);
      const anchor = trigger.getBoundingClientRect();
      const viewport = measure(setStyle);
      setStyle('max-width', `${viewport.width}px`);
      setStyle('max-height', `${viewport.height}px`);
      if (matchTriggerWidth) setStyle('min-width', `${Math.min(anchor.width, viewport.width)}px`);
      const size = surface.getBoundingClientRect();
      const above = anchor.top - gap - size.height;
      const below = anchor.bottom + gap;
      const fitsAbove = above >= viewport.top;
      const fitsBelow = below + size.height <= viewport.bottom;
      let top = below;
      if (placement.startsWith('top')) {
        if (fitsAbove || !fitsBelow) top = above;
      } else if (!fitsBelow && fitsAbove) {
        top = above;
      }
      let left = anchor.left;
      if (placement.endsWith('-left')) left = anchor.right - size.width;
      else if (placement === 'top' || placement.endsWith('-center')) {
        left = anchor.left + (anchor.width - size.width) / 2;
      }
      setStyle('top', `${Math.max(viewport.top, Math.min(top, viewport.bottom - size.height))}px`);
      const resolvedLeft = Math.max(viewport.left, Math.min(left, viewport.right - size.width));
      setStyle('left', `${resolvedLeft}px`);
      setStyle('--chayns-overlay-anchor-x', `${anchor.left + anchor.width / 2 - resolvedLeft}px`);
      const resolvedPlacement = top === above ? 'top' : 'bottom';
      if (surface.dataset.placement !== resolvedPlacement)
        surface.dataset.placement = resolvedPlacement;
    }

    function scheduleUpdate() {
      if (frame !== undefined || !surface?.isConnected || !trigger?.isConnected) return;
      frame = view.requestAnimationFrame(() => {
        frame = undefined;
        update();
        if (followMotion) scheduleUpdate();
      });
    }

    update();
    if (followMotion) scheduleUpdate();
    const observer =
      typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(scheduleUpdate);
    observer?.observe(probe, { box: 'border-box' });
    observer?.observe(surface);
    observer?.observe(trigger);
    view.addEventListener('resize', scheduleUpdate);
    view.addEventListener('orientationchange', scheduleUpdate);
    view.addEventListener('scroll', scheduleUpdate, true);
    return () => {
      if (frame !== undefined) view.cancelAnimationFrame(frame);
      observer?.disconnect();
      probe.remove();
      view.removeEventListener('orientationchange', scheduleUpdate);
      view.removeEventListener('resize', scheduleUpdate);
      view.removeEventListener('scroll', scheduleUpdate, true);
    };
  }, [beforeMeasure, followMotion, gap, matchTriggerWidth, open, placement, surfaceRef, trigger]);
}
