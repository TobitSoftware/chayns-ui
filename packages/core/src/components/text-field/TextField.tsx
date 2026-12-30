import Icon from '../icon/Icon.js';
import { composeNativeRefs } from '../../utils/native-ref.js';
import { forwardRef, useId, useRef, useMemo } from 'react';

import type { TextFieldProps } from './TextField.types.js';

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    className,
    clearLabel,
    onValueChange,
    counter,
    error,
    helpText,
    id,
    placeholder,
    size,
    unit,
    validationPending,
    ...inputProps
  },
  ref,
) {
  const field = useRef<HTMLInputElement>(null);
  const setRef = useMemo(() => composeNativeRefs(field, ref), [ref]);
  const generatedId = useId();

  const inputId = id ?? generatedId;
  const nativeSize = typeof size === 'number' ? size : undefined;
  const hasError = error !== undefined;
  const isPending = validationPending !== undefined && !hasError;
  const helpId = helpText !== undefined && !isPending ? `${inputId}-help` : undefined;
  const errorId = hasError ? `${inputId}-error` : undefined;
  const pendingId = `${inputId}-validation`;
  const unitId = unit ? `${inputId}-unit` : undefined;
  const describedBy =
    [helpId, errorId, isPending ? pendingId : undefined, unitId].filter(Boolean).join(' ') ||
    undefined;
  const inputClassName = ['chayns-text-field__input', className].filter(Boolean).join(' ');

  const canClear = !!inputProps.value && !inputProps.readOnly && !inputProps.disabled;

  function clear() {
    onValueChange?.('');
    field.current?.focus();
  }

  return (
    <div
      className={`chayns-text-field${hasError ? ' chayns-text-field--error' : ''}`}
      data-size={typeof size === 'string' ? size : undefined}
      data-unit={!!unit || undefined}
    >
      {onValueChange && clearLabel !== undefined ? (
        <div className="chayns-text-field__search">
          <Icon icon="fa-magnifying-glass" interactive={false} />
          <input
            {...inputProps}
            size={nativeSize}
            aria-busy={isPending || inputProps['aria-busy']}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            aria-label={
              inputProps['aria-label'] ?? (inputProps['aria-labelledby'] ? undefined : placeholder)
            }
            className={className}
            id={inputId}
            ref={setRef}
            placeholder={placeholder}
            onChange={(event) => {
              inputProps.onChange?.(event);
              if (!event.defaultPrevented) onValueChange(event.currentTarget.value);
            }}
            onKeyDown={(event) => {
              inputProps.onKeyDown?.(event);
              if (
                event.key === 'Escape' &&
                !event.defaultPrevented &&
                !event.nativeEvent.isComposing &&
                canClear
              ) {
                event.preventDefault();
                event.stopPropagation();
                clear();
              }
            }}
          />
          {canClear && (
            <button type="button" aria-label={clearLabel} onClick={clear}>
              <Icon icon="fa-xmark" />
            </button>
          )}
        </div>
      ) : (
        <div className="chayns-text-field__control" dir={inputProps.dir}>
          <div className="chayns-text-field__entry">
            <input
              {...inputProps}
              size={nativeSize}
              aria-busy={isPending || inputProps['aria-busy']}
              aria-describedby={describedBy}
              aria-invalid={hasError || undefined}
              className={inputClassName}
              id={inputId}
              placeholder={placeholder === undefined ? undefined : ' '}
              ref={ref}
            />
            {placeholder !== undefined ? (
              <label className="chayns-text-field__label" htmlFor={inputId}>
                {placeholder}
              </label>
            ) : null}
          </div>
          {unit && (
            <label className="chayns-text-field__unit" htmlFor={inputId}>
              <span aria-hidden="true">{unit.symbol}</span>
            </label>
          )}
        </div>
      )}
      {unit && (
        <span id={unitId} hidden>
          {unit.label}
        </span>
      )}
      {helpText !== undefined || hasError || isPending || counter !== undefined ? (
        <div className="chayns-text-field__help">
          <div>
            {helpId ? <div id={helpId}>{helpText}</div> : null}
            {isPending ? <div id={pendingId}>{validationPending}</div> : null}
            {hasError ? (
              <div className="chayns-text-field__error" id={errorId}>
                {error}
              </div>
            ) : null}
          </div>
          {counter !== undefined ? <div>{counter}</div> : null}
        </div>
      ) : null}
      <span className="chayns-text-field__validation-live" role="status">
        {isPending ? validationPending : undefined}
      </span>
    </div>
  );
});

TextField.displayName = 'TextField';

export default TextField;
