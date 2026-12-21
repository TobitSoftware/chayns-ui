import Badge from '../badge/Badge.js';
import {
  Component,
  forwardRef,
  useCallback,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

import { composeNativeRefs } from '../../utils/native-ref.js';
import Icon from '../icon/Icon.js';
import { TooltipBase } from '../tooltip/Tooltip.js';
import { SegmentedControlContext, useSegmentedControlContext } from './SegmentedControlContext.js';
import type { SegmentedControlProps, SegmentProps } from './SegmentedControl.types.js';

function getOrderedSegments(segments: Map<string, HTMLButtonElement>) {
  return [...segments.entries()]
    .filter(([, element]) => !element.disabled)
    .sort(([, first], [, second]) => {
      const position = first.compareDocumentPosition(second);
      return position & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
}

interface SegmentMotionProps {
  activeLabelOnly: boolean;
  selectedValue: string;
  capture: () => Map<HTMLButtonElement, DOMRect>;
  animate: (snapshot: Map<HTMLButtonElement, DOMRect>) => void;
  children: ReactNode;
}

class SegmentMotion extends Component<SegmentMotionProps> {
  override getSnapshotBeforeUpdate(previous: SegmentMotionProps) {
    return this.props.activeLabelOnly &&
      previous.activeLabelOnly &&
      previous.selectedValue !== this.props.selectedValue
      ? this.props.capture()
      : null;
  }

  override componentDidUpdate(
    _previous: SegmentMotionProps,
    _state: unknown,
    snapshot: Map<HTMLButtonElement, DOMRect> | null,
  ) {
    if (snapshot) this.props.animate(snapshot);
  }

  override render() {
    return this.props.children;
  }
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
    if (!control.activeLabelOnly || !labelElement) return undefined;
    function updateTruncation() {
      if (labelElement) setTruncated(labelElement.scrollWidth > labelElement.clientWidth + 1);
    }
    updateTruncation();
    const observer =
      typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(updateTruncation);
    observer?.observe(labelElement);
    return () => observer?.disconnect();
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
      {control.activeLabelOnly ? (
        <>
          <span className="chayns-segmented-control__segment-label" ref={labelRef}>
            {label}
          </span>
          <span aria-hidden="true" className="chayns-segmented-control__label-measure">
            {label}
          </span>
        </>
      ) : (
        label
      )}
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
    const segmentsElement = useRef<HTMLDivElement>(null);
    const [reservedWidth, setReservedWidth] = useState<number>();
    const positionAnimations = useRef(new Map<HTMLButtonElement, Animation>());
    const [indicator, setIndicator] = useState({ offset: 0, width: 0 });
    const [registryVersion, setRegistryVersion] = useState(0);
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

    useLayoutEffect(() => {
      const animations = positionAnimations.current;
      const container = segmentsElement.current;
      return () => {
        animations.forEach((animation) => animation.cancel());
        animations.clear();
        container?.removeAttribute('data-animating');
      };
    }, [activeLabelOnly]);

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
      const container = segmentsElement.current;
      if (!activeLabelOnly || !container) return undefined;
      const buttons = [...segments.current.values()];
      const measures = buttons.map((button) =>
        button.querySelector<HTMLElement>('.chayns-segmented-control__label-measure'),
      );
      function updateWidth() {
        if (!container) return;
        const containerStyle = getComputedStyle(container);
        const number = (value: string) => Number.parseFloat(value) || 0;
        const zoom = container.currentCSSZoom ?? 1;
        const base = buttons.reduce((total, button) => {
          const style = getComputedStyle(button);
          const icon = button.querySelector<HTMLElement>('.chayns-icon');
          return (
            total +
            (icon?.getBoundingClientRect().width ?? 0) / zoom +
            number(style.paddingLeft) +
            number(style.paddingRight) +
            number(style.borderLeftWidth) +
            number(style.borderRightWidth)
          );
        }, 0);
        const labelSpace = Math.max(
          0,
          ...measures.map((measure, index) => {
            const button = buttons[index];
            return measure && button
              ? measure.getBoundingClientRect().width / zoom +
                  number(getComputedStyle(button).columnGap)
              : 0;
          }),
        );
        const width =
          base +
          labelSpace +
          Math.max(0, buttons.length - 1) * number(containerStyle.columnGap) +
          number(containerStyle.paddingLeft) +
          number(containerStyle.paddingRight);
        setReservedWidth((current) => (current === width ? current : width));
      }
      updateWidth();
      const observer =
        typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(updateWidth);
      measures.forEach((measure) => {
        if (measure) observer?.observe(measure);
      });
      buttons.forEach((button) => {
        observer?.observe(button);
        const icon = button.querySelector('.chayns-icon');
        if (icon) observer?.observe(icon);
      });
      return () => observer?.disconnect();
    }, [activeLabelOnly, children, registryVersion]);

    const capturePositions = useCallback(
      () =>
        new Map(
          [...segments.current.values()].map((segment) => [
            segment,
            segment.getBoundingClientRect(),
          ]),
        ),
      [],
    );
    const animatePositions = useCallback((previous: Map<HTMLButtonElement, DOMRect>) => {
      const container = segmentsElement.current;
      positionAnimations.current.forEach((animation) => animation.cancel());
      positionAnimations.current.clear();
      container?.removeAttribute('data-animating');
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      const styles = getComputedStyle(container ?? document.documentElement);
      const durationText = styles.getPropertyValue('--dur-spring').trim();
      const duration = durationText.endsWith('ms')
        ? Number.parseFloat(durationText)
        : Number.parseFloat(durationText) * 1000;
      const easing = styles.getPropertyValue('--spring-default').trim();
      if (!Number.isFinite(duration) || !easing) return;
      for (const [button, oldRect] of previous) {
        if (!button.isConnected || typeof button.animate !== 'function') continue;
        const currentRect = button.getBoundingClientRect();
        const x = (oldRect.left - currentRect.left) / (button.currentCSSZoom ?? 1);
        if (x) {
          const animation = button.animate(
            [{ transform: `translateX(${x}px)` }, { transform: 'translateX(0)' }],
            {
              duration,
              easing,
            },
          );
          positionAnimations.current.set(button, animation);
          container?.setAttribute('data-animating', '');
          const settle = () => {
            if (positionAnimations.current.get(button) === animation)
              positionAnimations.current.delete(button);
            if (positionAnimations.current.size === 0) container?.removeAttribute('data-animating');
          };
          animation.onfinish = settle;
          animation.oncancel = settle;
        }
      }
    }, []);

    useLayoutEffect(() => {
      const enabled = getOrderedSegments(segments.current);
      const valid = enabled.some(([segmentValue]) => segmentValue === selectedValue);
      const next = valid ? selectedValue : enabled[0]?.[0];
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

    const moveFocus = useCallback(
      (currentValue: string, key: string) => {
        const enabledSegments = getOrderedSegments(segments.current);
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

        // Native focus can leave a partially visible icon clipped. Scroll only this strip.
        const strip = segmentsElement.current;
        if (activeLabelOnly && strip && strip.scrollWidth > strip.clientWidth) {
          const inset = Number.parseFloat(getComputedStyle(strip).paddingLeft) || 0;
          const start = nextElement.offsetLeft - inset;
          const end = nextElement.offsetLeft + nextElement.offsetWidth + inset;
          strip.scrollLeft = Math.min(start, Math.max(strip.scrollLeft, end - strip.clientWidth));
        }
      },
      [activeLabelOnly, selectValue],
    );

    useLayoutEffect(() => {
      const container = segmentsElement.current;
      const selectedSegment = segments.current.get(selectedValue);

      if (container === null || selectedSegment === undefined || !selection.valid) {
        setIndicator((current) => (current.width === 0 ? current : { offset: 0, width: 0 }));
        return undefined;
      }

      const observedContainer = container;
      const observedSegment = selectedSegment;

      function updateIndicator() {
        const style = getComputedStyle(observedContainer);
        const origin =
          (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.borderLeftWidth) || 0);
        const zoom = observedContainer.currentCSSZoom ?? 1;
        const bounds = observedSegment.getBoundingClientRect();
        const containerBounds = observedContainer.getBoundingClientRect();
        // The highlight follows the layout position while the button's own motion runs.
        const transform = positionAnimations.current.has(observedSegment)
          ? getComputedStyle(observedSegment).transform
          : 'none';
        const motionOffset = transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41;

        const nextIndicator = {
          offset:
            (bounds.left - containerBounds.left) / zoom +
            observedContainer.scrollLeft -
            origin -
            motionOffset,
          width: bounds.width / zoom,
        };
        setIndicator((current) =>
          current.offset === nextIndicator.offset && current.width === nextIndicator.width
            ? current
            : nextIndicator,
        );
      }

      updateIndicator();

      if (typeof ResizeObserver === 'undefined') {
        return undefined;
      }

      const observer = new ResizeObserver(updateIndicator);
      observer.observe(observedContainer, { box: 'border-box' });
      for (const segment of segments.current.values()) {
        observer.observe(segment, { box: 'border-box' });
      }

      return () => observer.disconnect();
    }, [registryVersion, selectedValue, selection.valid]);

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
          <SegmentMotion
            activeLabelOnly={activeLabelOnly}
            selectedValue={selectedValue}
            capture={capturePositions}
            animate={animatePositions}
          >
            <div
              className="chayns-segmented-control__segments"
              ref={segmentsElement}
              style={
                activeLabelOnly && reservedWidth !== undefined
                  ? { width: reservedWidth }
                  : undefined
              }
            >
              <span
                aria-hidden="true"
                className="chayns-segmented-control__indicator"
                style={{
                  transform: `translateX(${indicator.offset}px)`,
                  width: indicator.width,
                  // Constrain the old width immediately, before ResizeObserver remeasures it.
                  maxWidth: activeLabelOnly
                    ? `max(var(--chayns-segment-min), 100% - 2 * var(--k4) - ${indicator.offset}px)`
                    : undefined,
                }}
              />
              {children}
            </div>
          </SegmentMotion>
        </div>
      </SegmentedControlContext.Provider>
    );
  },
);

const SegmentedControl = Object.assign(SegmentedControlRoot, { Segment });

Segment.displayName = 'SegmentedControl.Segment';
SegmentedControlRoot.displayName = 'SegmentedControl';

export default SegmentedControl;
