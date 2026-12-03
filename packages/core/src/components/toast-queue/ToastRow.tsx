import { useCallback, useEffect, useRef, useState } from 'react';

import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import type { ButtonIcon as Icon } from '../button/Button.types.js';
import type { ToastItem, ToastTone } from './ToastQueue.types.js';

const EXPIRY_MS = 3500;
const icons: Record<ToastTone, Icon> = {
  neutral: 'fa-circle-info',
  success: 'fa-circle-check',
  warning: 'fa-triangle-exclamation',
  error: 'fa-circle-exclamation',
};

interface ToastRowProps {
  item: ToastItem;
  onDismiss: (id: string) => void;
  onExit: (element: HTMLDivElement) => void;
}

function ToastRow({ item, onDismiss, onExit }: ToastRowProps) {
  const [closing, setClosing] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const { id, tone = 'neutral', title, description, dismissLabel, action } = item;
  const handleClose = useCallback(() => {
    if (root.current) onExit(root.current);
    setClosing(true);
  }, [onExit]);

  useEffect(() => {
    const row = root.current;
    const view = row?.ownerDocument.defaultView;
    if (closing || action != null || !row || !view) return;
    let timer: ReturnType<typeof setTimeout>;
    function schedule() {
      clearTimeout(timer);
      if (
        row!.ownerDocument.hidden ||
        !row!.ownerDocument.hasFocus() ||
        row!.matches(':hover, :focus-within')
      )
        return;
      timer = setTimeout(handleClose, EXPIRY_MS);
    }
    const rowEvents = ['pointerenter', 'pointerleave', 'focusin', 'focusout'];
    for (const event of rowEvents) row.addEventListener(event, schedule);
    view.addEventListener('focus', schedule);
    view.addEventListener('blur', schedule);
    row.ownerDocument.addEventListener('visibilitychange', schedule);
    schedule();
    return () => {
      clearTimeout(timer);
      for (const event of rowEvents) row.removeEventListener(event, schedule);
      view.removeEventListener('focus', schedule);
      view.removeEventListener('blur', schedule);
      row.ownerDocument.removeEventListener('visibilitychange', schedule);
    };
  }, [closing, action, handleClose]);

  useEffect(() => {
    const row = root.current;
    if (!closing || !row) return;
    const time = getComputedStyle(row).transitionDuration.split(',')[0]?.trim() ?? '0s';
    const delay = Number.parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
    const timer = setTimeout(() => onDismiss(id), delay);
    return () => clearTimeout(timer);
  }, [closing, id, onDismiss]);

  return (
    <div
      ref={root}
      className="chayns-toast-queue__row"
      data-tone={tone}
      data-closing={closing || undefined}
      inert={closing}
    >
      <span className="chayns-toast-queue__icon">
        <ButtonIcon icon={icons[tone]} />
      </span>
      <div className="chayns-toast-queue__text">
        <div>{title}</div>
        {description ? <div className="chayns-toast-queue__description">{description}</div> : null}
      </div>
      {action}
      <button
        type="button"
        className="chayns-toast-queue__dismiss"
        aria-label={dismissLabel}
        onClick={handleClose}
      >
        <ButtonIcon icon="fa-xmark" />
      </button>
    </div>
  );
}
ToastRow.displayName = 'ToastRow';
export default ToastRow;
