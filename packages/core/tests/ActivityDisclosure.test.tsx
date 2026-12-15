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
  expect(() => renderToString(<ActivityStatus action={{ id: 'a', label: ' ' }} />)).toThrow(
    /nonempty/,
  );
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

it('honors consumer click cancellation and rejects ambiguous labels and IDs', () => {
  render(
    <ActivityDisclosure
      actions={actions}
      completedLabel="3 Schritte"
      onClick={(event) => event.preventDefault()}
    />,
  );
  fireEvent.click(screen.getByRole('button'));
  expect(screen.queryByRole('list')).toBeNull();
  expect(() =>
    renderToString(
      <ActivityDisclosure actions={[actions[0]!, actions[0]!]} completedLabel="2 Schritte" />,
    ),
  ).toThrow(/unique/);
  expect(() => renderToString(<ActivityDisclosure actions={actions} completedLabel=" " />)).toThrow(
    /nonempty/,
  );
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
