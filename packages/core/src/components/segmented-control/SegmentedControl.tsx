import { forwardRef, useCallback, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';

import { composeNativeRefs } from '../../utils/native-ref.js';
import Badge from '../badge/Badge.js';
import Icon from '../icon/Icon.js';
import { TooltipBase } from '../tooltip/Tooltip.js';
import { SegmentedControlContext, useSegmentedControlContext } from './SegmentedControlContext.js';
import type { SegmentedControlProps, SegmentProps } from './SegmentedControl.types.js';

function getOrderedSegments(segments: Map<string, HTMLButtonElement>) {
  return [...segments.entries()].sort(([, first], [, second]) => {
    const position = first.compareDocumentPosition(second);
    return position & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
}

const Segment = forwardRef<HTMLButtonElement, SegmentProps>(function Segment(
  { children, count, className, disabled, icon, onClick, onKeyDown, value, ...buttonProps },
  ref,
) {
  const control = useSegmentedControlContext();
  const localRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [truncated, setTruncated] = useState(false);
  const isSelected = control.value === value;
  if (control.activeLabelOnly && (!icon || typeof children !== 'string' || !children.trim())) {
    throw new Error(
      'SegmentedControl activeLabelOnly requires an icon and non-empty text in every Segment.',
    );
  }
  const resolvedClassName = [
    'chayns-segmented-control__segment',
    isSelected ? 'chayns-segmented-control__segment--selected' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const registerSegment = control.registerSegment;
  const notify = control.notify;
  useLayoutEffect(() => notify(), [disabled, notify]);

  useLayoutEffect(() => {
    if (localRef.current === null) {
      return undefined;
    }

    return registerSegment(value, localRef.current);
  }, [registerSegment, value]);

  const setRef = useMemo(() => composeNativeRefs(localRef, ref), [ref]);

  useLayoutEffect(() => {
    const labelElement = labelRef.current;
    const slot = labelElement?.parentElement;
    if (!control.activeLabelOnly || !slot || !labelElement) return undefined;

    const updateTruncation = () => {
      const resizing = slot
        .getAnimations?.()
        .some(
          (animation) =>
            'transitionProperty' in animation &&
            animation.transitionProperty === 'grid-template-columns' &&
            animation.playState !== 'finished',
        );
      slot.toggleAttribute('data-resizing', Boolean(resizing));
      if (isSelected) {
        setTruncated(!resizing && labelElement.scrollWidth > labelElement.clientWidth + 1);
      }
    };
    updateTruncation();
    const observer =
      typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(updateTruncation);
    observer?.observe(labelElement);
    slot.addEventListener('transitionrun', updateTruncation);
    slot.addEventListener('transitionend', updateTruncation);
    slot.addEventListener('transitioncancel', updateTruncation);
    return () => {
      observer?.disconnect();
      slot.removeAttribute('data-resizing');
      slot.removeEventListener('transitionrun', updateTruncation);
      slot.removeEventListener('transitionend', updateTruncation);
      slot.removeEventListener('transitioncancel', updateTruncation);
    };
  }, [children, count, control.activeLabelOnly, isSelected]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) {
      return;
    }

    const keys = ['ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'End', 'Home'];

    if (keys.includes(event.key)) {
      event.preventDefault();
      control.moveFocus(value, event.key);
    }
  }

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (!event.defaultPrevented) {
      control.selectValue(value);
    }
  }

  const label =
    count === undefined ? (
      children
    ) : (
      <>
        {children}{' '}
        <Badge size="sm" tone="neutral" disableHover>
          {count}
        </Badge>
      </>
    );
  const button = (
    <button
      {...buttonProps}
      aria-checked={isSelected}
      className={resolvedClassName}
      disabled={disabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      ref={setRef}
      role="radio"
      tabIndex={control.entryValue === value ? 0 : -1}
      type="button"
    >
      {icon ? <Icon icon={icon} /> : null}
      <span className="chayns-segmented-control__label-slot">
        <span className="chayns-segmented-control__segment-label" ref={labelRef}>
          {label}
        </span>
      </span>
    </button>
  );
  return control.activeLabelOnly ? (
    <TooltipBase
      content={children}
      describe={false}
      enabled={!disabled && (!isSelected || truncated)}
      followMotion
    >
      {button}
    </TooltipBase>
  ) : (
    button
  );
});

const SegmentedControlRoot = forwardRef<HTMLDivElement, SegmentedControlProps>(
  function SegmentedControlRoot(
    {
      activeLabelOnly = false,
      children,
      className,
      defaultValue,
      label,
      onValueChange,
      value,
      ...rootProps
    },
    ref,
  ) {
    const labelId = useId();
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const segments = useRef(new Map<string, HTMLButtonElement>());
    const [registryVersion, setRegistryVersion] = useState(0);
    const [layout, setLayout] = useState({ count: 1, index: -1 });
    const [selection, setSelection] = useState({ valid: true, entry: value ?? defaultValue });
    const lastProposal = useRef<{ value: string; next: string } | undefined>(undefined);
    const selectedValue = value ?? uncontrolledValue ?? '';
    const resolvedClassName = [
      'chayns-segmented-control',
      activeLabelOnly && 'chayns-segmented-control--active-label-only',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const selectValue = useCallback(
      (nextValue: string) => {
        if (value === undefined) {
          setUncontrolledValue(nextValue);
        }

        onValueChange?.(nextValue);
      },
      [onValueChange, value],
    );

    const notify = useCallback(() => setRegistryVersion((current) => current + 1), []);
    const registerSegment = useCallback(
      (segmentValue: string, element: HTMLButtonElement) => {
        segments.current.set(segmentValue, element);
        notify();

        return () => {
          segments.current.delete(segmentValue);
          notify();
        };
      },
      [notify],
    );

    useLayoutEffect(() => {
      const ordered = getOrderedSegments(segments.current);
      const count = ordered.length || 1;
      const index = ordered.findIndex(([key, button]) => key === selectedValue && !button.disabled);
      setLayout((current) =>
        current.count === count && current.index === index ? current : { count, index },
      );
      const valid = index >= 0;
      const next = valid ? selectedValue : ordered.find(([, button]) => !button.disabled)?.[0];
      setSelection((current) =>
        current.valid === valid && current.entry === next ? current : { valid, entry: next },
      );
      if (valid || next === undefined) {
        lastProposal.current = undefined;
        return;
      }
      if (lastProposal.current?.value === selectedValue && lastProposal.current?.next === next)
        return;
      lastProposal.current = { value: selectedValue, next };
      selectValue(next);
    }, [children, registryVersion, selectedValue, selectValue]);

    // WebKit snaps percentage transforms to device pixels at fractional zoom.
    // Preserve the actual grid track width for the equal-column variant.
    useLayoutEffect(() => {
      const button = segments.current.get(selectedValue);
      const strip = button?.parentElement;
      if (activeLabelOnly || !button || !strip) return undefined;

      const updateWidth = () => {
        // The computed border-box width is already in CSS pixels, even if the
        // engine does not expose the cumulative zoom of ancestor elements.
        const width = getComputedStyle(button).width;
        if (Math.abs(Number.parseFloat(width) - button.getBoundingClientRect().width) < 0.01) {
          strip.style.removeProperty('--chayns-segment-width');
          return;
        }

        strip.style.setProperty('--chayns-segment-width', width);
      };
      updateWidth();
      const observer =
        typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(updateWidth);
      observer?.observe(button, { box: 'border-box' });
      return () => observer?.disconnect();
    }, [activeLabelOnly, registryVersion, selectedValue]);

    const moveFocus = useCallback(
      (currentValue: string, key: string) => {
        const enabledSegments = getOrderedSegments(segments.current).filter(
          ([, button]) => !button.disabled,
        );
        const currentIndex = enabledSegments.findIndex(
          ([segmentValue]) => segmentValue === currentValue,
        );

        if (currentIndex === -1 || enabledSegments.length === 0) {
          return;
        }

        let targetIndex = currentIndex;

        if (key === 'Home') {
          targetIndex = 0;
        } else if (key === 'End') {
          targetIndex = enabledSegments.length - 1;
        } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
          targetIndex = (currentIndex - 1 + enabledSegments.length) % enabledSegments.length;
        } else if (key === 'ArrowRight' || key === 'ArrowDown') {
          targetIndex = (currentIndex + 1) % enabledSegments.length;
        }

        const nextSegment = enabledSegments[targetIndex];

        if (nextSegment === undefined) {
          return;
        }

        const [nextValue, nextElement] = nextSegment;
        selectValue(nextValue);
        nextElement.focus();
      },
      [selectValue],
    );

    const contextValue = useMemo(
      () => ({
        activeLabelOnly,
        moveFocus,
        registerSegment,
        selectValue,
        notify,
        entryValue: selection.entry,
        value: selection.valid ? selectedValue : '',
      }),
      [activeLabelOnly, moveFocus, notify, registerSegment, selectValue, selectedValue, selection],
    );

    return (
      <SegmentedControlContext.Provider value={contextValue}>
        <div
          {...rootProps}
          aria-labelledby={labelId}
          className={resolvedClassName}
          ref={ref}
          role="radiogroup"
        >
          <span className="chayns-segmented-control__label" id={labelId}>
            {label}
          </span>
          <div
            className="chayns-segmented-control__segments"
            style={
              {
                '--chayns-segment-count': layout.count,
                '--chayns-segment-index': layout.index,
              } as CSSProperties
            }
          >
            <span
              aria-hidden="true"
              hidden={layout.index < 0}
              className="chayns-segmented-control__indicator"
            />
            {children}
          </div>
        </div>
      </SegmentedControlContext.Provider>
    );
  },
);

const SegmentedControl = Object.assign(SegmentedControlRoot, { Segment });

Segment.displayName = 'SegmentedControl.Segment';
SegmentedControlRoot.displayName = 'SegmentedControl';

export default SegmentedControl;
