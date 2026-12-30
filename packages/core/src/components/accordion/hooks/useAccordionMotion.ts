import { useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import type { ForwardedRef } from 'react';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const PANEL_ROW = '--chayns-accordion-row';
const CHEVRON_TURN = '--chayns-accordion-chevron-turn';
const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function useAccordionMotion(forwardedRef: ForwardedRef<HTMLDivElement>) {
  const panelRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(forwardedRef, () => panelRef.current!, []);

  useClientLayoutEffect(() => {
    const panel = panelRef.current;
    const inner = panel?.firstElementChild;
    const view = panel?.ownerDocument.defaultView;
    if (!panel || !inner || !view || typeof panel.animate !== 'function') return;

    const chevron = panel.parentElement?.querySelector<HTMLElement>(
      ':scope > .chayns-accordion__header > .chayns-accordion__chevron, ' +
        ':scope > .chayns-accordion__search-header .chayns-accordion__chevron',
    );
    const reduced = view.matchMedia(REDUCED_MOTION);
    const isOpen = () => panel.getAttribute('aria-hidden') === 'false';
    const intrinsicSize = () => Number.parseFloat(view.getComputedStyle(inner).blockSize);
    const inlineSize = () => view.getComputedStyle(inner).inlineSize;
    const rowSize = () => Number.parseFloat(view.getComputedStyle(panel).gridTemplateRows);
    let open = isOpen();
    let size = 0;
    let width = '';
    let animation: Animation | undefined;
    let target = 0;
    let turn: Animation | undefined;

    function clearTurn() {
      if (!turn) return;
      turn.onfinish = null;
      turn.cancel();
      turn = undefined;
    }

    function settleTurn() {
      if (reduced.matches || chevron?.hasAttribute('data-add'))
        chevron?.style.removeProperty(CHEVRON_TURN);
      else chevron?.style.setProperty(CHEVRON_TURN, open ? '90deg' : '0deg');
      clearTurn();
    }

    function animateTurn(timing: KeyframeAnimationOptions) {
      if (!chevron || !view) return;
      if (chevron.hasAttribute('data-add')) {
        settleTurn();
        return;
      }
      const transform = view.getComputedStyle(chevron).transform;
      const matrix = new view.DOMMatrixReadOnly(transform === 'none' ? undefined : transform);
      const angle = (Math.atan2(matrix.b, matrix.a) * 180) / Math.PI;
      const next = chevron.animate(
        [
          { transform: `rotate(${angle}deg)` },
          { transform: open ? 'rotate(90deg)' : 'rotate(0deg)' },
        ],
        timing,
      );
      clearTurn();
      turn = next;
      next.onfinish = settleTurn;
    }

    function clearMotion() {
      if (animation) {
        animation.onfinish = null;
        animation.cancel();
        animation = undefined;
      }
    }

    function settle(to: number) {
      // Install the final underlying row before canceling the animated row.
      if (panel && !reduced.matches && Number.isFinite(to)) {
        panel.style.setProperty(PANEL_ROW, `${to}px`);
      } else {
        panel?.style.removeProperty(PANEL_ROW);
      }
      clearMotion();
      panel?.removeAttribute('data-motion');
    }

    function animateRow(from: number, to: number, visibilityChanged = false) {
      if (!panel || !view || reduced.matches || !Number.isFinite(from + to) || from === to) {
        settle(to);
        if (visibilityChanged) settleTurn();
        return;
      }

      const styles = view.getComputedStyle(panel);
      const time = styles.getPropertyValue('--dur-medium').trim();
      const fullDuration = Number.parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
      const duration =
        visibilityChanged && animation
          ? fullDuration * (Math.abs(to - from) / Math.max(size, from, to))
          : fullDuration;
      const easing = styles.getPropertyValue('--ease-enter').trim();
      if (
        duration <= 0 ||
        !Number.isFinite(duration) ||
        !view.CSS.supports('animation-timing-function', easing)
      ) {
        settle(to);
        if (visibilityChanged) settleTurn();
        return;
      }

      panel.setAttribute('data-motion', '');
      const timing = { duration, easing, fill: 'both' } as const;
      const next = panel.animate(
        [{ gridTemplateRows: `${from}px` }, { gridTemplateRows: `${to}px` }],
        timing,
      );
      if (visibilityChanged) animateTurn(timing);
      clearMotion();
      animation = next;
      target = to;
      next.onfinish = () => {
        size = intrinsicSize();
        if (open && Math.abs(size - target) > 1 && !hasMovingDescendant()) {
          animateRow(target, size);
        } else {
          settle(open ? size : 0);
        }
      };
    }

    function hasMovingDescendant() {
      return inner?.querySelector('.chayns-accordion__panel[data-motion]') != null;
    }

    function hasMovingAncestor() {
      return panel?.parentElement?.closest('.chayns-accordion__panel[data-motion]') != null;
    }

    function followDescendant(to: number) {
      const effect = animation?.effect as KeyframeEffect | undefined;
      const progress = effect?.getComputedTiming().progress;
      if (!effect || progress == null || progress >= 1) {
        settle(to);
        return;
      }

      // Keep the current row at the current eased progress and retain the original deadline.
      const current = { gridTemplateRows: `${rowSize()}px` };
      effect.setKeyframes([
        current,
        { ...current, offset: progress },
        { gridTemplateRows: `${to}px` },
      ]);
      target = to;
    }

    const visibility = new MutationObserver(() => {
      const next = isOpen();
      if (next === open) return;
      const from = rowSize();
      open = next;
      if (open) {
        size = intrinsicSize();
        width = inlineSize();
      }
      animateRow(from, open ? size : 0, true);
    });
    visibility.observe(panel, { attributes: true, attributeFilter: ['aria-hidden'] });

    function updateSize(descendantWasMoving = false) {
      if (!open || reduced.matches) return;
      const next = intrinsicSize();
      const nextWidth = inlineSize();
      const reflowed = nextWidth !== width;
      width = nextWidth;
      if (next === size) return;
      size = next;
      if (reflowed) settle(size);
      else if (descendantWasMoving || hasMovingDescendant()) followDescendant(size);
      else if (Math.abs(size - (animation ? target : rowSize())) > 1) animateRow(rowSize(), size);
      else if (!animation) settle(size);
    }

    let resizeFrame = 0;
    let descendantWasMoving = false;
    const resize = new ResizeObserver(() => {
      if (!open || reduced.matches) return;
      const movingDescendant = hasMovingDescendant();
      const deferWrite = movingDescendant || hasMovingAncestor();
      if (resizeFrame) {
        descendantWasMoving ||= movingDescendant;
        return;
      }
      if (!deferWrite) {
        updateSize();
        return;
      }
      descendantWasMoving = movingDescendant;
      resizeFrame = view.requestAnimationFrame(() => {
        resizeFrame = 0;
        const wasMoving = descendantWasMoving;
        descendantWasMoving = false;
        updateSize(wasMoving);
      });
    });
    resize.observe(inner);

    const motionPreference = () => {
      open = isOpen();
      // Closed panels use a zero row. Read their content only when opened.
      if (open && !reduced.matches) {
        size = intrinsicSize();
        width = inlineSize();
      }
      settle(open ? size : 0);
      settleTurn();
    };
    chevron?.setAttribute('data-motion-managed', '');
    motionPreference();
    reduced.addEventListener('change', motionPreference);
    return () => {
      visibility.disconnect();
      resize.disconnect();
      view.cancelAnimationFrame(resizeFrame);
      reduced.removeEventListener('change', motionPreference);
      clearMotion();
      panel.removeAttribute('data-motion');
      panel.style.removeProperty(PANEL_ROW);
      clearTurn();
      chevron?.removeAttribute('data-motion-managed');
      chevron?.style.removeProperty(CHEVRON_TURN);
    };
  }, []);

  return panelRef;
}
