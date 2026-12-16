import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode, MutableRefObject } from 'react';
import { inertProps } from '../../utils/inert.js';
import Icon from '../icon/Icon.js';
import { composeNativeRefs } from '../../utils/native-ref.js';
import type { PopupSubmenuProps } from './Popup.types.js';
import { finePointer, hasSideSpace, useSubmenuPosition } from './useSubmenuPosition.js';

interface Section {
  id: string;
  root: HTMLElement;
  touch: boolean;
  trigger: HTMLButtonElement;
}

const Sections = createContext<{
  current: Section | null;
  change: React.Dispatch<React.SetStateAction<Section | null>>;
} | null>(null);

export function PopupSections({
  children,
  dismissRef,
}: {
  children: ReactNode;
  dismissRef: MutableRefObject<(() => void) | null>;
}) {
  const [current, change] = useState<Section | null>(null);
  useLayoutEffect(() => {
    if (!current) return;
    dismissRef.current = () => {
      if (current.root.contains(document.activeElement)) current.trigger.focus();
      change(null);
    };
    return () => {
      dismissRef.current = null;
    };
  }, [current, dismissRef]);
  const context = useMemo(() => ({ current, change }), [current]);
  return <Sections.Provider value={context}>{children}</Sections.Provider>;
}

PopupSections.displayName = 'PopupSections';

const PopupSubmenu = forwardRef<HTMLButtonElement, PopupSubmenuProps>(function PopupSubmenu(
  { label, children, className, disabled, onClick, id, ...buttonProps },
  ref,
) {
  const sections = useContext(Sections);
  const panelId = useId();
  const buttonId = id ?? panelId + '-trigger';
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);
  const touch = useRef(false);
  const buttonRef = useMemo(() => composeNativeRefs(trigger, ref), [ref]);
  const current = sections?.current;
  const open = current?.id === panelId && !disabled;
  const change = sections?.change;
  const floating = useSubmenuPosition(trigger, panel, open && !current?.touch);

  useLayoutEffect(() => {
    if (current?.id !== panelId || !change) return;
    if (disabled) {
      change(null);
      return;
    }
    return () => change((previous) => (previous?.id === panelId ? null : previous));
  }, [current, change, disabled, panelId]);

  if (!sections) throw new Error('Popup.Submenu requires interactive Popup.Content.');
  function expand(isTouch: boolean) {
    if (!disabled && root.current && trigger.current)
      change?.({ id: panelId, root: root.current, trigger: trigger.current, touch: isTouch });
  }
  return (
    <div
      ref={root}
      className="chayns-submenu"
      onPointerEnter={(event) => {
        if (event.pointerType === 'touch' || !window.matchMedia?.(finePointer).matches) return;
        hovered.current = true;
        if (
          !open &&
          !current?.root.contains(document.activeElement) &&
          trigger.current &&
          hasSideSpace(trigger.current)
        )
          expand(false);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'touch') return;
        hovered.current = false;
        if (open && !event.currentTarget.contains(document.activeElement)) change?.(null);
      }}
      onBlur={(event) => {
        if (open && !hovered.current && !event.currentTarget.contains(event.relatedTarget))
          change?.(null);
      }}
    >
      <button
        {...buttonProps}
        type="button"
        ref={buttonRef}
        id={buttonId}
        disabled={disabled}
        className={['chayns-popup-list__item', 'chayns-submenu__trigger', className]
          .filter(Boolean)
          .join(' ')}
        aria-expanded={open}
        aria-controls={panelId}
        onPointerDown={(event) => {
          buttonProps.onPointerDown?.(event);
          touch.current = event.pointerType === 'touch';
        }}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          if (open) change?.(null);
          else expand(touch.current && event.detail !== 0);
        }}
      >
        {label}
        <Icon icon="fa-chevron-right" className="chayns-submenu__arrow" interactive={false} />
      </button>
      <div
        id={panelId}
        ref={panel}
        role="group"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        {...(!open && inertProps)}
        className="chayns-submenu__panel"
        data-floating={floating || undefined}
      >
        <div className="chayns-submenu__items">
          <Sections.Provider value={null}>{children}</Sections.Provider>
        </div>
      </div>
    </div>
  );
});
PopupSubmenu.displayName = 'Popup.Submenu';
export default PopupSubmenu;
