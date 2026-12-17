import { useEffect, useLayoutEffect, type RefObject } from 'react';

import { closestModal } from './usePopupPortal.js';
import { closestOpenPopover, getPopupTopLayerOrder } from './usePopupTopLayer.js';

const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

interface OpenPopup {
  id: string;
  trigger: HTMLElement | null;
}

const stacks = new WeakMap<Document, OpenPopup[]>();

interface PopupDismissal {
  id: string;
  open: boolean;
  trigger: HTMLElement | null;
  interactive: boolean;
  closeOnEscape: boolean;
  closeOnOutsidePress: boolean;
  dismissSubmenu: RefObject<(() => void) | null>;
  setOpen: (open: boolean, restore?: boolean) => void;
}

export function usePopupDismissal({
  id,
  open,
  trigger,
  interactive,
  closeOnEscape,
  closeOnOutsidePress,
  dismissSubmenu,
  setOpen,
}: PopupDismissal) {
  const ownerDocument = trigger?.ownerDocument ?? (interactive ? undefined : globalThis.document);

  useClientLayoutEffect(() => {
    if (!open || !ownerDocument) return;
    const stack = stacks.get(ownerDocument) ?? [];
    const entry = { id, trigger };
    stacks.set(ownerDocument, stack);
    stack.push(entry);

    return () => {
      stack.splice(stack.indexOf(entry), 1);
      if (!stack.length) stacks.delete(ownerDocument);
    };
  }, [id, open, ownerDocument, trigger]);

  useEffect(() => {
    if (!open || !ownerDocument) return;
    const view = ownerDocument.defaultView;
    if (!view) return;
    let tabCheck: ReturnType<typeof setTimeout> | undefined;
    let tabbing = false;

    const content = () => ownerDocument.getElementById(id);
    const contains = (target: Node | null) => {
      const surface = content();
      if (trigger?.contains(target) || surface?.contains(target)) return true;

      // Descendant Popup surfaces can be siblings in a shared portal container.
      const stack = stacks.get(ownerDocument) ?? [];
      let current = stack.find((entry) => ownerDocument.getElementById(entry.id)?.contains(target));
      const visited = new Set<OpenPopup>();
      while (current && !visited.has(current)) {
        if (surface?.contains(current.trigger)) return true;
        visited.add(current);
        const childTrigger = current.trigger;
        current = stack.find((entry) =>
          ownerDocument.getElementById(entry.id)?.contains(childTrigger),
        );
      }
      return false;
    };

    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' && event.key !== 'Tab') return;
      const target = event.target instanceof view.Element ? event.target : null;
      const eventModal = closestModal(target);
      const candidates = stacks
        .get(ownerDocument)
        ?.filter(
          (entry) =>
            closestModal(entry.trigger) === eventModal && ownerDocument.getElementById(entry.id),
        );
      const hostPopover = closestOpenPopover(target);
      if (hostPopover && !hostPopover.hasAttribute('data-chayns-popup-top-layer')) {
        if (!trigger || !hostPopover.contains(trigger)) return;
      }

      let promotedId: string | undefined;
      let topOrder = 0;
      for (const entry of candidates ?? []) {
        const surface = ownerDocument.getElementById(entry.id);
        const order = surface ? getPopupTopLayerOrder(surface) : 0;
        if (order > topOrder) {
          topOrder = order;
          promotedId = entry.id;
        }
      }
      if ((promotedId ?? candidates?.at(-1)?.id) !== id) return;

      if (event.key === 'Escape' && !event.defaultPrevented) {
        if (dismissSubmenu.current) {
          event.preventDefault();
          dismissSubmenu.current();
        } else if (closeOnEscape) {
          event.preventDefault();
          setOpen(false);
        } else if (interactive && (eventModal || hostPopover)) {
          // A disabled dismissal must not pass Escape through to a lower native layer.
          event.preventDefault();
        }
      }

      if (event.key === 'Tab' && !interactive) setOpen(false, false);
      if (event.key === 'Tab' && interactive && !event.defaultPrevented) {
        tabbing = true;
        clearTimeout(tabCheck);
        tabCheck = setTimeout(() => {
          tabbing = false;
          const focused = ownerDocument.activeElement;
          if (focused === trigger || !contains(focused)) setOpen(false, false);
        }, 0);
      }
    };
    const outside = (event: PointerEvent) => {
      if (closeOnOutsidePress && event.target instanceof view.Node && !contains(event.target))
        setOpen(false, false);
    };
    const menuAction = (event: MouseEvent) => {
      if (interactive || event.defaultPrevented || !(event.target instanceof view.Element)) return;
      const item = event.target.closest('[role="menuitem"]');
      if (item && content()?.contains(item)) setOpen(false);
    };
    const focusOutside = (event: FocusEvent) => {
      if (
        interactive &&
        !tabbing &&
        !trigger?.closest('dialog:not([open])') &&
        event.target instanceof view.Node &&
        !contains(event.target)
      ) {
        setOpen(false, false);
      }
    };

    ownerDocument.addEventListener('keydown', key);
    ownerDocument.addEventListener('pointerdown', outside);
    ownerDocument.addEventListener('click', menuAction);
    ownerDocument.addEventListener('focusin', focusOutside);
    return () => {
      clearTimeout(tabCheck);
      ownerDocument.removeEventListener('keydown', key);
      ownerDocument.removeEventListener('pointerdown', outside);
      ownerDocument.removeEventListener('click', menuAction);
      ownerDocument.removeEventListener('focusin', focusOutside);
    };
  }, [
    closeOnEscape,
    closeOnOutsidePress,
    dismissSubmenu,
    id,
    interactive,
    open,
    ownerDocument,
    setOpen,
    trigger,
  ]);
}
