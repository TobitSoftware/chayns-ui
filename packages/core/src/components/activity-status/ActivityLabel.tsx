import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

interface LabelProps {
  text: string;
  identity: string;
  reduced: boolean;
}

const STAGGER = 28;

function splitGlyphs(text: string) {
  // Keep joining scripts intact and bound the temporary DOM for long localized labels.
  if (
    typeof Intl.Segmenter !== 'function' ||
    text.length > 80 ||
    /\p{Script=Arabic}|\p{Script=Syriac}/u.test(text)
  )
    return [];
  const segmenter = new Intl.Segmenter('und', { granularity: 'grapheme' });
  return Array.from(segmenter.segment(text), ({ segment, index }, order) => ({
    segment,
    index,
    delay: order * STAGGER,
  })).filter(({ segment }) => segment.trim());
}

type Glyph = ReturnType<typeof splitGlyphs>[number];

/** Places the animated copies exactly where the browser set the kerned, wrapped text. */
function placeGlyphs(root: HTMLElement, glyphs: Glyph[]) {
  const [base, ...copies] = root.children as HTMLCollectionOf<HTMLElement>;
  const range = document.createRange();
  // Hosts without layout, such as jsdom, do not implement range geometry.
  if (typeof range.getBoundingClientRect !== 'function') return;
  const bounds = root.getBoundingClientRect();
  // Client rects include ancestor transforms, for example of an opening dialog. Offsets must not.
  const scale = bounds.width / Number.parseFloat(getComputedStyle(root).width) || 1;
  const rects = glyphs.map(({ index, segment }) => {
    range.setStart(base!.firstChild!, index);
    range.setEnd(base!.firstChild!, index + segment.length);
    return range.getBoundingClientRect();
  });
  rects.forEach((rect, i) => {
    copies[i]!.style.left = (rect.left - bounds.left) / scale + 'px';
    copies[i]!.style.top = (rect.top - rects[0]!.top) / scale + 'px';
  });
}

function IncomingLabel({ text }: { text: string }) {
  const [settled, setSettled] = useState(false);
  const root = useRef<HTMLSpanElement>(null);
  const start = useRef<number>(undefined);
  const glyphs = useMemo(() => splitGlyphs(text), [text]);
  useLayoutEffect(() => {
    if (settled) return;
    const element = root.current!;
    // A text that arrives during the reveal joins the running timeline instead of restarting it.
    start.current ??= performance.now();
    const elapsed = performance.now() - start.current;
    element.querySelectorAll<HTMLElement>('.chayns-activity__enter').forEach((copy, i) => {
      copy.style.animationDelay = (glyphs[i]?.delay ?? 0) - elapsed + 'ms';
    });
    const end = (glyphs.at(-1)?.delay ?? -STAGGER) + STAGGER + 500;
    const timer = setTimeout(() => setSettled(true), Math.max(0, end - elapsed));
    placeGlyphs(element, glyphs);
    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(() => placeGlyphs(element, glyphs));
    observer?.observe(element);
    return () => {
      clearTimeout(timer);
      observer?.disconnect();
    };
  }, [glyphs, settled]);
  if (settled) return <span className="chayns-activity__shimmer">{text}</span>;
  return (
    <span ref={root} className="chayns-activity__reveal">
      <Fragment key={text}>
        {glyphs.length ? (
          <>
            {/* The plain text owns the layout, so the final label cannot change its size. */}
            <span className="chayns-activity__layout">{text}</span>
            {glyphs.map(({ segment, index }) => (
              <span key={index} className="chayns-activity__enter chayns-activity__glyph">
                {segment}
              </span>
            ))}
          </>
        ) : (
          <span className="chayns-activity__enter">{text}</span>
        )}
      </Fragment>
    </span>
  );
}
IncomingLabel.displayName = 'IncomingLabel';

function ActivityLabel({ text, identity, reduced }: LabelProps) {
  const [shown, setShown] = useState({ identity, text });
  const changing = shown.identity !== identity;
  const latest = useRef(shown);
  useEffect(() => {
    latest.current = { identity, text };
  }, [identity, text]);
  // Fade the actual visible label. Rapid snapshots replace the pending destination.
  useEffect(() => {
    if (!changing || reduced) return;
    const timer = setTimeout(() => setShown(latest.current), 220);
    return () => clearTimeout(timer);
  }, [changing, reduced]);
  // Only another action fades. A text that is resolved later belongs to the visible step.
  if (changing ? reduced : shown.text !== text) setShown({ identity, text });
  return (
    <span aria-hidden="true" className="chayns-activity__label">
      {reduced ? (
        text
      ) : (
        <span
          key={shown.identity}
          className={['chayns-activity__fade', changing && 'chayns-activity__exit']
            .filter(Boolean)
            .join(' ')}
        >
          {shown.text && <IncomingLabel text={shown.text} />}
        </span>
      )}
    </span>
  );
}
ActivityLabel.displayName = 'ActivityLabel';
export default ActivityLabel;
