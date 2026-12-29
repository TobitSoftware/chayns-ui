const HEX_COLOR_PATTERN = /^#[\da-f]{6}$/i;
const LIGHT_SURFACE_ALT = '#e9f0f2';
const DARK_SURFACE_ALT = '#21333b';
const MINIMUM_ACCENT_CONTRAST = 4.5;
const HIGH_CONTRAST_LIGHT_SURFACE = '#ffffff';
const HIGH_CONTRAST_DARK_SURFACE = '#000000';

type Oklch = readonly [lightness: number, chroma: number, hue: number];
type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

type AccentPaletteVariable = `--accent-${0 | 1 | 2 | 3}0${Digit}`;

export type CssVariable =
  | '--accent'
  | '--accent-active'
  | '--accent-hover'
  | '--accent-rgb'
  | AccentPaletteVariable
  | '--avatar'
  | '--avatar-sm'
  | '--border'
  | '--border-soft'
  | '--btn-px'
  | '--btn-py'
  | '--ctrl-h'
  | '--danger'
  | '--danger-2'
  | '--danger-3'
  | '--danger-4'
  | '--danger-bg'
  | '--danger-bg-hover'
  | '--danger-hover'
  | '--dur-micro'
  | '--dur-short'
  | '--dur-medium'
  | '--dur-long'
  | '--dur-short-out'
  | '--dur-medium-out'
  | '--dur-spring'
  | '--motion-stagger'
  | '--motion-shift-s'
  | '--motion-shift-m'
  | '--motion-shift-l'
  | '--motion-lift-s'
  | '--motion-lift-m'
  | '--motion-lift-l'
  | '--motion-scale-in'
  | '--motion-scale-press'
  | '--motion-scale-press-s'
  | '--motion-scale-mark'
  | '--motion-scale-swap'
  | '--motion-scale-grow'
  | '--motion-scale-pop'
  | '--spring-default'
  | '--spring-flick'
  | '--ease-enter'
  | '--ease-exit'
  | '--ease-linear'
  | '--disabled-bg'
  | '--disabled-border'
  | '--disabled-fg'
  | '--focus-ring-alpha-soft'
  | '--focus-ring-alpha-strong'
  | '--focus-ring-rgb'
  | '--focus-ring-size'
  | '--fs-body'
  | '--fs-bodyl'
  | '--fs-caption'
  | '--fs-display'
  | '--fs-h1'
  | '--fs-h2'
  | '--fs-meta'
  | '--fs-micro'
  | '--hover'
  | '--icon'
  | '--icon-lg'
  | '--sk-input-bg'
  | '--sk-input-border'
  | '--sk-input-shadow'
  | '--sk-chip-border'
  | '--sk-agent-bg'
  | '--sk-avatar-border'
  | '--sk-placeholder'
  | '--input-border'
  | '--input-px'
  | '--input-pt'
  | '--input-pb'
  | '--input-py'
  | '--muted'
  | '--on-accent'
  | '--on-accent-rgb'
  | '--on-danger'
  | '--on-success'
  | '--on-warning'
  | '--page'
  | '--sf'
  | '--shadow-btn'
  | '--shadow-btn-hover'
  | '--shadow-card'
  | '--shadow-hover'
  | '--shadow-pop'
  | `--sp-${1 | 2 | 3 | 4 | 5 | 6}`
  | '--success'
  | '--success-2'
  | '--success-3'
  | '--success-4'
  | '--success-bg'
  | '--success-hover'
  | '--surface'
  | '--surface-2'
  | '--surface-alt'
  | '--text'
  | '--text-2'
  | '--text-3'
  | '--theme-accent-color'
  | ThemeAccentVariable
  | '--tint'
  | '--toggle-bg'
  | '--u'
  | '--warning'
  | '--warning-2'
  | '--warning-3'
  | '--warning-4'
  | '--warning-bg'
  | '--warning-hover'
  | '--z-popover'
  | `--k${2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 20 | 22 | 24 | 26 | 28 | 30 | 32 | 34 | 36 | 38 | 40 | 42 | 44 | 48 | 52 | 56 | 64}`;

export type ThemeAccentVariable =
  | '--theme-accent-light'
  | '--theme-accent-light-hover'
  | '--theme-accent-light-active'
  | '--theme-accent-light-rgb'
  | '--theme-accent-dark'
  | '--theme-accent-dark-hover'
  | '--theme-accent-dark-active'
  | '--theme-accent-dark-rgb'
  | '--theme-accent-high-contrast-light'
  | '--theme-accent-high-contrast-light-hover'
  | '--theme-accent-high-contrast-light-active'
  | '--theme-accent-high-contrast-light-rgb'
  | '--theme-accent-high-contrast-dark'
  | '--theme-accent-high-contrast-dark-hover'
  | '--theme-accent-high-contrast-dark-active'
  | '--theme-accent-high-contrast-dark-rgb';

