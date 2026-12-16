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
export enum ThemeDensities {
  Small = 's',
  Medium = 'm',
  Large = 'l',
}
export type ThemeDensity = `${ThemeDensities}`;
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
  density?: ThemeDensity;
  accessibilityMode?: ThemeAccessibilityMode;
  themeColors?: Readonly<Record<`--theme-accent-${string}`, string>>;
}
const PortalTarget = createContext<HTMLElement | null>(null);
export function usePortalTarget() {
  return useContext(PortalTarget);
}
const ThemeScope = forwardRef<HTMLDivElement, ThemeScopeProps>(function ThemeScope(
  {
    colorMode,
    density = 'm',
    accessibilityMode = 'standard',
    themeColors,
    className,
    style,
    children,
    ...root
  },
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
        'theme-density-' + density,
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
