export function segmenters(locale: string) {
  if (
    typeof Intl.Segmenter !== 'function' ||
    !locale ||
    !Intl.Segmenter.supportedLocalesOf(locale).length
  )
    throw new RangeError('Typewriter requires Intl.Segmenter and a supported locale');
  return {
    words: new Intl.Segmenter(locale, { granularity: 'word' }),
    graphemes: new Intl.Segmenter(locale, { granularity: 'grapheme' }),
  };
}
export type Segments = ReturnType<typeof segmenters>;

// Intervals are UTF-16 offsets in a complete inline run, including punctuation.
export function intervals(
  text: string,
  offset: number,
  streaming: boolean,
  segments: Segments,
  emit: (start: number, end: number, immediate: boolean) => void,
) {
  if (streaming && /[\uD800-\uDBFF]$/.test(text) && offset < text.length) text = text.slice(0, -1);
  if (offset === text.length) return;
  if (offset) {
    const last = segments.graphemes.segment(text).containing(offset - 1)!;
    const end = last.index + last.segment.length;
    if (end > offset) {
      emit(offset, end, true);
      offset = end;
    }
  }
  const tail = text.slice(offset);
  let start = -1;
  let wordEnd = 0;
  for (const part of segments.words.segment(tail)) {
    if (!part.isWordLike) continue;
    const index = offset + part.index;
    if (start >= 0) emit(start, index, false);
    else if (offset && index > offset) emit(offset, index, true);
    start = start < 0 && !offset ? 0 : index;
    wordEnd = index + part.segment.length;
  }
  if (start < 0) {
    if (tail && (!streaming || offset > 0)) emit(offset, text.length, offset > 0);
  } else if (!streaming || wordEnd < text.length) {
    emit(start, text.length, false);
  }
}
