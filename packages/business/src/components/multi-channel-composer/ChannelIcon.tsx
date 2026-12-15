import { useEffect, useRef, useState } from 'react';
import { Icon } from '@chayns-ui/core';
import type { IconName } from '@chayns-ui/core';
import { hasColorContrast } from '@chayns-ui/tokens';

function opaqueHex(context: CanvasRenderingContext2D, color: string): string {
  if (!CSS.supports('color', color)) throw new Error(`Composer: invalid surface color "${color}".`);
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const rgba = context.getImageData(0, 0, 1, 1).data;
  if (rgba[3] !== 255) throw new Error('Composer: recipient chip surface must be opaque.');
  return `#${[rgba[0], rgba[1], rgba[2]].map((value) => value!.toString(16).padStart(2, '0')).join('')}`;
}

export default function ChannelIcon({
  icon,
  color,
  label,
}: {
  icon: IconName;
  color: string;
  label: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [resolved, setResolved] = useState('var(--text-2)');
  if (!/^#[\da-f]{6}$/i.test(color)) throw new Error('Composer: channelColor must be #RRGGBB.');
  useEffect(() => {
    const element = ref.current;
    const chip = element?.closest<HTMLElement>('.chayns-search-box__item');
    if (!element || !chip) return;
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Composer: a 2D canvas is required for channel color contrast.');
    const update = () => {
      const style = getComputedStyle(chip);
      const background = opaqueHex(context, style.backgroundColor);
      const fallback = opaqueHex(context, style.color);
      if (!hasColorContrast(fallback, background, 3)) {
        throw new Error('Composer: the chip text color must have at least 3:1 contrast.');
      }
      setResolved(hasColorContrast(color, background, 3) ? color : 'var(--text-2)');
    };
    let frame = requestAnimationFrame(update);
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new MutationObserver(schedule);
    for (let ancestor: HTMLElement | null = chip; ancestor; ancestor = ancestor.parentElement) {
      observer.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style'] });
    }
    const queries = [
      matchMedia('(prefers-color-scheme: dark)'),
      matchMedia('(forced-colors: active)'),
    ];
    queries.forEach((query) => query.addEventListener('change', schedule));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      queries.forEach((query) => query.removeEventListener('change', schedule));
    };
  }, [color]);
  return (
    <Icon
      ref={ref}
      icon={icon}
      aria-label={label}
      interactive={false}
      style={{ color: resolved, fontSize: 'var(--k10)' }}
    />
  );
}
ChannelIcon.displayName = 'MultiChannelComposerChannelIcon';
