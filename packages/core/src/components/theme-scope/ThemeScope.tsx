import {
  createContext,
  forwardRef,
  useContext,
  useState,
  useRef,
  useImperativeHandle,
  useCallback,
  type ComponentPropsWithRef,
} from 'react';
export enum ThemeColorModes {
  Light = 'light',
  Dark = 'dark',
  Auto = 'auto',
}
export type ThemeColorMode = `${ThemeColorModes}`;
export enum ThemeAccessibilityModes {
  Standard = 'standard',
  HighContrast = 'high-contrast',
  ColorDeficiency = 'color-deficiency',
}
export type ThemeAccessibilityMode = `${ThemeAccessibilityModes}`;
export interface ThemeScopeProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'dangerouslySetInnerHTML'
> {
  colorMode: ThemeColorMode;
  accessibilityMode?: ThemeAccessibilityMode;
  themeColors?: Readonly<Record<`--theme-accent-${string}`, string>>;
}
const PortalTarget = createContext<HTMLElement | null>(null);
/** Internal: keeps nested overlays inside a surface that closes on outside focus. */
export const PortalTargetProvider = PortalTarget.Provider;
export function usePortalTarget() {
  return useContext(PortalTarget);
}
const ThemeScope = forwardRef<HTMLDivElement, ThemeScopeProps>(function ThemeScope(
  { colorMode, accessibilityMode = 'standard', themeColors, className, style, children, ...root },
  ref,
) {
  const [target] = useState(() => {
    if (typeof document === 'undefined') return null;
    const element = document.createElement('div');
    element.style.display = 'contents';
    return element;
  });
  const wrapper = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => wrapper.current!, []);
  const attach = useCallback(
    (element: HTMLDivElement | null) => {
      wrapper.current = element;
      if (element && target) {
        element.append(target);
      } else target?.remove();
    },
    [target],
  );
  return (
    <div
      {...root}
      ref={attach}
      style={{ ...style, ...themeColors }}
      className={[
        'chayns-ui',
        'theme-' + colorMode,
        accessibilityMode !== 'standard' && 'theme-' + accessibilityMode,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <PortalTarget.Provider value={target}>{children}</PortalTarget.Provider>
    </div>
  );
});
ThemeScope.displayName = 'ThemeScope';
export default ThemeScope;
