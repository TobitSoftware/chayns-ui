import { cloneElement, createElement, Fragment, version } from 'react';
import type { ReactNode } from 'react';
import { describe } from './tree.js';
import type { ElementNode, Source } from './tree.js';
import { intervals } from './segments.js';
import type { Segments } from './segments.js';

interface Step {
  start?: number;
  finish?: number;
}
interface Piece {
  text: string;
  step: Step;
}
interface History {
  visible: Map<string, Piece[]>;
  atoms: Map<string, { element: ElementNode; step: Step }>;
  guards: Map<string, string>;
  counts: Map<string, Set<Step>>;
  last: number;
  generation: number;
}
export function emptyHistory(): History {
  return {
    visible: new Map(),
    atoms: new Map(),
    guards: new Map(),
    counts: new Map(),
    last: -Infinity,
    generation: 0,
  };
}

function isAppend(previous: History, sources: Source[]) {
  const shown = previous.visible.entries();
  let entry = shown.next();
  for (const source of sources) {
    if (entry.done) return true;
    if (!source.text) continue;
    const [path, pieces] = entry.value;
    const prefix = pieces.map((p) => p.text).join('');
    if (source.path !== path || !source.text.startsWith(prefix)) return false;
    entry = shown.next();
    if (!entry.done && source.text !== prefix) return false;
  }
  return !!entry.done;
}

export function sequence(
  children: ReactNode,
  id: string | undefined,
  segments: Segments,
  streaming: boolean,
  instant: boolean,
  previous: History,
) {
  const tree = describe(children, id);
  const restart = !isAppend(previous, tree.sources);
  const history = emptyHistory();
  history.guards = tree.guards;
  history.generation = previous.generation + Number(restart);
  if (!restart) history.last = previous.last;
  const queue: Step[] = [];
  const active = new Set<Step>();
  let cursor = 0;
  const pieces = new Map<Source, Piece[]>();
  const remaining = new Map<string, number>();
  for (const [path, name] of tree.guards) {
    const count = previous.counts.get(path)?.size;
    if (count) remaining.set(path, count);
    else if (
      restart &&
      Array.from(previous.guards).some(
        ([old, identity]) =>
          previous.counts.has(old) && (identity === name || !tree.guards.has(old)),
      )
    )
      remaining.set(path, Infinity);
  }
  function retain(step: Step) {
    if (instant) delete step.finish;
    else if (step.finish !== undefined) active.add(step);
  }
  for (const item of tree.runs) {
    if ('element' in item) {
      const { element, path } = item;
      const old = previous.atoms.get(path);
      const step: Step =
        old?.element.type === element.type && old.element.key === element.key ? old.step : {};
      if (step.start === undefined) queue.push(step);
      else retain(step);
      item.render = () => {
        if (step.start === undefined) return null;
        history.atoms.set(path, { element, step });
        if (typeof element.type !== 'string') return element;
        if (step.finish === undefined) {
          // React 18 drops a boolean inert attribute on native nodes.
          return version.startsWith('18.') && element.props.inert === true
            ? cloneElement(element, { inert: '' })
            : element;
        }
        return cloneElement(element, {
          className: [element.props.className, 'chayns-typewriter-fade'].filter(Boolean).join(' '),
          inert: version.startsWith('18.') ? '' : true,
        });
      };
      continue;
    }
    // A skipped run needs no word DOM. Only labels and IDs need exact word counts.
    if (instant && item.sources.every((source) => source.guards.length === 0)) {
      for (const source of item.sources) {
        if (source.text)
          history.visible.set(source.path, [{ text: source.text, step: { start: 0 } }]);
        source.render = () => source.text;
      }
      continue;
    }
    let offset = 0;
    for (const source of item.sources) {
      const kept = restart ? [] : (previous.visible.get(source.path)?.slice() ?? []);
      pieces.set(source, kept);
      for (const piece of kept) {
        offset += piece.text.length;
        retain(piece.step);
      }
    }
    let index = 0;
    intervals(
      item.text,
      offset,
      streaming && !item.closed && !instant,
      segments,
      (start, end, immediate) => {
        const step: Step = {};
        const owners = new Set<string>();
        while (index < item.sources.length) {
          const source = item.sources[index]!;
          if (source.start >= end) break;
          const stop = source.start + source.text.length;
          if (stop > start) {
            const text = source.text.slice(Math.max(0, start - source.start), end - source.start);
            if (text) {
              pieces.get(source)!.push({ text, step });
              for (const path of source.guards) owners.add(path);
            }
          }
          if (stop > end) break;
          index++;
        }
        if (restart)
          for (const path of owners) {
            const count = remaining.get(path) ?? 0;
            if (count > 0) {
              immediate = true;
              remaining.set(path, count - 1);
            }
          }
        if (immediate) step.start = 0;
        else queue.push(step);
      },
    );
  }
  for (const source of tree.sources) {
    const parts = pieces.get(source);
    if (!parts) continue;
    const shown: Piece[] = [];
    const nodes: ReactNode[] = [];
    // Cache completed fragments so React reconciles only the changing tail.
    const chunks: ReactNode[] = [];
    const chunkSize = 64;
    const dirty = new Set<number>();
    const fading = new Set<number>();
    function span(i: number) {
      const piece = shown[i]!;
      // Name computation may trim whitespace inside separate inline elements.
      // Keep separators as sibling text nodes, in the same reveal step.
      const word = piece.text.trimEnd();
      if (!word) return piece.text;
      const key = history.generation + '-' + i;
      const node = createElement(
        'span',
        { key, className: piece.step.finish === undefined ? undefined : 'chayns-typewriter-fade' },
        word,
      );
      return word === piece.text
        ? node
        : createElement(Fragment, { key }, node, piece.text.slice(word.length));
    }
    source.render = () => {
      for (const i of fading)
        if (shown[i]!.step.finish === undefined) {
          nodes[i] = span(i);
          dirty.add(Math.floor(i / chunkSize));
          fading.delete(i);
        }
      while (shown.length < parts.length) {
        const i = shown.length;
        const piece = parts[i]!;
        if (piece.step.start === undefined) break;
        shown.push(piece);
        if (piece.step.finish !== undefined) fading.add(i);
        nodes.push(span(i));
        dirty.add(Math.floor(i / chunkSize));
        for (const path of source.guards) {
          let counted = history.counts.get(path);
          if (!counted) {
            counted = new Set();
            history.counts.set(path, counted);
          }
          counted.add(piece.step);
        }
      }
      if (shown.length) history.visible.set(source.path, shown);
      for (const n of dirty)
        chunks[n] = createElement(
          Fragment,
          { key: n },
          nodes.slice(n * chunkSize, (n + 1) * chunkSize),
        );
      dirty.clear();
      return chunks.length ? chunks.slice() : null;
    };
  }
  return {
    history,
    advance(now: number, gap: number, duration: number) {
      for (const step of active)
        if (step.finish! <= now) {
          delete step.finish;
          active.delete(step);
        }
      while (cursor < queue.length && (instant || now >= history.last + gap)) {
        const step = queue[cursor++]!;
        step.start = now;
        if (!instant) {
          history.last = now;
          step.finish = now + duration;
          active.add(step);
          break;
        }
      }
      let next = cursor < queue.length ? history.last + gap : Infinity;
      for (const step of active) next = Math.min(next, step.finish!);
      return { content: tree.render(), delay: next - now };
    },
  };
}
