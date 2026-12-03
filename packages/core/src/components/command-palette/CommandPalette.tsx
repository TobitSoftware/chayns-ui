import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import type { KeyboardEvent } from 'react';

import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import type { CommandPaletteProps } from './CommandPalette.types.js';

const CommandPalette = forwardRef<HTMLDialogElement, CommandPaletteProps>(function CommandPalette(
  {
    open,
    openerRef,
    query,
    commands,
    labels,
    onOpenChange,
    onQueryChange,
    onCommand,
    onCancel,
    onClick,
    onKeyDown,
    className,
    ...dialogProps
  },
  ref,
) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  useImperativeHandle(ref, () => dialogRef.current!, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      dialog.removeAttribute('data-closing');
      if (!dialog.open) {
        const active = dialog.ownerDocument.activeElement;
        previousFocus.current =
          openerRef?.current ?? (active instanceof HTMLElement ? active : null);
        dialog.showModal();
        inputRef.current?.focus();
      }
      return;
    }
    if (!dialog.open) return;
    dialog.setAttribute('data-closing', '');
    const time = getComputedStyle(dialog).getPropertyValue('--dur-medium-out').trim();
    const duration = Number.parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
    const timer = setTimeout(
      () => {
        dialog.close();
        if (previousFocus.current?.isConnected) previousFocus.current.focus();
        previousFocus.current = null;
      },
      Number.isFinite(duration) ? duration : 0,
    );
    return () => clearTimeout(timer);
  }, [open, openerRef]);

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('.chayns-command-palette__command'),
    );
    if (!buttons.length) return;
    if (event.target === inputRef.current) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        buttons[0]?.focus();
      }
      return;
    }
    if (!(event.target instanceof HTMLButtonElement)) return;
    const index = buttons.indexOf(event.target);
    if (index < 0) return;
    event.preventDefault();
    if (index === 0 && event.key === 'ArrowUp') {
      inputRef.current?.focus();
      return;
    }
    const next = index + (event.key === 'ArrowDown' ? 1 : -1);
    buttons[next]?.focus();
  }

  return (
    // The modal surface handles Escape, arrow navigation and backdrop pointer dismissal.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <dialog
      {...dialogProps}
      ref={dialogRef}
      className={['chayns-command-palette', className].filter(Boolean).join(' ')}
      onCancel={(event) => {
        onCancel?.(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        onOpenChange(false);
      }}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && event.target === event.currentTarget) onOpenChange(false);
      }}
      onKeyDown={handleKeys}
    >
      <div className="chayns-command-palette__content" inert={!open}>
        <div className="chayns-command-palette__search">
          <ButtonIcon icon="fa-magnifying-glass" />
          <input
            type="search"
            ref={inputRef}
            aria-label={labels.search}
            placeholder={labels.search}
            value={query}
            onChange={(event) => onQueryChange(event.currentTarget.value)}
          />
          <button
            type="button"
            className="chayns-command-palette__close"
            aria-label={labels.close}
            onClick={() => onOpenChange(false)}
          >
            {labels.escapeHint}
          </button>
        </div>
        <div className="chayns-command-palette__results">
          {commands.length ? (
            commands.map(({ id, label, category, shortcut, icon }) => (
              <button
                type="button"
                className="chayns-command-palette__command"
                key={id}
                onClick={() => {
                  onOpenChange(false);
                  onCommand(id);
                }}
              >
                <span className="chayns-command-palette__icon">
                  <ButtonIcon icon={icon} />
                </span>
                <span className="chayns-command-palette__label">
                  <span>{label}</span>
                  {category ? (
                    <span className="chayns-command-palette__category">{category}</span>
                  ) : null}
                </span>
                {shortcut ? <kbd>{shortcut}</kbd> : null}
              </button>
            ))
          ) : (
            <p className="chayns-command-palette__empty" role="status">
              {labels.empty}
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
});
CommandPalette.displayName = 'CommandPalette';

export default CommandPalette;
