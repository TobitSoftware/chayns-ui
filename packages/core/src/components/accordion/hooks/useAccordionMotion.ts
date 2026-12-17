import { useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import type { ForwardedRef } from 'react';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function useAccordionMotion(forwardedRef: ForwardedRef<HTMLDivElement>) {
  const panelRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(forwardedRef, () => panelRef.current!, []);

  useClientLayoutEffect(() => {
    const panel = panelRef.current;
    const inner = panel?.firstElementChild;
    const view = panel?.ownerDocument.defaultView;
    if (!panel || !inner || !view || typeof panel.animate !== 'function') return;

    const reduced = view.matchMedia(REDUCED_MOTION);
    const isOpen = () => panel.getAttribute('aria-hidden') === 'false';
    const intrinsicSize = () => Number.parseFloat(view.getComputedStyle(inner).blockSize);
    const rowSize = () => Number.parseFloat(view.getComputedStyle(panel).gridTemplateRows);
    let open = isOpen();
    let size = intrinsicSize();
    let animation: Animation | undefined;

    function clearMotion() {
      if (animation) {
        animation.onfinish = null;
        animation.cancel();
        animation = undefined;
      }
      panel?.removeAttribute('data-motion');
    }

    function animateRow(from: number, to: number) {
      clearMotion();
      if (!panel || !view || reduced.matches || !Number.isFinite(from + to) || from === to) return;

      const styles = view.getComputedStyle(panel);
      const time = styles.getPropertyValue('--dur-medium').trim();
      const duration = Number.parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
      const easing = styles.getPropertyValue('--ease-enter').trim();
      if (
        duration <= 0 ||
        !Number.isFinite(duration) ||
        !CSS.supports('animation-timing-function', easing)
      )
        return;

      panel.setAttribute('data-motion', '');
      animation = panel.animate(
        [{ gridTemplateRows: `${from}px` }, { gridTemplateRows: `${to}px` }],
        { duration, easing, fill: 'both' },
      );
      animation.onfinish = () => {
        size = intrinsicSize();
        if (open && size !== to) animateRow(to, size);
        else clearMotion();
      };
    }

    const visibility = new MutationObserver(() => {
      const next = isOpen();
      if (next === open) return;
      const from = animation ? rowSize() : open ? size : 0;
      open = next;
      size = intrinsicSize();
      animateRow(from, open ? size : 0);
    });
    visibility.observe(panel, { attributes: true, attributeFilter: ['aria-hidden'] });

    const resize = new ResizeObserver(() => {
      const next = intrinsicSize();
      if (next === size) return;
      size = next;
      if (open && animation) animateRow(rowSize(), size);
    });
    resize.observe(inner);

    reduced.addEventListener('change', clearMotion);
    return () => {
      visibility.disconnect();
      resize.disconnect();
      reduced.removeEventListener('change', clearMotion);
      clearMotion();
    };
  }, []);

  return panelRef;
}
