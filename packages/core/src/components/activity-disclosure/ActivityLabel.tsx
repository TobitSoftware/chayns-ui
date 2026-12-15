import { useEffect, useMemo, useRef, useState } from 'react';

interface LabelProps {
  text: string;
  identity: string;
  complete: boolean;
  reduced: boolean;
}

function animatedWords(text: string) {
  // Keep joining scripts intact and bound the temporary DOM for long localized labels.
  if (
    typeof Intl.Segmenter !== 'function' ||
    text.length > 80 ||
    /\p{Script=Arabic}|\p{Script=Syriac}/u.test(text)
  )
    return null;
  const segmenter = new Intl.Segmenter('und', { granularity: 'grapheme' });
  let count = 0;
  const words = text.split(/(\s+)/u).map((word, i) => {
    if (!word || /^\s/u.test(word)) {
      count += word.length;
      return word;
    }
    const glyphs = Array.from(segmenter.segment(word), ({ segment, index }) => {
      const delay = count++ * 28;
      return (
        <span
          key={index}
          className="chayns-activity__enter"
          style={{ animationDelay: delay + 'ms' }}
        >
          {segment}
        </span>
      );
    });
    return (
      <span key={i} className="chayns-activity__word">
        {glyphs}
      </span>
    );
  });
  return { words, count };
}

function IncomingLabel({ text }: { text: string }) {
  const [settled, setSettled] = useState(false);
  const reveal = useMemo(() => (settled ? null : animatedWords(text)), [settled, text]);
  const count = reveal?.count ?? 0;
  useEffect(() => {
    if (settled) return;
    const timer = setTimeout(() => setSettled(true), count * 28 + 500);
    return () => clearTimeout(timer);
  }, [count, settled]);
  if (settled) return <span className="chayns-activity__shimmer">{text}</span>;
  if (!reveal) return <span className="chayns-activity__enter">{text}</span>;
  return <span>{reveal.words}</span>;
}
IncomingLabel.displayName = 'IncomingLabel';

function ActivityLabel({ text, identity, complete, reduced }: LabelProps) {
  const [shown, setShown] = useState({ identity, text, complete });
  const changing = shown.identity !== identity || shown.text !== text;
  const latest = useRef(shown);
  useEffect(() => {
    latest.current = { identity, text, complete };
  }, [identity, text, complete]);
  // Fade the actual visible label. Rapid snapshots replace the pending destination.
  useEffect(() => {
    if (!changing || reduced) return;
    const timer = setTimeout(() => setShown(latest.current), 220);
    return () => clearTimeout(timer);
  }, [changing, reduced]);
  if (reduced && changing) setShown({ identity, text, complete });
  return (
    <span aria-hidden="true" className="chayns-activity__label">
      {reduced ? (
        text
      ) : (
        <span className={changing ? 'chayns-activity__exit' : undefined}>
          {shown.complete ? (
            <span className="chayns-activity__enter">{shown.text}</span>
          ) : (
            <IncomingLabel key={JSON.stringify([shown.identity, shown.text])} text={shown.text} />
          )}
        </span>
      )}
    </span>
  );
}
ActivityLabel.displayName = 'ActivityLabel';
export default ActivityLabel;
