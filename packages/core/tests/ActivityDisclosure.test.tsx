import { createRef } from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import ActivityDisclosure from '../src/components/activity-disclosure/ActivityDisclosure.js';
import { rotation } from '../src/components/activity-disclosure/rotation.js';
import { stars } from '../src/components/activity-disclosure/stars.js';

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

it('renders an empty, single or complete sequence with localized status', () => {
  const { container, rerender } = render(<ActivityDisclosure actions={[]} />);
  expect(container).toBeEmptyDOMElement();
  const single = actions.slice(0, 1);
  rerender(<ActivityDisclosure actions={single} />);
  expect(screen.getByRole('button')).toBeDisabled();
  expect(screen.getByRole('status')).toHaveTextContent('Kalender geprüft');
  rerender(<ActivityDisclosure actions={single} completedLabel="1 Aktion ausgeführt" />);
  const trigger = screen.getByRole('button', { name: '1 Aktion ausgeführt' });
  fireEvent.click(trigger);
  expect(screen.getByRole('listitem')).toHaveTextContent('Kalender geprüft');
  expect(document.getElementById(trigger.getAttribute('aria-controls')!)).toContainElement(
    screen.getByRole('list'),
  );
});

it('preserves the button, open state, history and focus on completion', async () => {
  const ref = createRef<HTMLButtonElement>();
  const { rerender, container } = render(
    <ActivityDisclosure actions={actions.slice(0, 2)} id="work" ref={ref} />,
  );
  const button = ref.current!;
  expect(button.id).toBe('work');
  button.focus();
  fireEvent.click(button);
  const first = screen.getByRole('listitem');
  rerender(<ActivityDisclosure actions={actions} ref={ref} />);
  expect(screen.getAllByRole('listitem')[0]).toBe(first);
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  rerender(
    <ActivityDisclosure actions={actions} completedLabel="3 Aktionen ausgeführt" ref={ref} />,
  );
  expect(button).toHaveFocus();
  expect(button).toHaveAccessibleName('3 Aktionen ausgeführt');
  expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(3);
  await advance(1000);
  expect(container.querySelector('.chayns-activity__label')).toHaveTextContent(
    '3 Aktionen ausgeführt',
  );
  expect(container.querySelector('.chayns-activity__shimmer')).toBeNull();
  expect(vi.getTimerCount()).toBe(0);
});

it('honors consumer click cancellation and rejects ambiguous labels and IDs', () => {
  render(<ActivityDisclosure actions={actions} onClick={(event) => event.preventDefault()} />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.queryByRole('list')).toBeNull();
  expect(() => renderToString(<ActivityDisclosure actions={[actions[0]!, actions[0]!]} />)).toThrow(
    /unique/,
  );
  expect(() => renderToString(<ActivityDisclosure actions={actions} completedLabel=" " />)).toThrow(
    /nonempty/,
  );
});

it('does not restart a star on updates, shimmers after reveal, then advances and cleans up', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const { container, rerender, unmount } = render(
    <ActivityDisclosure actions={actions.slice(0, 2)} />,
  );
  await vi.dynamicImportSettled();
  const img = container.querySelector('img')!;
  const src = img.src;
  expect(src).toContain('#cycle-1');
  await advance(700);
  expect(container.querySelector('.chayns-activity__shimmer')).toHaveTextContent('Suche');
  rerender(<ActivityDisclosure actions={actions} />);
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
  const { container, rerender } = render(
    <ActivityDisclosure actions={[{ id: '1', label: '👩‍💻é' }]} />,
  );
  expect(container.querySelectorAll('.chayns-activity__enter')).toHaveLength(2);
  rerender(<ActivityDisclosure actions={actions} />);
  act(() => {
    media.matches = true;
    media.dispatchEvent(new Event('change'));
  });
  await advance(4000);
  expect(container.querySelector('.chayns-activity__label')).toHaveTextContent('Antwort');
  expect(container.querySelector('.chayns-activity__shimmer')).toBeNull();
  expect(container.querySelector('img')!.src).not.toContain('#cycle');
  expect(vi.getTimerCount()).toBe(0);
  rerender(<ActivityDisclosure actions={actions} completedLabel="Erledigt" />);
  expect(container.querySelector('.chayns-activity__label')).toHaveTextContent('Erledigt');
});

it('finishes one fade even when actions arrive faster than the transition', async () => {
  const { rerender, container } = render(<ActivityDisclosure actions={actions.slice(0, 1)} />);
  rerender(<ActivityDisclosure actions={actions.slice(0, 2)} />);
  await advance(180);
  rerender(<ActivityDisclosure actions={actions} />);
  await advance(40);
  expect(container.querySelector('.chayns-activity__label')).toHaveTextContent('Antwort');
  expect(container.querySelector('.chayns-activity__exit')).toBeNull();
});

it('keeps long and joining text intact and transitions to a single shimmer element', async () => {
  const text = 'تتم الآن مراجعة المستندات';
  const { container } = render(<ActivityDisclosure actions={[{ id: 'one', label: text }]} />);
  expect(container.querySelectorAll('.chayns-activity__enter')).toHaveLength(1);
  await advance(500);
  expect(container.querySelector('.chayns-activity__shimmer')).toHaveTextContent(text);
});
