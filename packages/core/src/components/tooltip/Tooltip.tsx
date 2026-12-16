import { usePortalTarget } from '../theme-scope/ThemeScope.js';
import {
  cloneElement,
  forwardRef,
  Fragment,
  isValidElement,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { Ref } from 'react';
import { createPortal } from 'react-dom';
import { useOverlayPosition } from '../../hooks/useOverlayPosition.js';
import { composeNativeRefs } from '../../utils/native-ref.js';
import { useTooltipInteraction } from './hooks/useTooltipInteraction.js';
import { tooltipTriggerProps } from './tooltip-trigger-props.js';
import type { TooltipProps, TooltipTriggerProps } from './Tooltip.types.js';

// Fixed anchor gap in the verified Bodywork .tipbox reference.
const ANCHOR_GAP = 9;

interface TooltipBaseProps extends TooltipProps {
  enabled?: boolean;
  describe?: boolean;
  followMotion?: boolean;
}

const TooltipBase = forwardRef<HTMLElement, TooltipBaseProps>(function TooltipBase(
  { children, content, enabled = true, describe = true, followMotion = false, ...nativeProps },
  ref,
) {
  const id = useId();
  const portalTarget = usePortalTarget();
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const surface = useRef<HTMLSpanElement>(null);
  const interaction = useTooltipInteraction(trigger, surface);
  const { blur, focus } = interaction;
  useOverlayPosition(
    surface,
    trigger,
    enabled && interaction.open,
    'top',
    ANCHOR_GAP,
    false,
    followMotion,
  );

  useEffect(() => {
    if (!enabled) blur();
    else if (trigger && document.activeElement === trigger) focus();
  }, [enabled, trigger, blur, focus]);

  const child = isValidElement<TooltipTriggerProps>(children) ? children : undefined;
  const descriptorRef = child
    ? (Object.getOwnPropertyDescriptor(child, 'ref')?.value as Ref<HTMLElement> | undefined)
    : undefined;
  const childRef = child?.props.ref ?? descriptorRef;
  const mergedRef = useMemo(() => composeNativeRefs(childRef, setTrigger, ref), [childRef, ref]);
  if (!child || child.type === Fragment || (enabled && child.props.disabled))
    throw new Error('Tooltip requires one enabled ref-/native-prop-capable trigger element.');

  const props = tooltipTriggerProps(child.props, nativeProps);
  const description = [
    ...new Set(
      [
        child.props['aria-describedby'],
        nativeProps['aria-describedby'],
        describe && enabled ? id : undefined,
      ]
        .filter(Boolean)
        .flatMap((value) => value?.split(/\s+/) ?? []),
    ),
  ].join(' ');
  const triggerProps: TooltipTriggerProps = {
    ...props,
    ref: mergedRef,
    'aria-describedby': description || undefined,
    onPointerEnter: (event) => {
      props.onPointerEnter?.(event);
      if (enabled && !event.defaultPrevented) interaction.enter();
    },
    onPointerLeave: (event) => {
      props.onPointerLeave?.(event);
      if (enabled && !event.defaultPrevented) interaction.leave(event.relatedTarget);
    },
    onFocus: (event) => {
      props.onFocus?.(event);
      if (enabled && !event.defaultPrevented) interaction.focus();
    },
    onBlur: (event) => {
      props.onBlur?.(event);
      if (enabled && !event.defaultPrevented) interaction.blur();
    },
    onClick: (event) => {
      props.onClick?.(event);
      if (enabled && !event.defaultPrevented) interaction.enter();
    },
    onKeyDown: (event) => {
      props.onKeyDown?.(event);
      if (enabled && !event.defaultPrevented && interaction.open && event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        interaction.dismiss();
      }
    },
  };
  const triggerElement = cloneElement(child, triggerProps);
  return (
    <>
      {triggerElement}
      {trigger && typeof document !== 'undefined'
        ? createPortal(
            <span
              aria-hidden={!describe || !enabled || !interaction.open}
              className={`chayns-tooltip${enabled && interaction.open ? ' chayns-tooltip--open' : ''}`}
              id={id}
              onPointerLeave={(event) => interaction.leave(event.relatedTarget)}
              ref={surface}
              role="tooltip"
            >
              {content}
            </span>,
            portalTarget ?? document.body,
          )
        : null}
    </>
  );
});
TooltipBase.displayName = 'TooltipBase';

const Tooltip = forwardRef<HTMLElement, TooltipProps>(function Tooltip(props, ref) {
  return <TooltipBase {...props} ref={ref} />;
});
Tooltip.displayName = 'Tooltip';
export { TooltipBase };
export default Tooltip;
