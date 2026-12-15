import { forwardRef, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { composeNativeRefs } from '../../utils/native-ref.js';
import { segmenters } from './segments.js';
import { emptyHistory, sequence } from './sequence.js';
import { editable } from './tree.js';

export interface TypewriterProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'children' | 'dangerouslySetInnerHTML'
> {
  children: ReactNode;
  locale: string;
  instant?: boolean;
  isStreaming?: boolean;
  dangerouslySetInnerHTML?: never;
}

const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function milliseconds(style: CSSStyleDeclaration, name: string) {
  const token = style.getPropertyValue(name).trim();
  return Number.parseFloat(token) * (token.endsWith('ms') ? 1 : 1000);
}

const Typewriter = forwardRef<HTMLDivElement, TypewriterProps>(function Typewriter(
  {
    children,
    locale,
    instant = false,
    isStreaming = false,
    id,
    dangerouslySetInnerHTML: _,
    ...props
  },
  ref,
) {
  void _;
  const root = useRef<HTMLDivElement>(null);
  const setRoot = useMemo(() => composeNativeRefs(root, ref), [ref]);
  const [content, setContent] = useState<ReactNode>(null);
  const [initialEditable] = useState(editable(props.contentEditable));
  const segments = useMemo(() => segmenters(locale), [locale]);
  const history = useRef(emptyHistory());
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useClientLayoutEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(media.matches);
    change();
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);
  useClientLayoutEffect(() => {
    if (initialEditable) {
      setContent(() => children);
      return;
    }
    const style = instant || reduced ? null : getComputedStyle(root.current!);
    const gap = style ? milliseconds(style, '--motion-stagger') : 0;
    const duration = style ? milliseconds(style, '--dur-short') : 0;
    const skip = instant || reduced || !(gap > 0 && duration > 0);
    const plan = sequence(children, id, segments, isStreaming, skip, history.current);
    history.current = plan.history;
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const frame = plan.advance(performance.now(), gap, duration);
      setContent(() => frame.content);
      if (Number.isFinite(frame.delay)) timer = setTimeout(tick, Math.ceil(frame.delay));
    }
    tick();
    return () => clearTimeout(timer);
  }, [children, id, segments, isStreaming, instant, reduced, initialEditable]);
  if (editable(props.contentEditable) !== initialEditable)
    throw new Error('Typewriter: changing contentEditable requires a new key');
  return (
    <div {...props} id={id} ref={setRoot}>
      {content}
    </div>
  );
});
Typewriter.displayName = 'Typewriter';
export default Typewriter;
