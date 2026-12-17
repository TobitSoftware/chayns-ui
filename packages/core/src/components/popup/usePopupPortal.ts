import { useEffect, useLayoutEffect, useState } from 'react';

const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const SCOPE_SELECTOR = '.chayns-ui';

export function closestModal(element: Element | null) {
  try {
    return element?.closest<HTMLDialogElement>('dialog:modal') ?? null;
  } catch {
    // An older engine exposes dialog.open without exposing its modal state.
    return element?.closest<HTMLDialogElement>('dialog[open]') ?? null;
  }
}

function resolveTarget(trigger: HTMLElement, context: HTMLElement | null) {
  const { ownerDocument } = trigger;
  const modal = closestModal(trigger);
  const scope = trigger.closest<HTMLElement>(SCOPE_SELECTOR);

  if (
    context?.isConnected &&
    context.ownerDocument === ownerDocument &&
    closestModal(context) === modal &&
    (!scope || context.closest(SCOPE_SELECTOR) === scope)
  ) {
    return context;
  }

  if (scope && closestModal(scope) === modal) return scope;
  return modal ?? ownerDocument.body;
}

/** Resolve after refs and the enclosing dialog's layout effects have committed. */
export function usePopupPortal(
  trigger: HTMLElement | null,
  context: HTMLElement | null,
  open: boolean,
  onClose: () => void,
) {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useClientLayoutEffect(() => {
    if (!open) {
      setTarget(null);
      return;
    }

    if (!trigger?.isConnected) {
      // Ref callbacks can detach one trigger and register another during the same commit.
      let pending = true;
      queueMicrotask(() => {
        if (pending) setTarget(null);
      });
      return () => {
        pending = false;
      };
    }

    const dialog = trigger.closest('dialog');
    let current: HTMLElement | null = null;
    const update = () => {
      // A replacement trigger can detach before its ref update commits.
      if (!trigger.isConnected && dialog?.isConnected) return;

      const next =
        trigger.isConnected && !trigger.closest('dialog:not([open])')
          ? resolveTarget(trigger, context)
          : null;

      if (current && !next) onClose();
      current = next;
      setTarget(next);
    };

    // Resolve before paint. Subsequent dialog mutations use the same target rules.
    update();
    if (!dialog) return;

    const observer = new MutationObserver(update);
    for (let ancestor: HTMLElement | null = dialog; ancestor; ancestor = ancestor.parentElement) {
      const isDialog = ancestor.matches('dialog');
      observer.observe(ancestor, {
        childList: true,
        attributes: isDialog,
        ...(isDialog ? { attributeFilter: ['open'] } : {}),
      });
    }

    return () => observer.disconnect();
  }, [context, onClose, open, trigger]);

  return open ? target : null;
}