export type ThemeColors = Record<ThemeAccentVariable, string>;

export function cssVar<T extends CssVariable>(variable: T): `var(${T})` {
  return `var(${variable})`;
}

function assertAccentColor(value: unknown): asserts value is string {
  if (typeof value !== 'string' || !HEX_COLOR_PATTERN.test(value)) {
    throw new TypeError('accentColor must be a #RRGGBB hex color.');
  }
}

function hexToRgb(hex: string): readonly [number, number, number] {
  return [
    Number.parseInt(hex.slice(1, 3), 16),
    Number.parseInt(hex.slice(3, 5), 16),
    Number.parseInt(hex.slice(5, 7), 16),
  ];
}

function rgbToHex(red: number, green: number, blue: number): string {
  return `#${[red, green, blue]
    .map((channel) => Math.round(channel).toString(16).padStart(2, '0'))
    .join('')}`;
}

function rgbValue(hex: string): string {
  return hexToRgb(hex).join(', ');
}

function srgbToLinear(channel: number): number {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(channel: number): number {
  return channel <= 0.0031308 ? channel * 12.92 : 1.055 * channel ** (1 / 2.4) - 0.055;
}

function hexToOklch(hex: string): Oklch {
  const [sourceRed, sourceGreen, sourceBlue] = hexToRgb(hex);
  const red = srgbToLinear(sourceRed / 255);
  const green = srgbToLinear(sourceGreen / 255);
  const blue = srgbToLinear(sourceBlue / 255);
  const l = 0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue;
  const m = 0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue;
  const s = 0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue;
  const lRoot = Math.cbrt(l);
  const mRoot = Math.cbrt(m);
  const sRoot = Math.cbrt(s);
  const lightness = 0.2104542553 * lRoot + 0.793617785 * mRoot - 0.0040720468 * sRoot;
  const a = 1.9779984951 * lRoot - 2.428592205 * mRoot + 0.4505937099 * sRoot;
  const b = 0.0259040371 * lRoot + 0.7827717662 * mRoot - 0.808675766 * sRoot;
  const hue = (Math.atan2(b, a) * 180) / Math.PI;

  return [lightness, Math.hypot(a, b), hue < 0 ? hue + 360 : hue];
}

function oklchToHex(lightness: number, chroma: number, hue: number): string | undefined {
  const radians = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(radians);
  const b = chroma * Math.sin(radians);
  const lRoot = lightness + 0.3963377774 * a + 0.2158037573 * b;
  const mRoot = lightness - 0.1055613458 * a - 0.0638541728 * b;
  const sRoot = lightness - 0.0894841775 * a - 1.291485548 * b;
  const l = lRoot ** 3;
  const m = mRoot ** 3;
  const s = sRoot ** 3;
  const red = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const green = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const blue = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  if (![red, green, blue].every((channel) => channel >= 0 && channel <= 1)) return undefined;

  return rgbToHex(linearToSrgb(red) * 255, linearToSrgb(green) * 255, linearToSrgb(blue) * 255);
}

function oklchToGamutMappedHex(lightness: number, chroma: number, hue: number): string {
  let minimum = 0;
  let maximum = chroma;
  let result = oklchToHex(lightness, minimum, hue) ?? '#000000';

  for (let iteration = 0; iteration < 24; iteration += 1) {
    const candidateChroma = (minimum + maximum) / 2;
    const candidate = oklchToHex(lightness, candidateChroma, hue);

    if (candidate) {
      minimum = candidateChroma;
      result = candidate;
    } else {
      maximum = candidateChroma;
    }
  }

  return result;
}

function relativeLuminance(color: string): number {
  const [sourceRed, sourceGreen, sourceBlue] = hexToRgb(color);
  const red = srgbToLinear(sourceRed / 255);
  const green = srgbToLinear(sourceGreen / 255);
  const blue = srgbToLinear(sourceBlue / 255);

  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

function contrastRatio(first: string, second: string): number {
  const firstLuminance = relativeLuminance(first);
  const secondLuminance = relativeLuminance(second);
  const lighter = Math.max(firstLuminance, secondLuminance);
  const darker = Math.min(firstLuminance, secondLuminance);
  return (lighter + 0.05) / (darker + 0.05);
}

/** WCAG contrast check for two opaque #RRGGBB colors. */
export function hasColorContrast(foreground: string, background: string, minimum: number): boolean {
  if (!HEX_COLOR_PATTERN.test(foreground) || !HEX_COLOR_PATTERN.test(background)) {
    throw new TypeError('Colors must be #RRGGBB hex colors.');
  }
  if (!Number.isFinite(minimum) || minimum < 1 || minimum > 21) {
    throw new RangeError('Contrast threshold must be between 1 and 21.');
  }
  return contrastRatio(foreground, background) >= minimum;
}

function calibratedAccent(
  color: Oklch,
  surface: string,
  direction: 'lighter' | 'darker',
  minimumContrast = MINIMUM_ACCENT_CONTRAST,
): string {
  const [lightness, chroma, hue] = color;
  const original = oklchToGamutMappedHex(lightness, chroma, hue);

  if (contrastRatio(original, surface) >= minimumContrast) return original;

  let minimum = direction === 'darker' ? 0 : lightness;
  let maximum = direction === 'darker' ? lightness : 1;
  let result = direction === 'darker' ? '#000000' : '#ffffff';

  for (let iteration = 0; iteration < 24; iteration += 1) {
    const candidateLightness = (minimum + maximum) / 2;
    const candidate = oklchToGamutMappedHex(candidateLightness, chroma, hue);

    if (contrastRatio(candidate, surface) >= minimumContrast) {
      result = candidate;
      if (direction === 'darker') minimum = candidateLightness;
      else maximum = candidateLightness;
    } else if (direction === 'darker') {
      maximum = candidateLightness;
    } else {
      minimum = candidateLightness;
    }
  }

  return result;
}

function adjustedAccent(
  accent: string,
  surface: string,
  direction: 'lighter' | 'darker',
  lightnessOffset: number,
  minimumContrast = MINIMUM_ACCENT_CONTRAST,
): string {
  const [lightness, chroma, hue] = hexToOklch(accent);
  return calibratedAccent(
    [Math.min(1, lightness + lightnessOffset), chroma, hue],
    surface,
    direction,
    minimumContrast,
  );
}

export function resolveThemeColors(accentColor: string): ThemeColors {
  assertAccentColor(accentColor);

  const color = hexToOklch(accentColor);
  const lightAccent = calibratedAccent(color, LIGHT_SURFACE_ALT, 'darker');
  const darkAccent = calibratedAccent(color, DARK_SURFACE_ALT, 'lighter');
  const highContrastLightAccent = calibratedAccent(color, HIGH_CONTRAST_LIGHT_SURFACE, 'darker', 7);
  const highContrastDarkAccent = calibratedAccent(color, HIGH_CONTRAST_DARK_SURFACE, 'lighter', 7);

  return {
    '--theme-accent-light': lightAccent,
    '--theme-accent-light-hover': adjustedAccent(lightAccent, LIGHT_SURFACE_ALT, 'darker', 0.04),
    '--theme-accent-light-active': adjustedAccent(lightAccent, LIGHT_SURFACE_ALT, 'darker', 0.08),
    '--theme-accent-light-rgb': rgbValue(lightAccent),
    '--theme-accent-dark': darkAccent,
    '--theme-accent-dark-hover': adjustedAccent(darkAccent, DARK_SURFACE_ALT, 'lighter', 0.06),
    '--theme-accent-dark-active': adjustedAccent(darkAccent, DARK_SURFACE_ALT, 'lighter', 0.12),
    '--theme-accent-dark-rgb': rgbValue(darkAccent),
    '--theme-accent-high-contrast-light': highContrastLightAccent,
    '--theme-accent-high-contrast-light-hover': adjustedAccent(
      highContrastLightAccent,
      HIGH_CONTRAST_LIGHT_SURFACE,
      'darker',
      0.04,
      7,
    ),
    '--theme-accent-high-contrast-light-active': adjustedAccent(
      highContrastLightAccent,
      HIGH_CONTRAST_LIGHT_SURFACE,
      'darker',
      0.08,
      7,
    ),
    '--theme-accent-high-contrast-light-rgb': rgbValue(highContrastLightAccent),
    '--theme-accent-high-contrast-dark': highContrastDarkAccent,
    '--theme-accent-high-contrast-dark-hover': adjustedAccent(
      highContrastDarkAccent,
      HIGH_CONTRAST_DARK_SURFACE,
      'lighter',
      0.06,
      7,
    ),
    '--theme-accent-high-contrast-dark-active': adjustedAccent(
      highContrastDarkAccent,
      HIGH_CONTRAST_DARK_SURFACE,
      'lighter',
      0.12,
      7,
    ),
    '--theme-accent-high-contrast-dark-rgb': rgbValue(highContrastDarkAccent),
  };
}

/**
 * Marks Chromium on Windows for scrollbar.css, because CSS alone can neither
 * remove its scrollbar arrow buttons nor tell it apart from macOS.
 */
function markWindowsChromium(): void {
  if (typeof document === 'undefined') return;
  if (/Windows NT.*Chrome\//.test(navigator.userAgent)) {
    document.documentElement.dataset.chaynsWin = '';
  }
}

markWindowsChromium();
