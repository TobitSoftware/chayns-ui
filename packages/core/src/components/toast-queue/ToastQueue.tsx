import { forwardRef, useCallback, useImperativeHandle, useRef } from 'react';

import ToastRow from './ToastRow.js';
import type { ToastQueueProps } from './ToastQueue.types.js';

const ToastQueue = forwardRef<HTMLElement, ToastQueueProps>(function ToastQueue(
  { className, items, onDismiss, restoreFocusRef, ...sectionProps },
  ref,
) {
  const root = useRef<HTMLElement>(null);
  useImperativeHandle(ref, () => root.current!, []);

  const onExit = useCallback(
    (element: HTMLDivElement) => {
      if (!element.contains(element.ownerDocument.activeElement)) return;
      const buttons = root.current?.querySelectorAll<HTMLButtonElement>(
        '.chayns-toast-queue__row:not([data-closing]) .chayns-toast-queue__dismiss',
      );
      const next = Array.from(buttons ?? []).find((button) => !element.contains(button));
      (next ?? restoreFocusRef?.current)?.focus();
    },
    [restoreFocusRef],
  );

  return (
    <section
      {...sectionProps}
      aria-live={sectionProps['aria-live'] ?? 'polite'}
      aria-relevant={sectionProps['aria-relevant'] ?? 'additions'}
      className={['chayns-toast-queue', className].filter(Boolean).join(' ')}
      ref={root}
    >
      {items.slice(0, 3).map((item) => (
        <ToastRow key={item.id} item={item} onDismiss={onDismiss} onExit={onExit} />
      ))}
    </section>
  );
});
ToastQueue.displayName = 'ToastQueue';
export default ToastQueue;
