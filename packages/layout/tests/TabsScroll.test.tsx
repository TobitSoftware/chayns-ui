import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Tabs } from '../src/components/tabs/Tabs.js';

function setup(disabled = false) {
  const ref = createRef<HTMLDivElement>();
  const onValueChange = vi.fn();
  render(
    <Tabs defaultValue="one" onValueChange={onValueChange}>
      <Tabs.List
        aria-label="Views"
        data-testid="list"
        ref={ref}
        scrollLeftLabel="Scroll left"
        scrollRightLabel="Scroll right"
      >
        {['one', 'two', 'three'].map((value) => (
          <Tabs.Tab disabled={disabled} key={value} value={value}>
            {value}
          </Tabs.Tab>
        ))}
      </Tabs.List>
    </Tabs>,
  );
  const list = screen.getByRole('tablist');
  const shell = list.parentElement!;
  const slot = shell.firstElementChild!;
  let width = 200;
  Object.defineProperty(shell, 'clientWidth', { configurable: true, get: () => width });
  Object.defineProperty(slot, 'offsetWidth', { configurable: true, value: 32 });
  Object.defineProperty(list, 'clientWidth', { configurable: true, get: () => width });
  Object.defineProperty(list, 'scrollWidth', { configurable: true, value: 300 });
  list.style.scrollPaddingLeft = '36px';
  vi.spyOn(list, 'getBoundingClientRect').mockImplementation(() => new DOMRect(0, 0, width, 42));
  const measurements = screen
    .getAllByRole('tab')
    .map((tab, index) =>
      vi
        .spyOn(tab, 'getBoundingClientRect')
        .mockImplementation(() => new DOMRect(index * 100 - list.scrollLeft, 0, 100, 42)),
    );
  const scrollTo = vi.fn();
  list.scrollTo = scrollTo;
  fireEvent(window, new Event('resize'));
  return {
    controls: within(shell),
    measurements,
    list,
    ref,
    scrollTo,
    onValueChange,
    resize: (next: number) => {
      width = next;
      fireEvent(window, new Event('resize'));
    },
  };
}

