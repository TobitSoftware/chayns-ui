import { createRef, Fragment, StrictMode } from 'react';
import { createPortal } from 'react-dom';
import { renderToString } from 'react-dom/server';
import { act, render, screen, cleanup } from '@testing-library/react';
import { beforeEach, afterEach, expect, it, vi } from 'vitest';
import Typewriter from '../src/components/typewriter/Typewriter.js';
import { describe as describeTree } from '../src/components/typewriter/tree.js';
import { segmenters } from '../src/components/typewriter/segments.js';
import { readFileSync } from 'node:fs';
const motion = readFileSync('packages/tokens/src/motion.css', 'utf8');

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });
let media: EventTarget & { matches: boolean };
beforeEach(() => {
  vi.useFakeTimers();
  media = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal('matchMedia', () => media);
  const style = document.createElement('style');
  style.textContent = motion.replace(':root', 'div');
  document.head.append(style);
});
afterEach(() => {
  cleanup();
  document.head.querySelectorAll('style').forEach((style) => style.remove());
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('shares an inline word across markup and respects stagger and duration', () => {
  const ref = createRef<HTMLDivElement>();
  const { container } = render(
    <StrictMode>
      <Typewriter locale="de" ref={ref} lang="de">
        Hel<strong>lo</strong> Welt!
      </Typewriter>
    </StrictMode>,
  );
  expect(ref.current).toHaveAttribute('lang', 'de');
  expect(container.textContent).toBe('Hello ');
  expect(container.querySelectorAll('strong')).toHaveLength(1);
  expect(container.querySelectorAll('.chayns-typewriter-fade')).toHaveLength(2);
  advance(39);
  expect(container.textContent).toBe('Hello ');
  advance(1);
  expect(container.textContent).toBe('Hello Welt!');
  advance(180);
  expect(container.querySelectorAll('.chayns-typewriter-fade')).toHaveLength(1);
  advance(40);
  expect(container.querySelector('.chayns-typewriter-fade')).toBeNull();
  expect(vi.getTimerCount()).toBe(0);
});

it('retains partial words, updates punctuation and discards stale work', () => {
  const view = (text: string, stream = true) => (
    <Typewriter locale="de" isStreaming={stream}>
      {text}
    </Typewriter>
  );
  const { container, rerender, unmount } = render(view('Hal'));
  expect(container.textContent).toBe('');
  rerender(view('Hallo '));
  expect(container.textContent).toBe('Hallo ');
  const first = container.querySelector('span');
  rerender(view('Hallo ! Alt Ende'));
  expect(container.textContent).toBe('Hallo ! ');
  rerender(view('Hallo ! Neu Ende'));
  advance(40);
  expect(container.textContent).toBe('Hallo ! Neu ');
  expect(container.querySelector('span')).toBe(first);
  rerender(view('Hallo ! Neu Ende', false));
  advance(40);
  expect(container.textContent).toBe('Hallo ! Neu Ende');
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

it('extends a visible grapheme without replay and preserves pending surrogate pairs', () => {
  const { container, rerender } = render(<Typewriter locale="de">e{null}</Typewriter>);
  advance(220);
  rerender(
    <Typewriter locale="de">
      e<em>{'\u0301'}</em>
    </Typewriter>,
  );
  expect(container.textContent).toBe('é');
  expect(container.querySelector('.chayns-typewriter-fade')).toBeNull();
  rerender(
    <Typewriter locale="de" isStreaming>
      {'\ud83c'}
    </Typewriter>,
  );
  expect(container.textContent).toBe('');
  rerender(<Typewriter locale="de">🌱</Typewriter>);
  expect(container.textContent).toBe('🌱');
});

it('keeps keyed fields, refs, nested labels and focus through a restart', () => {
  const ref = createRef<HTMLInputElement>();
  const view = (name: string, text: string) => (
    <Typewriter locale="de">
      <p>{text}</p>
      <Fragment key="form">
        {
          new Set([
            <label key="l" htmlFor="x" id="lbl">
              {name}
            </label>,
            <input key="i" id="x" aria-labelledby="lbl" ref={ref} />,
          ])
        }
      </Fragment>
    </Typewriter>
  );
  const { rerender } = render(view('Name', 'Hallo'));
  advance(80);
  expect(ref.current).toHaveAttribute('inert');
  advance(220);
  const input = screen.getByRole('textbox');
  expect(input).not.toHaveAttribute('inert');
  input.focus();
  ref.current!.value = 'Ada';
  rerender(view('Vorname', 'Neuer Text'));
  expect(input).toHaveAccessibleName('Vorname');
  expect(ref.current).toBe(input);
  expect(input).toHaveFocus();
  expect(input).toHaveValue('Ada');
});

it('retains consumer inert, structured HTML, opaque children and editable areas', () => {
  const Custom = () => <b>Opaque</b>;
  const { container } = render(
    <Typewriter locale="en">
      <table>
        <tbody>
          <tr>
            <td>Cell</td>
          </tr>
        </tbody>
      </table>
      <ul>
        <li>Entry</li>
      </ul>
      <Custom />
      <button inert disabled>
        OK
      </button>
      <div data-typewriter-atomic="true">A B</div>
    </Typewriter>,
  );
  expect(container.querySelector('table>tbody>tr>td>span')).toHaveTextContent('Cell');
  expect(container.querySelector('b')).toBeNull();
  advance(400);
  expect(container.querySelector('ul>li')).toHaveTextContent('Entry');
  expect(container.querySelector('b')).toHaveTextContent('Opaque');
  expect(screen.getByText('OK')).toHaveAttribute('inert');
  expect(screen.getByText('A B').children).toHaveLength(0);
});

it('flushes instantly, reacts to motion changes and does not replay', () => {
  const view = (instant: boolean) => (
    <Typewriter locale="de" instant={instant} isStreaming>
      Ein langer Text
    </Typewriter>
  );
  const { container, rerender } = render(view(false));
  act(() => {
    media.matches = true;
    media.dispatchEvent(new Event('change'));
  });
  expect(container.textContent).toBe('Ein langer Text');
  expect(container.querySelector('.chayns-typewriter-fade')).toBeNull();
  act(() => {
    media.matches = false;
    media.dispatchEvent(new Event('change'));
  });
  expect(container.textContent).toBe('Ein langer Text');
  rerender(view(true));
  expect(vi.getTimerCount()).toBe(0);
});

it('hydrates an empty root and validates unsupported inputs', () => {
  const node = (
    <Typewriter locale="de" instant>
      Test
    </Typewriter>
  );
  const container = document.createElement('div');
  container.innerHTML = renderToString(node);
  expect(container.innerHTML).toBe('<div></div>');
  render(node, { hydrate: true, container });
  expect(container.textContent).toBe('Test');
  expect(() => segmenters('zz-ZZ')).toThrow();
  expect(() => describeTree(createPortal('test', document.body), undefined)).toThrow(/portals/);
  expect(() => describeTree(Promise.resolve('test'), undefined)).toThrow(/promises/);
  expect(() => describeTree(['test'].values(), undefined)).toThrow(/iterator/);
  expect(() => describeTree(<ul>invalid</ul>, undefined)).toThrow(/invalid/);
});

it('renders an editable root without spans and rejects toggling it in place', () => {
  const { container, rerender } = render(
    <Typewriter locale="en" contentEditable suppressContentEditableWarning>
      One two
    </Typewriter>,
  );
  expect(container.textContent).toBe('One two');
  expect(container.querySelector('span')).toBeNull();
  expect(() => rerender(<Typewriter locale="en">One</Typewriter>)).toThrow(/new key/);
});

it('skips long messages without creating a DOM node for every word', () => {
  const text = 'Antwort '.repeat(5000);
  const { container, rerender } = render(
    <Typewriter locale="de" instant>
      {text}
    </Typewriter>,
  );
  expect(container.textContent).toBe(text);
  expect(container.querySelectorAll('span')).toHaveLength(0);
  rerender(<Typewriter locale="de">{text + 'Ende'}</Typewriter>);
  expect(container.textContent).toBe(text + 'Ende');
  expect(container.querySelectorAll('.chayns-typewriter-fade')).toHaveLength(1);
});

it('preserves partially visible nested labels and never renders empty headers while waiting', () => {
  const tree = (text: string) => (
    <Typewriter id="root" locale="de">
      <label>{text}</label>
      <table>
        <tbody>
          <tr>
            <th scope="row">Anzahl</th>
          </tr>
        </tbody>
      </table>
    </Typewriter>
  );
  const { container, rerender } = render(tree('Ein kurzer Name'));
  expect(container.querySelector('th')).toBeNull();
  rerender(tree('Mein neuer Name'));
  expect(container.querySelector('label')).toHaveTextContent('Mein neuer');
  expect(container.querySelector('label span')).not.toHaveClass('chayns-typewriter-fade');
  advance(80);
  expect(container.querySelector('th')).toHaveTextContent('Anzahl');
});

it('keeps moved protected text and keyed controls accessible on reorder', () => {
  const field = <input key="field" aria-labelledby="name" />;
  const { rerender } = render(
    <Typewriter locale="en">
      <span key="a" id="name">
        Name
      </span>
      {field}
    </Typewriter>,
  );
  advance(300);
  const input = screen.getByRole('textbox');
  input.focus();
  rerender(
    <Typewriter locale="en">
      {field}
      <strong key="b" id="name">
        Your full name
      </strong>
    </Typewriter>,
  );
  expect(input).toHaveFocus();
  expect(input).toHaveAccessibleName('Your full name');
});

it('preserves direct ASCII whitespace and processes symbol-only streams at the boundary', () => {
  expect(describeTree(<ul> </ul>, undefined).render()).toMatchObject({ props: { children: ' ' } });
  const { container, rerender } = render(
    <Typewriter locale="de" isStreaming>
      🌱!
    </Typewriter>,
  );
  expect(container.textContent).toBe('');
  rerender(
    <Typewriter locale="de" isStreaming>
      🌱!
      <br />
      Ende
    </Typewriter>,
  );
  expect(container.textContent).toBe('🌱!');
  advance(40);
  expect(container.querySelector('br')).toBeInTheDocument();
  expect(container.textContent).toBe('🌱!');
});
