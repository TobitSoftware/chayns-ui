import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import ValueScale from '../src/components/value-scale/ValueScale.js';
it('exposes a named noninteractive meter with reached stages only', () => {
  const ref = createRef<HTMLSpanElement>();
  const scale = (value: number) => (
    <ValueScale value={value} ref={ref} max={5} aria-label="Cost" aria-valuetext={value + ' of 5'}>
      €
    </ValueScale>
  );
  const { rerender } = render(scale(3));
  const meter = screen.getByRole('meter', { name: 'Cost' });
  expect(ref.current).toBe(meter);
  expect(meter).toHaveTextContent(/^€€€$/);
  expect(meter.tabIndex).toBe(-1);
  rerender(scale(0));
  expect(meter).toHaveTextContent(/^$/);
  expect(meter).toHaveAttribute('aria-valuetext', '0 of 5');
  expect(() => rerender(scale(6))).toThrow(RangeError);
});
