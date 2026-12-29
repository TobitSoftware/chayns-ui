import { useRef, type PointerEvent } from 'react';
import ColorRange from './ColorRange.js';
import type { Hsva } from './color-utils.js';

interface ColorAreaProps {
  color: Hsva;
  labels: { color: string; saturation: string; brightness: string };
  onPreview: (color: Hsva) => void;
  onCommit: (color: Hsva) => void;
  onCancel: () => void;
}

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** Two native ranges carry semantics and keys; the pointer moves both at once. */
export default function ColorArea({
  color,
  labels,
  onPreview,
  onCommit,
  onCancel,
}: ColorAreaProps) {
  const pointer = useRef<number | undefined>(undefined);
  const area = useRef<HTMLDivElement>(null);

  function colorAt(event: PointerEvent<HTMLDivElement>): Hsva {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      ...color,
      s: clamp((event.clientX - rect.left) / rect.width),
      v: 1 - clamp((event.clientY - rect.top) / rect.height),
    };
  }

  const saturation = Math.round(color.s * 100);
  const brightness = Math.round(color.v * 100);
  return (
    // The nested ranges provide the keyboard equivalent.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      ref={area}
      role="group"
      aria-label={labels.color}
      className="chayns-color-picker__area"
      // Keeps focus on the ranges instead of moving it to the surrounding dialog.
      onMouseDown={(event) => event.preventDefault()}
      onPointerDown={(event) => {
        if (event.button !== 0 || pointer.current !== undefined) return;
        pointer.current = event.pointerId;
        event.currentTarget.setPointerCapture(event.pointerId);
        area.current?.querySelector('input')?.focus({ preventScroll: true });
        onPreview(colorAt(event));
      }}
      onPointerMove={(event) => {
        if (event.pointerId === pointer.current) onPreview(colorAt(event));
      }}
      onPointerUp={(event) => {
        if (event.pointerId !== pointer.current) return;
        pointer.current = undefined;
        onCommit(colorAt(event));
      }}
      onPointerCancel={(event) => {
        if (event.pointerId !== pointer.current) return;
        pointer.current = undefined;
        onCancel();
      }}
    >
      <ColorRange
        aria-label={labels.saturation}
        value={saturation}
        onPreview={(value) => onPreview({ ...color, s: value / 100 })}
        onCommit={(value) => onCommit({ ...color, s: value / 100 })}
      />
      <ColorRange
        aria-label={labels.brightness}
        aria-orientation="vertical"
        value={brightness}
        onPreview={(value) => onPreview({ ...color, v: value / 100 })}
        onCommit={(value) => onCommit({ ...color, v: value / 100 })}
      />
      <span
        aria-hidden
        className="chayns-color-picker__knob"
        style={{ left: `${color.s * 100}%`, top: `${(1 - color.v) * 100}%` }}
      />
    </div>
  );
}
ColorArea.displayName = 'ColorArea';