describe('Tabs overflow scrolling', () => {
  it('retains the native list ref and advances repeatedly without changing selection', async () => {
    const { controls, list, ref, scrollTo, onValueChange } = setup();
    expect(ref.current).toBe(list);
    await waitFor(() =>
      expect(controls.getByRole('button', { name: 'Scroll right' })).toBeVisible(),
    );
    expect(controls.queryByRole('button', { name: 'Scroll left' })).toBeNull();
    const right = controls.getByRole('button', { name: 'Scroll right' });
    expect(right).toHaveAttribute('aria-controls', list.id);
    fireEvent.click(right);
    fireEvent.click(right);
    expect(scrollTo).toHaveBeenNthCalledWith(1, { left: 36, behavior: 'smooth' });
    expect(scrollTo).toHaveBeenNthCalledWith(2, { left: 100, behavior: 'smooth' });
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('tab', { name: 'one' })).toHaveAttribute('aria-selected', 'true');
  });

  it('reuses measured tab bounds while scrolling and refreshes them on resize', async () => {
    const { controls, list, measurements, resize } = setup();
    await controls.findByRole('button', { name: 'Scroll right' });
    for (const measure of measurements) measure.mockClear();
    list.scrollLeft = 50;
    fireEvent.scroll(list);
    await controls.findByRole('button', { name: 'Scroll left' });
    for (const measure of measurements) expect(measure).not.toHaveBeenCalled();
    resize(400);
    await waitFor(() =>
      expect(controls.queryByRole('button', { name: 'Scroll right' })).toBeNull(),
    );
    for (const measure of measurements) expect(measure).toHaveBeenCalled();
  });

  it('moves focus to the opposite button at either scroll boundary', async () => {
    const { controls, list } = setup();
    const right = await controls.findByRole('button', { name: 'Scroll right' });
    right.focus();
    list.scrollLeft = 100;
    fireEvent.scroll(list);
    await waitFor(() =>
      expect(controls.queryByRole('button', { name: 'Scroll right' })).toBeNull(),
    );
    expect(controls.getByRole('button', { name: 'Scroll left' })).toHaveFocus();
    expect(list.scrollLeft).toBe(100);
    list.scrollLeft = 0;
    fireEvent.scroll(list);
    await waitFor(() =>
      expect(controls.getByRole('button', { name: 'Scroll right' })).toHaveFocus(),
    );
    expect(list.scrollLeft).toBe(0);
    expect(screen.getByRole('tab', { name: 'one' })).toHaveAttribute('aria-selected', 'true');
  });

  it('treats an end position rounded down by the browser as the boundary', async () => {
    const { controls, list, scrollTo } = setup();
    const right = await controls.findByRole('button', { name: 'Scroll right' });
    right.focus();
    list.scrollLeft = 99.25;
    fireEvent.scroll(list);
    await waitFor(() =>
      expect(controls.queryByRole('button', { name: 'Scroll right' })).toBeNull(),
    );
    expect(controls.getByRole('button', { name: 'Scroll left' })).toHaveFocus();

    // The second tab ends 0.75px inside the fade, so the next target is the third tab.
    list.scrollLeft = 35.25;
    fireEvent.scroll(list);
    fireEvent.click(await controls.findByRole('button', { name: 'Scroll right' }));
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 100, behavior: 'smooth' });
  });

  it('tracks the first partially visible selected tab and an empty viewport', async () => {
    const { controls, list } = setup();
    await controls.findByRole('button', { name: 'Scroll right' });
    await waitFor(() => expect(list).toHaveClass('chayns-tabs__list--first-visible-selected'));
    // The 32px overlay covers the first tab entirely at scrollLeft 68.
    list.scrollLeft = 67;
    fireEvent.scroll(list);
    await controls.findByRole('button', { name: 'Scroll left' });
    await waitFor(() => expect(list).toHaveClass('chayns-tabs__list--first-visible-selected'));
    list.scrollLeft = 68;
    fireEvent.scroll(list);
    await waitFor(() => expect(list).not.toHaveClass('chayns-tabs__list--first-visible-selected'));
    fireEvent.click(screen.getByRole('tab', { name: 'two' }));
    await waitFor(() => expect(list).toHaveClass('chayns-tabs__list--first-visible-selected'));
    Object.defineProperty(list, 'clientWidth', { configurable: true, value: 0 });
    fireEvent(window, new Event('resize'));
    await waitFor(() => expect(list).not.toHaveClass('chayns-tabs__list--first-visible-selected'));
  });

  it('removes controls when content fits or the available width cannot fit both', async () => {
    const { controls, resize } = setup();
    await controls.findByRole('button', { name: 'Scroll right' });
    resize(400);
    await waitFor(() =>
      expect(controls.queryByRole('button', { name: 'Scroll right' })).toBeNull(),
    );
    resize(60);
    await waitFor(() =>
      expect(controls.queryByRole('button', { name: 'Scroll right' })).toBeNull(),
    );
  });

  it('uses the other scroll control or tablist when there is no enabled tab', async () => {
    const { controls, list, resize } = setup(true);
    const right = await controls.findByRole('button', { name: 'Scroll right' });
    right.focus();
    list.scrollLeft = 100;
    fireEvent.scroll(list);
    await waitFor(() =>
      expect(controls.getByRole('button', { name: 'Scroll left' })).toHaveFocus(),
    );
    resize(60);
    await waitFor(() => expect(list).toHaveFocus());
  });

  it('focuses the selected tab when the scroll controls disappear after resizing', async () => {
    const { controls, resize } = setup();
    const right = await controls.findByRole('button', { name: 'Scroll right' });
    right.focus();
    resize(400);
    await waitFor(() => expect(screen.getByRole('tab', { name: 'one' })).toHaveFocus());
  });

  it('uses immediate scrolling with reduced motion', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    try {
      const { controls, scrollTo } = setup();
      const right = await controls.findByRole('button', { name: 'Scroll right' });
      fireEvent.click(right);
      expect(scrollTo).toHaveBeenCalledWith({ left: 36, behavior: 'instant' });
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('moves one viewport at a time through an oversized tab', async () => {
    const { controls, list, scrollTo } = setup();
    Object.defineProperty(list, 'scrollWidth', { configurable: true, value: 800 });
    screen.getAllByRole('tab').forEach((tab, index) => {
      vi.spyOn(tab, 'getBoundingClientRect').mockImplementation(
        () =>
          new DOMRect(
            (index === 0 ? 0 : 600 + (index - 1) * 100) - list.scrollLeft,
            0,
            index === 0 ? 600 : 100,
            42,
          ),
      );
    });
    fireEvent(window, new Event('resize'));
    const right = await controls.findByRole('button', { name: 'Scroll right' });
    fireEvent.click(right);
    fireEvent.click(right);
    expect(scrollTo).toHaveBeenNthCalledWith(1, { left: 128, behavior: 'smooth' });
    expect(scrollTo).toHaveBeenNthCalledWith(2, { left: 256, behavior: 'smooth' });
  });

  it('rejects missing or blank action labels', () => {
    expect(() =>
      render(
        <Tabs>
          <Tabs.List scrollLeftLabel=" " scrollRightLabel="Scroll right" />
        </Tabs>,
      ),
    ).toThrow('Tabs.List requires non-empty scrollLeftLabel and scrollRightLabel.');
  });
});
