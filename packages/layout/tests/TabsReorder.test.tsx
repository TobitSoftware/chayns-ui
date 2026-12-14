import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Tabs } from '../src/components/tabs/Tabs.js';

const labels = {
  menu: 'Move tab',
  moveLeft: 'Move left',
  moveRight: 'Move right',
  instructions: 'Use Alt Shift and arrows or open the context menu.',
  announcement: (value: string, index: number, total: number) => `${value} ${index + 1}/${total}`,
};

function Example({
  onError = vi.fn(),
}: {
  onError?: (error: unknown, value: string, index: number) => void;
}) {
  const [values, setValues] = useState(['one', 'two', 'three']);
  return (
    <Tabs
      defaultValue="one"
      reorderLabels={labels}
      onReorderError={onError}
      onReorder={(value, index) => {
        setValues((current) => {
          const next = current.filter((entry) => entry !== value);
          next.splice(index, 0, value);
          return next;
        });
        return Promise.resolve(true);
      }}
    >
      <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right" aria-label="Views">
        {values.map((value) => (
          <Tabs.Tab key={value} value={value}>
            {value}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {values.map((value) => (
        <Tabs.Panel key={value} value={value}>
          {value} content
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}

describe('Tabs reordering', () => {
  it('moves with keyboard without changing selection and announces the accepted order', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const first = screen.getByRole('tab', { name: 'one' });
    first.focus();
    await user.keyboard('{Alt>}{Shift>}{ArrowRight}{/Shift}{/Alt}');
    await waitFor(() =>
      expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual([
        'two',
        'one',
        'three',
      ]),
    );
    await waitFor(() => expect(screen.getByText('one 2/3')).toBeInTheDocument());
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute('aria-selected', 'true');
  });

  it('moves by menu and retains the panel relationship', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const first = screen.getByRole('tab', { name: 'one' });
    const panel = first.getAttribute('aria-controls');
    fireEvent.contextMenu(first);
    expect(first).toHaveAttribute('aria-controls', panel);
    await user.click(screen.getByRole('menuitem', { name: 'Move right' }));
    await waitFor(() => expect(screen.getByText('one 2/3')).toBeInTheDocument());
    expect(first).toHaveFocus();
  });

  it.each([1, 1.5])('aligns the insertion marker at zoom %s', async (zoom) => {
    const reorder = vi.fn(() => Promise.resolve(false));
    render(
      <Tabs defaultValue="one" reorderLabels={labels} onReorderError={vi.fn()} onReorder={reorder}>
        <Tabs.List
          scrollLeftLabel="Scroll left"
          scrollRightLabel="Scroll right"
          aria-label="Views"
          style={{ borderLeft: '1px solid' }}
        >
          {['one', 'two', 'three'].map((value) => (
            <Tabs.Tab key={value} value={value}>
              {value}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs>,
    );
    const list = screen.getByRole('tablist');
    const tabs = screen.getAllByRole('tab');
    const tabWidth = 100.25;
    Object.defineProperty(list, 'currentCSSZoom', { value: zoom });
    vi.spyOn(list, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 0, 3 * tabWidth * zoom, 42),
    );
    tabs.forEach((tab, index) =>
      vi
        .spyOn(tab, 'getBoundingClientRect')
        .mockReturnValue(new DOMRect(index * tabWidth * zoom, 0, tabWidth * zoom, 42)),
    );
    const dataTransfer = { effectAllowed: '', dropEffect: '', setData: vi.fn() };
    const dragEvent = (type: string, x: number) => {
      const event = new MouseEvent(type, {
        bubbles: true,
        cancelable: true,
        clientX: x * zoom,
        clientY: 20,
      });
      Object.defineProperty(event, 'dataTransfer', { value: dataTransfer });
      return event;
    };
    fireEvent(tabs[0]!, dragEvent('dragstart', 50));
    fireEvent(list, dragEvent('dragover', 280));
    const marker = list.querySelector('.chayns-tabs__reorder-marker');
    expect(marker).not.toHaveAttribute('hidden');
    expect(marker).toHaveStyle({ transform: 'translateX(299.75px)' });
    fireEvent(list, dragEvent('drop', 280));
    await waitFor(() => expect(reorder).toHaveBeenCalledWith('one', 2));
    expect(marker).toHaveAttribute('hidden');
  });

  it('reports callback errors without announcing a position', async () => {
    const error = new Error('failed');
    const onError = vi.fn();
    render(
      <Tabs
        defaultValue="one"
        reorderLabels={labels}
        onReorderError={onError}
        onReorder={() => Promise.reject(error)}
      >
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
          <Tabs.Tab value="one">one</Tabs.Tab>
          <Tabs.Tab value="two">two</Tabs.Tab>
        </Tabs.List>
      </Tabs>,
    );
    const first = screen.getByRole('tab', { name: 'one' });
    await act(() => {
      fireEvent.keyDown(first, { key: 'ArrowRight', altKey: true, shiftKey: true });
      return Promise.resolve();
    });
    expect(onError).toHaveBeenCalledWith(error, 'one', 1);
    expect(screen.queryByText('one 2/2')).toBeNull();
  });

  it('only announces the latest accepted request after the matching DOM update', async () => {
    let resolveFirst: (accepted: boolean) => void = () => undefined;
    let resolveSecond: (accepted: boolean) => void = () => undefined;
    const first = new Promise<boolean>((resolve) => {
      resolveFirst = resolve;
    });
    const second = new Promise<boolean>((resolve) => {
      resolveSecond = resolve;
    });
    const onReorder = vi.fn().mockReturnValueOnce(first).mockReturnValueOnce(second);
    const view = (values: string[]) => (
      <Tabs
        defaultValue="one"
        reorderLabels={labels}
        onReorderError={vi.fn()}
        onReorder={onReorder}
      >
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
          {values.map((value) => (
            <Tabs.Tab key={value} value={value}>
              {value}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs>
    );
    const { rerender } = render(view(['one', 'two', 'three']));
    const tab = screen.getByRole('tab', { name: 'one' });
    fireEvent.keyDown(tab, { key: 'ArrowRight', altKey: true, shiftKey: true });
    fireEvent.keyDown(tab, { key: 'ArrowRight', altKey: true, shiftKey: true });
    await act(() => {
      resolveFirst(true);
      return Promise.resolve();
    });
    expect(screen.queryByText('one 2/3')).toBeNull();
    await act(() => {
      resolveSecond(true);
      return Promise.resolve();
    });
    expect(screen.queryByText('one 2/3')).toBeNull();
    rerender(view(['two', 'one', 'three']));
    expect(screen.getByText('one 2/3')).toBeInTheDocument();
  });
});
