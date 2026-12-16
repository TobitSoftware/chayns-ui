import { usePortalTarget } from '../theme-scope/ThemeScope.js';
import {
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import PopupSubmenu, { PopupSections } from './PopupSubmenu.js';
import { createPortal } from 'react-dom';
import { composeNativeRefs } from '../../utils/native-ref.js';
import { useOverlayPosition } from '../../hooks/useOverlayPosition.js';
import type { ComponentPropsWithRef, Ref } from 'react';
import type { PopupContentProps, PopupProps, PopupTriggerProps } from './Popup.types.js';

interface PopupContextValue {
  dismissSubmenu: React.MutableRefObject<(() => void) | null>;
  contentId: string;
  open: boolean;
  setOpen: (open: boolean, restore?: boolean) => void;
  setTriggerElement: (element: HTMLButtonElement | null) => void;
  triggerElement: HTMLButtonElement | null;
  interactiveContent: boolean;
}
const PopupContext = createContext<PopupContextValue | null>(null);
function usePopup(part: string) {
  const context = useContext(PopupContext);
  if (!context) throw new Error(`Popup.${part} must be rendered within Popup.`);
  return context;
}

const Trigger = forwardRef<HTMLButtonElement, PopupTriggerProps>(function Trigger(
  { asChild = false, children, onClick, ...props },
  ref,
) {
  const popup = usePopup('Trigger');
  const child =
    asChild && isValidElement<ComponentPropsWithRef<'button'>>(children) ? children : undefined;
  const descriptorRef = child
    ? (Object.getOwnPropertyDescriptor(child, 'ref')?.value as Ref<HTMLButtonElement> | undefined)
    : undefined;
  const childRef = child?.props.ref ?? descriptorRef;
  const setTriggerElement = popup.setTriggerElement;
  const setRef = useMemo(
    () => composeNativeRefs(childRef, setTriggerElement, ref),
    [childRef, setTriggerElement, ref],
  );
  const triggerProps = {
    ...props,
    ...(popup.interactiveContent ? { 'aria-haspopup': 'dialog' as const } : {}),
    'aria-controls': popup.contentId,
    'aria-expanded': popup.open,
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
      child?.props.onClick?.(event);
      if (!event.defaultPrevented) onClick?.(event);
      if (!event.defaultPrevented) popup.setOpen(!popup.open);
    },
    ref: setRef,
  };

  if (asChild && isValidElement(children)) {
    // eslint-disable-next-line react-hooks/refs
    return cloneElement(children, triggerProps);
  }

  return (
    <button {...triggerProps} ref={setRef} type="button">
      {children}
    </button>
  );
});

