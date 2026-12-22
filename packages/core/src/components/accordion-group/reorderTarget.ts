import type { AccordionReorder } from '../accordion/Accordion.types.js';

export function headerItem(target: EventTarget | null, group: Element) {
  if (!(target instanceof Element)) return;
  const row = target.closest(
    '.chayns-accordion__header, .chayns-accordion__actions, .chayns-accordion__search-header',
  );
  const item = row?.closest<HTMLElement>('.chayns-accordion');
  if (item?.parentElement === group) return item;
}

export function pointerIndex(config: AccordionReorder, id: string, item: HTMLElement, y: number) {
  const index = config.order.indexOf(item.id);
  if (index < 0) return -1;
  const rect = item.querySelector('.chayns-accordion__header')!.getBoundingClientRect();

  const middle = (rect.top + rect.bottom) / 2;
  const after = y > middle || (y === middle && index > config.order.indexOf(id));
  const slot = index + Number(after);
  return slot - Number(slot > config.order.indexOf(id));
}

// Prefer a nested scrolling panel and bubble to the viewport at its limit.
export function scrollEdge(group: Element, y: number) {
  const edge = 32;
  const step = 8;
  for (let node: Element | null = group.parentElement; node; node = node.parentElement) {
    const viewport = node === document.scrollingElement;
    if (!viewport && !/auto|scroll/.test(getComputedStyle(node).overflowY)) continue;
    const { top, bottom } = viewport
      ? { top: 0, bottom: window.innerHeight }
      : node.getBoundingClientRect();
    const previous = node.scrollTop;
    if (y < top + edge) node.scrollTop -= step;
    else if (y > bottom - edge) node.scrollTop += step;
    if (previous !== node.scrollTop) return;
  }
}

export interface Move {
  id: string;
  order: readonly string[];
  handle: HTMLButtonElement;
  group: Element;
  index: number;
  marker?: Element;
  pointer?: { id: number; x: number; y: number; dragging: boolean };
}

export function show(move: Move, config: AccordionReorder, index: number) {
  const from = config.order.indexOf(move.id);
  const next =
    index >= 0 && index < config.order.length && index !== from && config.canMove(move.id, index)
      ? index
      : from;
  if (next === move.index) return;
  move.marker?.removeAttribute('data-insert');
  move.index = next;
  if (move.index === from) return;
  const target = Array.from(move.group.children).find(
    (child) => child.id === config.order[move.index],
  );
  target?.setAttribute('data-insert', move.index < from ? 'before' : 'after');
  if (!move.pointer) target?.firstElementChild?.scrollIntoView?.({ block: 'nearest' });
  if (target) move.marker = target;
}

export function update(move: Move, config: AccordionReorder, x: number, y: number) {
  const item = headerItem(document.elementFromPoint(x, y), move.group);
  show(move, config, item ? pointerIndex(config, move.id, item, y) : -1);
}
