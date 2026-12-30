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
import { usePopupDismissal } from './usePopupDismissal.js';
import { usePopupPortal } from './usePopupPortal.js';
import { usePopupTopLayer } from './usePopupTopLayer.js';
import type { ComponentPropsWithRef, Ref } from 'react';
import type { ContextMenuAlignment } from '../context-menu/ContextMenu.types.js';
import type { PopupContentProps, PopupProps, PopupTriggerProps } from './Popup.types.js';

interface PopupContextValue {
  dismissSubmenu: React.MutableRefObject<(() => void) | null>;
  contentId: string;
  open: boolean;
  setOpen: (open: boolean, restore?: boolean) => void;
  setTriggerElement: (element: HTMLButtonElement | null) => void;
  triggerElement: HTMLButtonElement | null;
  interactiveContent: boolean;
  menuAlignment: ContextMenuAlignment | undefined;
  focusMenu: ((surface: HTMLDivElement) => void) | undefined;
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
    'data-chayns-popup-trigger': '',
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
  const contextTarget = usePortalTarget();
  const { setOpen, focusMenu } = popup;
  // ContextMenu shares placement with interactive surfaces, but keeps menu semantics.
  const anchored = popup.interactiveContent || !!focusMenu;
  const closeForDialog = useCallback(() => setOpen(false, false), [setOpen]);
  const anchoredTarget = usePopupPortal(
    popup.triggerElement,
    contextTarget,
    popup.open && anchored,
    closeForDialog,
  );
  const portalTarget = anchored ? anchoredTarget : (contextTarget ?? globalThis.document?.body);
  const contentRef = useRef<HTMLDivElement>(null);

  const prepareTopLayer = usePopupTopLayer(contentRef, anchoredTarget);
  useOverlayPosition(
    contentRef,
    popup.triggerElement,
    popup.open && !!portalTarget,
    popup.menuAlignment ?? 'bottom',
    4,
    false,
    anchored,
    anchored ? prepareTopLayer : undefined,
  );

  const setRef = useMemo(() => composeNativeRefs(contentRef, ref), [ref]);

  useEffect(() => {
    if (!popup.open || !anchored || !portalTarget) return;
    const content = contentRef.current;
    if (!content) return;
    if (focusMenu) {
      focusMenu(content);
      return;
    }
    const view = content.ownerDocument.defaultView;
    if (!view) return;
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
        const style = view.getComputedStyle(ancestor);
        if (style.display === 'none' || style.visibility === 'hidden') return false;
        if (
          ancestor instanceof view.HTMLDetailsElement &&
          !ancestor.open &&
          !ancestor.querySelector(':scope > summary')?.contains(element)
        )
          return false;
      }
      return true;
    });
    (target ?? content).focus();
  }, [anchored, focusMenu, portalTarget, popup.open]);

  if (!popup.open || typeof document === 'undefined') return null;
  if (
    popup.interactiveContent &&
    !props['aria-label']?.trim() &&
    !props['aria-labelledby']?.trim()
  ) {
    throw new Error('Interactive Popup.Content requires aria-label or aria-labelledby.');
  }
  if (!portalTarget) return null;
  return createPortal(
    <div
      {...props}
      className={['chayns-popup', props.className].filter(Boolean).join(' ')}
      id={popup.contentId}
      ref={setRef}
      {...(popup.interactiveContent
        ? { role: 'dialog', tabIndex: -1, 'aria-modal': false, 'data-chayns-popup-interactive': '' }
        : {})}
    >
      {popup.interactiveContent ? (
        <PopupSections dismissRef={popup.dismissSubmenu}>{children}</PopupSections>
      ) : (
        children
      )}
    </div>,
    portalTarget,
  );
});
/** Shared positioning for Popup and ContextMenu. Only ContextMenu supplies menu focus. */
export const PopupRoot = ({
  focusMenu,
  menuAlignment,
  children,
  closeOnEscape = true,
  closeOnOutsidePress = true,
  defaultOpen = false,
  onOpenChange,
  open,
  interactiveContent = false,
}: Omit<PopupProps, 'alignment'> & {
  menuAlignment?: ContextMenuAlignment | undefined;
  focusMenu?: (surface: HTMLDivElement) => void;
}) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [triggerElement, setTriggerElement] = useState<HTMLButtonElement | null>(null);
  const contentId = useId();
  const dismissSubmenu = useRef<(() => void) | null>(null);
  const isOpen = open ?? uncontrolledOpen;
  const restoreOnClose = useRef(true);
  const wasOpen = useRef(false);
  useEffect(() => {
    const ownerDocument = triggerElement?.ownerDocument;
    if (
      interactiveContent &&
      wasOpen.current &&
      !isOpen &&
      restoreOnClose.current &&
      ownerDocument?.activeElement === ownerDocument?.body &&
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
          if (!triggerElement?.isConnected) return;
          if (focusMenu) triggerElement.focus({ preventScroll: true });
          else triggerElement.focus();
        });
    },
    [focusMenu, interactiveContent, onOpenChange, open, triggerElement],
  );
  usePopupDismissal({
    id: contentId,
    open: isOpen,
    trigger: triggerElement,
    interactive: interactiveContent,
    closeOnEscape,
    closeOnOutsidePress,
    dismissSubmenu,
    setOpen,
  });

  return (
    <PopupContext.Provider
      value={{
        dismissSubmenu,
        focusMenu,
        menuAlignment,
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
const Root = ({ alignment, ...props }: PopupProps) => (
  <PopupRoot {...props} menuAlignment={alignment} />
);
PopupRoot.displayName = 'PopupRoot';
Trigger.displayName = 'Popup.Trigger';
Content.displayName = 'Popup.Content';
Root.displayName = 'Popup';

export default Object.assign(Root, { Trigger, Content, Submenu: PopupSubmenu });