export function PopupContextualTrigger({
  children,
  enabled,
  longPress,
}: {
  children: React.ReactNode;
  enabled: boolean;
  longPress: boolean;
}) {
  const popup = usePopup('ContextualTrigger');
  if (!isValidElement<ComponentPropsWithRef<'button'>>(children)) {
    throw new Error('Contextual PopupList requires a single button trigger.');
  }
  const child = children;
  const childRef = child.props.ref;
  const setTriggerElement = popup.setTriggerElement;
  const ref = useMemo(
    () => composeNativeRefs(childRef, setTriggerElement),
    [childRef, setTriggerElement],
  );
  const touch = useRef<{
    id: number;
    x: number;
    y: number;
    timer: ReturnType<typeof setTimeout>;
  } | null>(null);
  const suppress = useRef(false);
  const suppressContext = useRef(false);
  const cancel = useCallback(() => {
    if (touch.current) clearTimeout(touch.current.timer);
    touch.current = null;
  }, []);
  useEffect(() => {
    const pointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch' && touch.current && event.pointerId !== touch.current.id) {
        cancel();
      }
    };
    document.addEventListener('pointerdown', pointerDown, true);
    return () => {
      cancel();
      document.removeEventListener('pointerdown', pointerDown, true);
    };
  }, [cancel]);
  const available = enabled && !child.props.disabled;
  // eslint-disable-next-line react-hooks/refs
  return cloneElement(child, {
    ref,
    'aria-controls': child.props['aria-controls'] ?? popup.contentId,
    'aria-haspopup': available ? 'menu' : undefined,
    'aria-expanded': available ? popup.open : undefined,
    onClick: (event) => {
      if (suppress.current) {
        suppress.current = false;
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      child.props.onClick?.(event);
    },
    onContextMenu: (event) => {
      child.props.onContextMenu?.(event);
      if (touch.current && !event.defaultPrevented) {
        event.preventDefault();
        return;
      }
      if (suppressContext.current) {
        suppressContext.current = false;
        event.preventDefault();
        return;
      }
      if (!available || event.defaultPrevented) return;
      event.preventDefault();
      popup.setOpen(true);
    },
    onKeyDown: (event) => {
      suppress.current = false;
      suppressContext.current = false;
      child.props.onKeyDown?.(event);
      if (!available || event.defaultPrevented) return;
      if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
        event.preventDefault();
        popup.setOpen(true);
      }
    },
    onPointerDown: (event) => {
      child.props.onPointerDown?.(event);
      if (event.isPrimary) {
        suppress.current = false;
        suppressContext.current = false;
      }
      if (
        !available ||
        !longPress ||
        event.defaultPrevented ||
        event.pointerType !== 'touch' ||
        !event.isPrimary
      )
        return;
      cancel();
      const { pointerId, clientX, clientY } = event;
      touch.current = {
        id: pointerId,
        x: clientX,
        y: clientY,
        timer: setTimeout(() => {
          touch.current = null;
          suppress.current = true;
          suppressContext.current = true;
          popup.setOpen(true);
        }, 500),
      };
    },
    onPointerMove: (event) => {
      child.props.onPointerMove?.(event);
      const current = touch.current;
      if (
        current &&
        (event.defaultPrevented ||
          Math.hypot(event.clientX - current.x, event.clientY - current.y) > 5)
      )
        cancel();
    },
    onPointerUp: (event) => {
      child.props.onPointerUp?.(event);
      cancel();
    },
    onPointerCancel: (event) => {
      child.props.onPointerCancel?.(event);
      cancel();
    },
  });
}
const Content = forwardRef<HTMLDivElement, PopupContentProps>(function Content(
  { children, ...props },
  ref,
) {
  const popup = usePopup('Content');
  const portalTarget = usePortalTarget();
  const contentRef = useRef<HTMLDivElement>(null);

  useOverlayPosition(contentRef, popup.triggerElement, popup.open, 'bottom', 4);

  const setRef = useMemo(() => composeNativeRefs(contentRef, ref), [ref]);

  useEffect(() => {
    if (!popup.open || !popup.interactiveContent) return;
    const content = contentRef.current;
    if (!content) return;
    const target = Array.from(
      content.querySelectorAll<HTMLElement>(
        'button, a[href], input:not([type=hidden]), select, textarea, summary, [tabindex], [contenteditable="true"]',
      ),
    ).find((element) => {
      if (
        element.tabIndex < 0 ||
        element.matches(':disabled') ||
        element.closest('[hidden], [inert]')
      )
        return false;
      for (
        let ancestor: HTMLElement | null = element;
        ancestor && content.contains(ancestor);
        ancestor = ancestor.parentElement
      ) {
        const style = getComputedStyle(ancestor);
        if (style.display === 'none' || style.visibility === 'hidden') return false;
        if (
          ancestor instanceof HTMLDetailsElement &&
          !ancestor.open &&
          !ancestor.querySelector(':scope > summary')?.contains(element)
        )
          return false;
      }
      return true;
    });
    (target ?? content).focus();
  }, [popup.open, popup.interactiveContent]);

  if (!popup.open || typeof document === 'undefined') return null;
  if (
    popup.interactiveContent &&
    !props['aria-label']?.trim() &&
    !props['aria-labelledby']?.trim()
  ) {
    throw new Error('Interactive Popup.Content requires aria-label or aria-labelledby.');
  }
  return createPortal(
    <div
      {...props}
      className={['chayns-popup', props.className].filter(Boolean).join(' ')}
      id={popup.contentId}
      ref={setRef}
      {...(popup.interactiveContent ? { role: 'dialog', tabIndex: -1, 'aria-modal': false } : {})}
    >
      {popup.interactiveContent ? (
        <PopupSections dismissRef={popup.dismissSubmenu}>{children}</PopupSections>
      ) : (
        children
      )}
    </div>,
    portalTarget ?? document.body,
  );
});
const Root = ({
  children,
  closeOnEscape = true,
  closeOnOutsidePress = true,
  defaultOpen = false,
  onOpenChange,
  open,
  interactiveContent = false,
}: PopupProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [triggerElement, setTriggerElement] = useState<HTMLButtonElement | null>(null);
  const contentId = useId();
  const dismissSubmenu = useRef<(() => void) | null>(null);
  const isOpen = open ?? uncontrolledOpen;
  const restoreOnClose = useRef(true);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (
      interactiveContent &&
      wasOpen.current &&
      !isOpen &&
      restoreOnClose.current &&
      document.activeElement === document.body &&
      triggerElement?.isConnected
    )
      triggerElement.focus();
    wasOpen.current = isOpen;
    restoreOnClose.current = true;
  }, [interactiveContent, isOpen, triggerElement]);
  const setOpen = useCallback(
    (next: boolean, restore = true) => {
      restoreOnClose.current = restore;
      if (open === undefined) setUncontrolledOpen(next);
      onOpenChange?.(next);
      if (!interactiveContent && !next && restore)
        queueMicrotask(() => {
          if (triggerElement?.isConnected) triggerElement.focus();
        });
    },
    [interactiveContent, onOpenChange, open, triggerElement],
  );
  useEffect(() => {
    if (!isOpen) return;
    let tabCheck: ReturnType<typeof setTimeout> | undefined;
    let tabbing = false;
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented && dismissSubmenu.current) {
        event.preventDefault();
        dismissSubmenu.current();
        return;
      }
      if (event.key === 'Escape' && closeOnEscape && !event.defaultPrevented) {
        event.preventDefault();
        setOpen(false);
      }
      if (event.key === 'Tab' && !interactiveContent) setOpen(false, false);
      if (event.key === 'Tab' && interactiveContent && !event.defaultPrevented) {
        tabbing = true;
        clearTimeout(tabCheck);
        tabCheck = setTimeout(() => {
          tabbing = false;
          if (!document.getElementById(contentId)?.contains(document.activeElement))
            setOpen(false, false);
        }, 0);
      }
    };
    const outside = (event: PointerEvent) => {
      const target = event.target;
      if (
        closeOnOutsidePress &&
        target instanceof Node &&
        !triggerElement?.contains(target) &&
        !document.getElementById(contentId)?.contains(target)
      )
        setOpen(false, false);
    };
    const menuAction = (event: MouseEvent) => {
      if (interactiveContent) return;
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const item = event.target.closest('[role="menuitem"]');
      if (item && document.getElementById(contentId)?.contains(item)) setOpen(false);
    };
    const focusOutside = (event: FocusEvent) => {
      if (
        interactiveContent &&
        !tabbing &&
        event.target instanceof Node &&
        !triggerElement?.contains(event.target) &&
        !document.getElementById(contentId)?.contains(event.target)
      )
        setOpen(false, false);
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('click', menuAction);
    document.addEventListener('focusin', focusOutside);
    return () => {
      clearTimeout(tabCheck);
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('click', menuAction);
      document.removeEventListener('focusin', focusOutside);
    };
  }, [
    isOpen,
    closeOnEscape,
    closeOnOutsidePress,
    contentId,
    setOpen,
    triggerElement,
    interactiveContent,
  ]);
  return (
    <PopupContext.Provider
      value={{
        dismissSubmenu,
        contentId,
        open: isOpen,
        setOpen,
        setTriggerElement,
        triggerElement,
        interactiveContent,
      }}
    >
      {children}
    </PopupContext.Provider>
  );
};
Trigger.displayName = 'Popup.Trigger';
Content.displayName = 'Popup.Content';
Root.displayName = 'Popup';

export default Object.assign(Root, { Trigger, Content, Submenu: PopupSubmenu });
