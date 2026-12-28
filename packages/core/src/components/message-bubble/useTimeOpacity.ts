import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

import { readOpaqueColor, timeOpacity } from './time-contrast.js';

type Update = (opacity: number) => void;

function createMeasurements(doc: Document) {
  const view = doc.defaultView!;
  const canvas = doc.createElement('canvas');
  canvas.width = canvas.height = 1;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('MessageBubble: a 2D canvas is required to measure time contrast.');

  const subscribers = new Map<HTMLElement, Update>();
  const pending = new Set<HTMLElement>();
  let frame: number | undefined;
  const flush = () => {
    frame = undefined;
    // A theme change typically leaves hundreds of bubbles with just two color pairs.
    // Keep the cache local to this frame so subsequent theme changes are remeasured.
    const colors = new Map<string, number>();
    const batch = Array.from(pending);
    pending.clear();
    for (const element of batch) {
      const { color, backgroundColor } = view.getComputedStyle(element);
      const key = color + '/' + backgroundColor;
      let opacity = colors.get(key);
      if (opacity === undefined) {
        opacity = timeOpacity(
          readOpaqueColor(context, color),
          readOpaqueColor(context, backgroundColor),
        );
        colors.set(key, opacity);
      }
      subscribers.get(element)?.(opacity);
    }
  };
  const schedule = (element: HTMLElement) => {
    pending.add(element);
    frame ??= view.requestAnimationFrame(flush);
  };
  const refresh = () => subscribers.forEach((_, element) => schedule(element));
  const queries = [
    view.matchMedia('(prefers-color-scheme: dark)'),
    view.matchMedia('(forced-colors: active)'),
  ];
  for (const query of queries) query.addEventListener('change', refresh);

  return (element: HTMLElement, update: Update) => {
    subscribers.set(element, update);
    schedule(element);
    const observer = new MutationObserver(() => schedule(element));
    for (let ancestor: HTMLElement | null = element; ancestor; ancestor = ancestor.parentElement) {
      observer.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style'] });
    }
    return () => {
      observer.disconnect();
      subscribers.delete(element);
      pending.delete(element);
      if (subscribers.size) return;
      if (frame !== undefined) view.cancelAnimationFrame(frame);
      for (const query of queries) query.removeEventListener('change', refresh);
      measurements.delete(doc);
    };
  };
}

const measurements = new WeakMap<Document, ReturnType<typeof createMeasurements>>();

export function useTimeOpacity(bubble: RefObject<HTMLDivElement | null>, enabled: boolean) {
  const [opacity, setOpacity] = useState(1);
  useEffect(() => {
    const element = bubble.current;
    if (!enabled || !element?.ownerDocument.defaultView) return;
    const doc = element.ownerDocument;
    let subscribe = measurements.get(doc);
    if (!subscribe) {
      subscribe = createMeasurements(doc);
      measurements.set(doc, subscribe);
    }
    return subscribe(element, setOpacity);
  }, [bubble, enabled]);
  return opacity;
}
