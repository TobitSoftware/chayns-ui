import { act, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import Accordion from '../src/components/accordion/Accordion.js';

describe('Accordion motion', () => {
  let originalAnimate: PropertyDescriptor | undefined;

  afterEach(() => {
    if (originalAnimate) Object.defineProperty(HTMLElement.prototype, 'animate', originalAnimate);
    else Reflect.deleteProperty(HTMLElement.prototype, 'animate');
    originalAnimate = undefined;
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('defers a nested panel resize write until its moving ancestor frame', () => {
    class ResizeObserverMock {
      target?: Element;

      constructor(readonly callback: ResizeObserverCallback) {
        observers.push(this);
      }

      observe(target: Element) {
        this.target = target;
      }

      disconnect = vi.fn();
      unobserve = vi.fn();
    }
    const observers: ResizeObserverMock[] = [];

    const frames = new Map<number, FrameRequestCallback>();
    let nextFrame = 0;
    originalAnimate = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'animate');
    Object.defineProperty(HTMLElement.prototype, 'animate', {
      configurable: true,
      value: vi.fn(),
    });
    vi.stubGlobal('ResizeObserver', ResizeObserverMock);
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      const id = ++nextFrame;
      frames.set(id, callback);
      return id;
    });
    vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));

    let nestedWidth = '300px';
    let nestedHeight = '100px';
    vi.spyOn(window, 'getComputedStyle').mockImplementation((element) => {
      const style = document.createElement('div').style;
      const isNestedInner =
        element instanceof HTMLElement &&
        element.classList.contains('chayns-accordion__inner') &&
        element.closest('.chayns-accordion')?.querySelector('.chayns-accordion__header')
          ?.textContent === 'Inner';
      if (isNestedInner) {
        return {
          blockSize: nestedHeight,
          inlineSize: nestedWidth,
          gridTemplateRows: '100px',
          getPropertyValue: () => '',
        } as CSSStyleDeclaration;
      }
      return style;
    });

    const { container, unmount } = render(
      <Accordion defaultOpen title="Outer">
        <Accordion defaultOpen title="Inner">
          Nested content
        </Accordion>
      </Accordion>,
    );
    const nestedPanel = container.querySelectorAll<HTMLElement>('.chayns-accordion__panel')[1]!;
    const nestedInner = nestedPanel.firstElementChild!;
    const nestedObserver = observers.find((observer) => observer.target === nestedInner);
    expect(nestedObserver).toBeDefined();

    const rowProperty = '--chayns-accordion-row';
    expect(nestedPanel.style.getPropertyValue(rowProperty)).toBe('100px');
    const outerPanel = container.querySelector<HTMLElement>('.chayns-accordion__panel')!;
    outerPanel.setAttribute('data-motion', '');
    nestedWidth = '301px';
    nestedHeight = '150px';

    act(() => nestedObserver.callback([], nestedObserver as unknown as ResizeObserver));

    expect(nestedPanel.style.getPropertyValue(rowProperty)).toBe('100px');
    expect(frames.size).toBe(1);

    act(() => {
      const [id, callback] = [...frames.entries()][0]!;
      frames.delete(id);
      callback(16);
    });

    expect(nestedPanel.style.getPropertyValue(rowProperty)).toBe('150px');
    unmount();
  });
});
