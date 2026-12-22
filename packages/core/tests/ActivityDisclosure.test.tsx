import { createRef } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import ActivityDisclosure from '../src/components/activity-disclosure/ActivityDisclosure.js';
import ActivityStatus from '../src/components/activity-status/ActivityStatus.js';
import { rotation } from '../src/components/activity-status/rotation.js';
import { stars } from '../src/components/activity-status/stars.js';

const actions = [
  { id: 'a', label: 'Kalender geprüft' },
  { id: 'b', label: 'Suche' },
  { id: 'c', label: 'Antwort' },
];
const advance = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
let media: EventTarget & { matches: boolean };
beforeEach(() => {
  vi.useFakeTimers();
  media = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal('matchMedia', () => media);
  vi.stubGlobal(
    'Image',
    class {
      src = '';
      decode() {
        return Promise.resolve();
      }
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it('visits each of the 15 stars once per round, including boundary collisions', () => {
  const next = rotation(stars.length, () => 0);
  expect(stars).toHaveLength(15);
  let previous = -1;
  for (let round = 0; round < 4; round++) {
    const batch = Array.from({ length: 15 }, next);
    expect(new Set(batch.map((s) => s.index)).size).toBe(15);
    expect(batch[0]!.index).not.toBe(previous);
    expect(batch.every((s) => s.cycles === 2)).toBe(true);
    previous = batch.at(-1)!.index;
  }
  for (const value of [0.5, 0.999]) {
    const choose = rotation(15, () => value);
    expect(choose().cycles).toBe(value === 0.5 ? 3 : 4);
  }
});

it('renders only the current status with no control or history', () => {
  const ref = createRef<HTMLDivElement>();
  const { container } = render(<ActivityStatus action={actions[1]!} ref={ref} id="work" />);
  expect(screen.getByRole('status')).toBe(ref.current);
  expect(ref.current).toHaveAttribute('id', 'work');
  expect(screen.getByRole('status')).toHaveTextContent('Suche');
  expect(container.querySelector('button, ol, [aria-expanded]')).toBeNull();
});

it('keeps an empty history invisible and a single completed step expandable without stars', () => {
  const { container, rerender } = render(
    <ActivityDisclosure actions={[]} completedLabel="Keine Schritte" />,
  );
  expect(container).toBeEmptyDOMElement();
  rerender(<ActivityDisclosure actions={actions.slice(0, 1)} completedLabel="1 Arbeitsschritt" />);
  const trigger = screen.getByRole('button', { name: '1 Arbeitsschritt' });
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(container.querySelector('img, [role=status]')).toBeNull();
  fireEvent.click(trigger);
  expect(screen.getByRole('listitem')).toHaveTextContent('Kalender geprüft');
  expect(screen.getAllByRole('button')).toHaveLength(1);
  expect(vi.getTimerCount()).toBe(0);
});

it('preserves independent details by ID and excludes closed panels from interaction', () => {
  const ref = createRef<HTMLButtonElement>();
  const steps = [
    actions[0]!,
    { ...actions[1]!, details: <a href="/source">Quelle</a> },
    { ...actions[2]!, details: <code>42</code> },
  ];
  const { rerender } = render(
    <ActivityDisclosure actions={steps} completedLabel="3 Schritte" id="work" ref={ref} />,
  );
  const button = ref.current!;
  expect(button.id).toBe('work');
  const panel = (control: HTMLElement) =>
    document.getElementById(control.getAttribute('aria-controls')!)!;
  expect(panel(button)).toHaveAttribute('inert');
  button.focus();
  fireEvent.click(button);
  expect(button).toHaveFocus();
  const search = screen.getByRole('button', { name: 'Suche' });
  const answer = screen.getByRole('button', { name: 'Antwort' });
  expect(panel(search)).toHaveAttribute('inert');
  expect(panel(search)).not.toBe(panel(answer));
  fireEvent.click(search);
  fireEvent.click(answer);
  expect(screen.getByRole('link')).toHaveTextContent('Quelle');
  expect(screen.getByRole('code')).toHaveTextContent('42');
  fireEvent.click(answer);
  expect(screen.queryByRole('code')).toBeNull();
  fireEvent.click(button);
  expect(screen.queryByRole('link')).toBeNull();
  expect(panel(button)).toHaveAttribute('inert');
  rerender(
    <ActivityDisclosure
      actions={[...steps].reverse()}
      completedLabel="3 Schritte · 11 Sek."
      ref={ref}
    />,
  );
  fireEvent.click(button);
  expect(button).toHaveAccessibleName('3 Schritte · 11 Sek.');
  expect(search).toHaveAttribute('aria-expanded', 'true');
  expect(panel(search)).not.toHaveAttribute('inert');
  expect(answer).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getByRole('link')).toBeVisible();
});

it('honors consumer click cancellation', () => {
  render(
    <ActivityDisclosure
      actions={actions}
      completedLabel="3 Schritte"
      onClick={(event) => event.preventDefault()}
    />,
  );
  fireEvent.click(screen.getByRole('button'));
  expect(screen.queryByRole('list')).toBeNull();
});

it('does not restart a star on updates, shimmers after reveal, then advances and cleans up', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const { container, rerender, unmount } = render(<ActivityStatus action={actions[1]!} />);
  await vi.dynamicImportSettled();
  const img = container.querySelector('img')!;
  const src = img.src;
  expect(src).toContain('#cycle-1');
  await advance(700);
  expect(container.querySelector('.chayns-activity__shimmer')).toHaveTextContent('Suche');
  rerender(<ActivityStatus action={actions[2]!} />);
  expect(img.src).toBe(src);
  expect(container.querySelector('.chayns-activity__exit')).toBeInTheDocument();
  await advance(220);
  expect(container.querySelector('.chayns-activity__label')).toHaveTextContent('Antwort');
  await advance(3079);
  expect(img.src).toBe(src);
  await advance(1);
  expect(img.src).toContain('#cycle-2');
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

it('handles reduced motion changes including a pending transition without splitting graphemes', async () => {
  const { container, rerender } = render(<ActivityStatus action={{ id: '1', label: '👩‍💻é' }} />);
  expect(container.querySelectorAll('.chayns-activity__enter')).toHaveLength(2);
  rerender(<ActivityStatus action={actions[2]!} />);
  act(() => {
    media.matches = true;
    media.dispatchEvent(new Event('change'));
  });
  await advance(4000);
  expect(container.querySelector('.chayns-activity__label')).toHaveTextContent('Antwort');
  expect(container.querySelector('.chayns-activity__shimmer')).toBeNull();
  expect(container.querySelector('img')!.src).not.toContain('#cycle');
  expect(vi.getTimerCount()).toBe(0);
});

it('finishes one fade even when actions arrive faster than the transition', async () => {
  const { rerender, container } = render(<ActivityStatus action={actions[0]!} />);
  rerender(<ActivityStatus action={actions[1]!} />);
  await advance(180);
  rerender(<ActivityStatus action={actions[2]!} />);
  await advance(40);
  expect(container.querySelector('.chayns-activity__label')).toHaveTextContent('Antwort');
  expect(container.querySelector('.chayns-activity__exit')).toBeNull();
});

it('keeps long and joining text intact and transitions to a single shimmer element', async () => {
  const text = 'تتم الآن مراجعة المستندات';
  const { container } = render(<ActivityStatus action={{ id: 'one', label: text }} />);
  expect(container.querySelectorAll('.chayns-activity__enter')).toHaveLength(1);
  await advance(500);
  expect(container.querySelector('.chayns-activity__shimmer')).toHaveTextContent(text);
});

it('only adds a separator when the localized duration is present', () => {
  const props = { actions, completedLabel: '3 Schritte' };
  const { rerender } = render(<ActivityDisclosure {...props} durationLabel="11 Sek." />);
  const button = screen.getByRole('button', { name: '3 Schritte · 11 Sek.' });
  rerender(<ActivityDisclosure {...props} durationLabel="  " />);
  expect(button).toHaveAccessibleName('3 Schritte');
});

it('keeps the status mounted without a label and reveals a text that arrives later', async () => {
  const warn = vi.spyOn(console, 'warn').mockReturnValue(undefined);
  expect(renderToString(<ActivityStatus action={{ id: 'a', label: ' ' }} />)).toContain('status');
  const missing = { id: 'a' } as { id: string; label: string };
  const { container, rerender } = render(<ActivityStatus action={missing} />);
  rerender(<ActivityStatus action={{ id: 'a', label: ' ' }} />);
  const status = screen.getByRole('status');
  expect(status).toHaveTextContent('');
  expect(warn).toHaveBeenCalledExactlyOnceWith(expect.stringContaining('ActivityStatus'));
  await advance(5000);
  rerender(<ActivityStatus action={actions[1]!} />);
  rerender(<ActivityStatus action={{ id: 'a', label: 'Suche' }} />);
  expect(screen.getByRole('status')).toBe(status);
  expect(container.querySelector('.chayns-activity__exit')).toBeNull();
  expect(container.querySelectorAll('.chayns-activity__enter')).toHaveLength(5);
  rerender(<ActivityStatus action={{ id: '', label: 'Antwort' }} />);
  await advance(220);
  expect(container.querySelector('.chayns-activity__label')).toHaveTextContent('Antwort');
  expect(warn).toHaveBeenCalledTimes(2);
});

it('keeps the visible label when an action returns before the fade ends', async () => {
  const { container, rerender } = render(<ActivityStatus action={actions[0]!} />);
  await advance(2000);
  const label = container.querySelector('.chayns-activity__fade')!;
  const shimmer = container.querySelector('.chayns-activity__shimmer');
  rerender(<ActivityStatus action={actions[1]!} />);
  expect(label).toHaveClass('chayns-activity__exit');
  await advance(180);
  rerender(<ActivityStatus action={actions[0]!} />);
  await advance(1000);
  expect(container.querySelector('.chayns-activity__fade')).toBe(label);
  expect(label).not.toHaveClass('chayns-activity__exit');
  expect(container.querySelector('.chayns-activity__shimmer')).toBe(shimmer);
});

it('updates the text of the same action in place without another fade or reveal', async () => {
  const { container, rerender } = render(<ActivityStatus action={{ id: 'a', label: 'Lädt' }} />);
  const delays = () =>
    Array.from(container.querySelectorAll<HTMLElement>('.chayns-activity__enter'), (glyph) =>
      Number.parseFloat(glyph.style.animationDelay),
    );
  expect(delays()).toEqual([0, 28, 56, 84]);
  await advance(100);
  rerender(<ActivityStatus action={{ id: 'a', label: 'Liest' }} />);
  expect(container.querySelector('.chayns-activity__exit')).toBeNull();
  expect(container.querySelector('.chayns-activity__layout')).toHaveTextContent('Liest');
  expect(delays()).toEqual([-100, -72, -44, -16, 12]);
  await advance(540);
  const shimmer = container.querySelector('.chayns-activity__shimmer')!;
  rerender(<ActivityStatus action={{ id: 'a', label: 'Liest Datei' }} />);
  expect(container.querySelector('.chayns-activity__shimmer')).toBe(shimmer);
  expect(shimmer).toHaveTextContent('Liest Datei');
  expect(container.querySelector('.chayns-activity__enter, .chayns-activity__exit')).toBeNull();
});

it('places the animated glyphs on the measured text and follows a resize', () => {
  let resize: () => void = vi.fn();
  const disconnect = vi.fn();
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        resize = callback;
      }
      observe = vi.fn();
      disconnect = disconnect;
    },
  );
  let line = 1;
  const range = {
    start: 0,
    setStart(_: Node, offset: number) {
      this.start = offset;
    },
    setEnd: vi.fn(),
    getBoundingClientRect() {
      return new DOMRect(this.start * 7, this.start > 1 ? line * 20 : 0, 7, 16);
    },
  };
  vi.spyOn(document, 'createRange').mockReturnValue(range as unknown as Range);
  const { container, unmount } = render(<ActivityStatus action={{ id: 'a', label: 'A Wo' }} />);
  const positions = () =>
    Array.from(container.querySelectorAll<HTMLElement>('.chayns-activity__glyph'), (glyph) => [
      glyph.textContent,
      glyph.style.left,
      glyph.style.top,
    ]);
  expect(positions()).toEqual([
    ['A', '0px', '0px'],
    ['W', '14px', '20px'],
    ['o', '21px', '20px'],
  ]);
  line = 0;
  resize();
  expect(positions()[1]).toEqual(['W', '14px', '0px']);
  unmount();
  expect(disconnect).toHaveBeenCalled();
});

it('renders repeated, missing and unnamed steps without losing the remaining history', () => {
  const warn = vi.spyOn(console, 'warn').mockReturnValue(undefined);
  const error = vi.spyOn(console, 'error').mockReturnValue(undefined);
  const steps = [
    { id: 'a', label: 'Erster', details: 'Details 1' },
    { id: 'a', label: 'Zweiter', details: 'Details 2' },
    { id: '', label: 'Dritter' },
    { id: '', label: 'Vierter' },
    { id: 'b', label: ' ' },
  ];
  const { container, rerender } = render(
    <ActivityDisclosure actions={steps} completedLabel="5 Schritte" />,
  );
  fireEvent.click(screen.getByRole('button', { name: '5 Schritte' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(4);
  fireEvent.click(screen.getByRole('button', { name: 'Zweiter' }));
  expect(screen.getByRole('button', { name: 'Erster' })).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getByRole('button', { name: 'Zweiter' })).toHaveAttribute('aria-expanded', 'true');
  rerender(<ActivityDisclosure actions={steps} completedLabel=" " />);
  expect(container).toBeEmptyDOMElement();
  rerender(<ActivityDisclosure actions={steps.slice(4)} completedLabel="1 Schritt" />);
  expect(container).toBeEmptyDOMElement();
  expect(warn).toHaveBeenCalledExactlyOnceWith(expect.stringContaining('ActivityDisclosure'));
  expect(error).not.toHaveBeenCalled();
});

it('does not warn about runtime data in production', () => {
  vi.stubEnv('NODE_ENV', 'production');
  const warn = vi.spyOn(console, 'warn').mockReturnValue(undefined);
  render(<ActivityStatus action={{ id: 'a', label: '' }} />);
  expect(warn).not.toHaveBeenCalled();
  vi.unstubAllEnvs();
});
