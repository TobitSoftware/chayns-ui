import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';

interface ColorRangeProps extends Omit<
  ComponentPropsWithoutRef<'input'>,
  'type' | 'value' | 'onChange'
> {
  value: number;
  onPreview: (value: number) => void;
  onCommit: (value: number) => void;
}

/** Native range. React's onChange is the native input event, so change is attached directly. */
export default function ColorRange({ value, onPreview, onCommit, ...props }: ColorRangeProps) {
  const input = useRef<HTMLInputElement>(null);
  const commit = useRef(onCommit);
  useEffect(() => {
    commit.current = onCommit;
  });
  useEffect(() => {
    const element = input.current;
    if (!element) return;
    const handleChange = () => commit.current(element.valueAsNumber);
    element.addEventListener('change', handleChange);
    return () => element.removeEventListener('change', handleChange);
  }, []);
  return (
    <input
      {...props}
      ref={input}
      type="range"
      value={value}
      onChange={(event) => onPreview(event.currentTarget.valueAsNumber)}
    />
  );
}
ColorRange.displayName = 'ColorRange';
