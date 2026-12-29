/** Hue in degrees, all other channels from 0 to 1. */
export interface Hsva {
  h: number;
  s: number;
  v: number;
  a: number;
}

const hexPattern = /^#?([\da-f]{6})([\da-f]{2})?$/i;
const shortHexPattern = /^#?([\da-f])([\da-f])([\da-f])$/i;
const rgbPattern =
  /^(?:rgba?\()?\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})(?:[\s,/]+([\d.]+)(%?))?\s*\)?$/i;

/** Gray and black have no hue of their own, so the previous one is kept. */
function rgbToHsv(rgb: readonly number[], hue: number): Omit<Hsva, 'a'> {
  const [r = 0, g = 0, b = 0] = rgb.map((channel) => channel / 255);
  const v = Math.max(r, g, b);
  const delta = v - Math.min(r, g, b);
  if (delta === 0) return { h: hue, s: 0, v };
  const sector =
    v === r ? ((g - b) / delta + 6) % 6 : v === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return { h: sector * 60, s: delta / v, v };
}

export function toRgb({ h, s, v }: Hsva): number[] {
  return [5, 3, 1].map((offset) => {
    const k = (offset + h / 60) % 6;
    return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255);
  });
}

const toByte = (value: number) => value.toString(16).padStart(2, '0');

export function toHex(color: Hsva, alpha = false): string {
  const channels = toRgb(color);
  if (alpha) channels.push(Math.round(color.a * 255));
  return '#' + channels.map(toByte).join('');
}

/** Reads complete Hex or RGB text. Missing opacity is taken from the current color. */
export function parseColor(
  text: string,
  current: Hsva,
  { alpha = false, short = false } = {},
): Hsva | undefined {
  const input = text.trim();
  const shortHex = short ? shortHexPattern.exec(input) : null;
  const hex = hexPattern.exec(
    shortHex
      ? shortHex
          .slice(1)
          .map((digit) => digit + digit)
          .join('')
      : input,
  );
  if (hex?.[1]) {
    if (hex[2] && !alpha) return undefined;
    const digits = hex[1];
    const rgb = [0, 2, 4].map((start) => parseInt(digits.slice(start, start + 2), 16));
    return {
      ...rgbToHsv(rgb, current.h),
      a: hex[2] ? parseInt(hex[2], 16) / 255 : current.a,
    };
  }
  const match = rgbPattern.exec(input);
  if (!match || (match[4] && !alpha)) return undefined;
  const rgb = match.slice(1, 4).map(Number);
  const opacity = match[4] ? Number(match[4]) / (match[5] ? 100 : 1) : current.a;
  if (rgb.some((channel) => channel > 255) || !(opacity <= 1)) return undefined;
  return { ...rgbToHsv(rgb, current.h), a: opacity };
}
