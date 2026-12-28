import { useCallback, useId, useLayoutEffect, useRef, useState } from 'react';
import type {
  AccordionReorder,
  AccordionHeadDragHandleProps,
} from '../accordion/Accordion.types.js';
import { headerItem, pointerIndex, scrollEdge, show, update, type Move } from './reorderTarget.js';

export function useAccordionReorder(config?: AccordionReorder) {
  const help = useId();
  const current = useRef<Move | null>(null);
  const pending = useRef<Move | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const suppressClick = useRef(false);
  const ids = config && new Set(config.order);

  function start(id: string, handle: HTMLButtonElement) {
    const group = handle.closest('.chayns-accordion-group');
    if (!config || !group) return;
    const move: Move = {
      id,
      handle,
      group,
      index: config.order.indexOf(id),
      order: [...config.order],
    };
    pending.current = null;
    current.current = move;
    handle.focus({ preventScroll: true });
    setActive(id);
    setMessage('');
    return move;
  }

  const finish = useCallback(
    (commit = false, restore = true) => {
      const move = current.current;
      if (!move) return;
      if (move.pointer) suppressClick.current = true;
      current.current = null;
      move.marker?.removeAttribute('data-insert');
      setActive(null);
      if (restore) move.handle.focus({ preventScroll: true });
      const { id, index } = move;
      if (commit && config && config.order[index] !== id && config.canMove(id, index)) {
        pending.current = move;
        config.onReorder(id, index);
      }
    },
    [config],
  );

  useLayoutEffect(() => {
    const move = current.current;
    if (
      move &&
      (!config ||
        !move.handle.isConnected ||
        move.order.length !== config.order.length ||
        move.order.some((id, i) => config.order[i] !== id))
    )
      finish();
  });

  useLayoutEffect(() => {
    const request = pending.current;
    if (!config || !request?.handle.isConnected) pending.current = null;
    else if (
      request.order.length !== config.order.length ||
      request.order.some((id, i) => config.order[i] !== id)
    ) {
      pending.current = null;
      if (config.order[request.index] !== request.id) return;
      setMessage(config.announcement(request.id, request.index, config.order.length));
      if (document.activeElement === document.body) request.handle.focus({ preventScroll: true });
    }
  }, [config]);

  useLayoutEffect(() => {
    const move = current.current;
    if (!move || !config) return;
    function key(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        finish();
      } else if (event.key === 'Tab') finish(false, false);
    }
    function click(event: MouseEvent) {
      if (!move || !config || move.handle.contains(event.target as Node)) return;
      const item = headerItem(event.target, move.group);
      if (!item) {
        finish(false, false);
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      show(move, config, pointerIndex(config, move.id, item, event.clientY));
      finish(true);
    }
    const cancel = () => finish(false, false);
    document.addEventListener('keydown', key, true);
    document.addEventListener('click', click, true);
    window.addEventListener('blur', cancel);
    let frame = 0;
    const tick = () => {
      const p = move.pointer;
      if (p?.dragging) {
        scrollEdge(move.group, p.y);
        update(move, config, p.x, p.y);
      }
      if (p) frame = requestAnimationFrame(tick);
    };
    if (move.pointer) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', key, true);
      document.removeEventListener('click', click, true);
      window.removeEventListener('blur', cancel);
    };
  });

  function grip(id: string): AccordionHeadDragHandleProps | undefined {
    if (
      !config ||
      !ids?.has(id) ||
      !config.order.some((other, i) => other !== id && config.canMove(id, i))
    )
      return;
    return {
      'aria-label': config.handleLabel(id),
      'aria-describedby': help,
      'aria-pressed': active === id,
      className: 'chayns-accordion__reorder',
      onPointerDown(event) {
        if (event.button !== 0 || !event.isPrimary) return;
        suppressClick.current = false;
        if (current.current) return;
        const move = start(id, event.currentTarget);
        if (!move) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        move.pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
      },
      onPointerMove(event) {
        const p = current.current?.pointer;
        if (p?.id !== event.pointerId) return;
        if (!p.dragging && Math.hypot(event.clientX - p.x, event.clientY - p.y) < 5) return;
        p.dragging = true;
        p.x = event.clientX;
        p.y = event.clientY;
      },
      onPointerUp(event) {
        const move = current.current;
        if (move?.pointer?.id !== event.pointerId) return;
        suppressClick.current = true;
        if (!move.pointer.dragging) {
          delete move.pointer;
          return;
        }
        update(move, config, event.clientX, event.clientY);
        finish(true);
      },
      onPointerCancel: () => finish(),
      onLostPointerCapture: () => {
        if (current.current?.pointer) finish();
      },
      onContextMenu: (event) => event.preventDefault(),
      onClick(event) {
        if (event.detail && suppressClick.current) {
          suppressClick.current = false;
          return;
        }
        if (current.current) finish(true);
        else start(id, event.currentTarget);
      },
      onKeyDown(event) {
        const move = current.current;
        if (!move || move.pointer || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
        event.preventDefault();
        const step = event.key === 'ArrowDown' ? 1 : -1;
        for (let i = move.index + step; i >= 0 && i < config.order.length; i += step) {
          if (config.order[i] === id || config.canMove(id, i)) {
            show(move, config, i);
            break;
          }
        }
      },
    };
  }
  return {
    grip: config ? grip : undefined,
    feedback: config ? (
      <div className="chayns-accordion-group__feedback">
        <span id={help}>{config.instructions}</span>
        <span role="status">{message}</span>
      </div>
    ) : null,
  };
}
