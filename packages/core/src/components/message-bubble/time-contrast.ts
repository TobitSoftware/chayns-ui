type Rgb = readonly [number, number, number];

function luminance(color: Rgb): number {
  const channels = color.map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return channels[0]! * 0.2126 + channels[1]! * 0.7152 + channels[2]! * 0.0722;
}

export function timeContrast(foreground: Rgb, background: Rgb, opacity: number): number {
  const blended: Rgb = [
    foreground[0] * opacity + background[0] * (1 - opacity),
    foreground[1] * opacity + background[1] * (1 - opacity),
    foreground[2] * opacity + background[2] * (1 - opacity),
  ];
  const first = luminance(blended);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

export function timeOpacity(foreground: Rgb, background: Rgb): number {
  const fullContrast = timeContrast(foreground, background, 1);
  if (fullContrast < 4.5) {
    throw new Error('MessageBubble: --text must have at least 4.5:1 contrast on its background.');
  }
  let low = 0;
  let high = 1;
  // Leave room for 8-bit canvas/color-compositing rounding at the AA boundary.
  const target = Math.min(4.55, fullContrast);
  for (let step = 0; step < 24; step += 1) {
    const middle = (low + high) / 2;
    if (timeContrast(foreground, background, middle) >= target) high = middle;
    else low = middle;
  }
  return Math.ceil(high * 1000) / 1000;
}

export function readOpaqueColor(context: CanvasRenderingContext2D, color: string): Rgb {
  if (!CSS.supports('color', color)) {
    throw new Error(`MessageBubble: cannot resolve color "${color}".`);
  }
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  if (pixel[3] !== 255) {
    throw new Error('MessageBubble: time contrast requires opaque text and background colors.');
  }
  return [pixel[0]!, pixel[1]!, pixel[2]!];
}
