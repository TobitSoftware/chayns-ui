import { useImperativeHandle, useLayoutEffect, useRef } from 'react';
import type { ForwardedRef } from 'react';

const PANEL = ':scope > .chayns-accordion__panel';
const ITEM = ':scope > .chayns-accordion';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function getPanels(root: HTMLDivElement, grouped: boolean) {
  const elements = grouped ? Array.from(root.querySelectorAll(ITEM)) : [root];
  return elements.flatMap((item) => {
    const panel = item.querySelector<HTMLElement>(PANEL);
    const clip = panel?.firstElementChild;
    return panel && clip instanceof HTMLElement ? [{ item, panel, clip }] : [];
  });
}

function translationY(element: Element) {
  const transform = getComputedStyle(element).transform;
  return transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m42;
}

/** Match Bodywork disclosure without animating a layout property. */
export function useAccordionMotion(
  enabled: boolean,
  forwardedRef: ForwardedRef<HTMLDivElement>,
  grouped = false,
) {
  const rootRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(forwardedRef, () => rootRef.current!, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root || typeof root.animate !== 'function') return;
    const reduced = window.matchMedia(REDUCED_MOTION);
    function read() {
      const top = root!.getBoundingClientRect().top;
      return new Map(
        getPanels(root!, grouped).map(({ panel, item }) => [
          panel,
          {
            isOpen: panel.getAttribute('aria-hidden') === 'false',
            height: panel.getBoundingClientRect().height,
            top: item.getBoundingClientRect().top - top,
          },
        ]),
      );
    }
    let previous = read();
    let animations: Animation[] = [];
    let release: (() => void) | undefined;

    function reset() {
      animations.forEach((animation) => animation.cancel());
      animations = [];
      release?.();
      release = undefined;
    }

    const observer = new MutationObserver(() => {
      const panels = getPanels(root, grouped);
      const current = read();
      const changed = panels.some(({ panel }) => {
        const prior = previous.get(panel);
        return prior && prior.isOpen !== current.get(panel)?.isOpen;
      });
      if (!changed) {
        if (!animations.length) previous = current;
        return;
      }

      // Sample ongoing translations relative to their previous layout targets.
      const offsets = panels.map(({ panel, item, clip }) => ({
        panel,
        item,
        clip,
        itemOffset: translationY(item),
        clipOffset: translationY(clip),
        reversing: animations.some(
          (animation) =>
            animation.effect instanceof KeyframeEffect && animation.effect.target === clip,
        ),
      }));
      reset();

      const first = previous;
      const final = read();
      previous = final;
      if (reduced.matches) return;
      const css = getComputedStyle(root);
      const time = css.getPropertyValue('--dur-spring').trim();
      const duration = Number.parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
      const easing = css.getPropertyValue('--spring-default').trim();
      if (!Number.isFinite(duration) || !CSS.supports('animation-timing-function', easing)) return;

      const closing: HTMLElement[] = [];
      for (const { panel } of panels) {
        const start = first.get(panel);
        if (!start?.isOpen || final.get(panel)?.isOpen) continue;
        panel.style.setProperty('--chayns-accordion-exit-height', `${start.height}px`);
        panel.setAttribute('data-motion-closing', '');
        closing.push(panel);
      }
      release = () => {
        closing.forEach((panel) => {
          panel.removeAttribute('data-motion-closing');
          panel.style.removeProperty('--chayns-accordion-exit-height');
        });
      };

      const pinned = read();
      function animate(element: Element, start: number, end: number) {
        if (Math.abs(start - end) < 0.5) return;
        animations.push(
          element.animate(
            [{ transform: `translateY(${start}px)` }, { transform: `translateY(${end}px)` }],
            { duration, easing, fill: 'both' },
          ),
        );
      }
      for (const { item, panel, clip, itemOffset, clipOffset, reversing } of offsets) {
        const start = first.get(panel);
        const end = final.get(panel);
        const target = pinned.get(panel);
        if (!start || !end || !target) continue;
        if (grouped) animate(item, start.top - target.top + itemOffset, end.top - target.top);
        if (start.isOpen !== end.isOpen) {
          const initialOffset = end.isOpen ? -end.height : 0;
          const from = reversing ? clipOffset : initialOffset;
          animate(clip, from, end.isOpen ? 0 : -start.height);
        }
      }
      const pending = animations;
      void Promise.allSettled(pending.map((animation) => animation.finished)).then(() => {
        if (animations === pending) reset();
      });
    });

    observer.observe(root, {
      attributes: true,
      attributeFilter: ['aria-hidden'],
      childList: true,
      subtree: true,
    });
    const resize = new ResizeObserver(() => {
      if (!animations.length) previous = read();
    });
    resize.observe(root);
    reduced.addEventListener('change', reset);
    return () => {
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener('change', reset);
      reset();
    };
  }, [enabled, grouped]);

  return rootRef;
}
