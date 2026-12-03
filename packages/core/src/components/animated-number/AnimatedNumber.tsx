import { forwardRef, useLayoutEffect, useRef } from 'react';
import type { ComponentPropsWithRef } from 'react';

import { drawDigits, visibleDigits } from './animate-digits.js';

export interface AnimatedNumberProps extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  value: string;
  /** Zero through nine, in order, as ten individual glyphs. */
  digitGlyphs?: string;
  instant?: boolean;
}

const AnimatedNumber = forwardRef<HTMLSpanElement, AnimatedNumberProps>(function AnimatedNumber(
  { value, digitGlyphs = '0123456789', instant = false, className, ...rootProps },
  ref,
) {
  const overlayRef = useRef<HTMLSpanElement>(null);
  const last = useRef(value);
  const run = useRef<ReturnType<typeof drawDigits> | undefined>(undefined);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const root = overlay?.parentElement;
    if (!overlay || !root) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const from = run.current ? visibleDigits(run.current.columns) : Array.from(last.current);
    const to = Array.from(value);
    last.current = value;

    function clear() {
      run.current?.animations.forEach((animation) => animation.cancel());
      run.current = undefined;
      overlay!.replaceChildren();
      root!.removeAttribute('data-rolling');
    }
    clear();

    const digits = Array.from(digitGlyphs);
    if (
      instant ||
      reduceMotion.matches ||
      typeof overlay.animate !== 'function' ||
      digits.length !== 10 ||
      new Set(digits).size !== 10 ||
      from.join('') === value
    )
      return;
    const style = getComputedStyle(overlay);
    const time = style.getPropertyValue('--dur-spring').trim();
    const duration = Number.parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
    const easing = style.getPropertyValue('--spring-default').trim();
    if (!Number.isFinite(duration) || !CSS.supports('animation-timing-function', easing)) return;

    const animation = drawDigits(overlay, from, to, digits, { duration, easing, fill: 'both' });
    run.current = animation;
    root.setAttribute('data-rolling', '');
    reduceMotion.addEventListener('change', clear, { once: true });
    void Promise.allSettled(animation.animations.map((item) => item.finished)).then(() => {
      if (run.current === animation) clear();
    });
    return () => reduceMotion.removeEventListener('change', clear);
  }, [value, digitGlyphs, instant]);

  useLayoutEffect(
    () => () => {
      run.current?.animations.forEach((animation) => animation.cancel());
      run.current = undefined;
    },
    [],
  );

  return (
    <span
      {...rootProps}
      className={['chayns-animated-number', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      <span className="chayns-animated-number__value">{value}</span>
      <span aria-hidden="true" className="chayns-animated-number__overlay" ref={overlayRef} />
    </span>
  );
});
AnimatedNumber.displayName = 'AnimatedNumber';

export default AnimatedNumber;
