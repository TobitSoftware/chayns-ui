import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

import { readOpaqueColor, timeOpacity } from './time-contrast.js';

export function useTimeOpacity(bubble: RefObject<HTMLDivElement | null>, enabled: boolean) {
  const [opacity, setOpacity] = useState(1);
  useEffect(() => {
    const element = bubble.current;
    if (!enabled || !element) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext('2d', {
      willReadFrequently: true,
    });
    if (!context)
      throw new Error('MessageBubble: a 2D canvas is required to measure time contrast.');
    const update = () => {
      const style = getComputedStyle(element);
      setOpacity(
        timeOpacity(
          readOpaqueColor(context, style.color),
          readOpaqueColor(context, style.backgroundColor),
        ),
      );
    };
    // Theme providers may set ancestor classes in their own mount effects.
    let frame = requestAnimationFrame(update);
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new MutationObserver(schedule);
    for (let ancestor: HTMLElement | null = element; ancestor; ancestor = ancestor.parentElement) {
      observer.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style'] });
    }
    const queries = [
      matchMedia('(prefers-color-scheme: dark)'),
      matchMedia('(forced-colors: active)'),
    ];
    queries.forEach((query) => query.addEventListener('change', schedule));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      queries.forEach((query) => query.removeEventListener('change', schedule));
    };
  }, [bubble, enabled]);
  return opacity;
}
