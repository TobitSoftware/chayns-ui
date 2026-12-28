import { StrictMode, useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Tabs } from '../src/components/tabs/Tabs.js';

function Example({ onValueChange = vi.fn() }: { onValueChange?: (value: string) => void }) {
  return (
    <Tabs defaultValue="one" onValueChange={onValueChange}>
      <Tabs.List
        scrollLeftLabel="Scroll left"
        scrollRightLabel="Scroll right"
        aria-label="Bereiche"
      >
        <Tabs.Tab value="one">Eins</Tabs.Tab>
        <Tabs.Tab value="two">Zwei</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="one">Erster Inhalt</Tabs.Panel>
      <Tabs.Panel value="two">Zweiter Inhalt</Tabs.Panel>
    </Tabs>
  );
}
describe('Tabs', () => {
  it('does not sort the full tab list once per tab', () => {
    const comparisons = vi.spyOn(Node.prototype, 'compareDocumentPosition');
    const count = 60;
    try {
      render(
        <Tabs defaultValue="0">
          <Tabs.List scrollLeftLabel="Left" scrollRightLabel="Right">
            {Array.from({ length: count }, (_, i) => (
              <Tabs.Tab key={i} value={String(i)}>
                Tab {i}
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs>,
      );
      expect(comparisons.mock.calls.length).toBeLessThan(count * 15);
    } finally {
      comparisons.mockRestore();
    }
  });

  it('owns a decorative leading icon without changing the label or removal action', async () => {
    const onRemove = vi.fn();
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="inbox">
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
          <Tabs.Tab value="inbox" icon="fa-inbox" onRemove={onRemove}>
            <span>Inbox</span>
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>,
    );
    const tab = screen.getByRole('tab', { name: 'Inbox' });
    expect(tab).not.toHaveAttribute('icon');
    expect(tab.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(tab.firstElementChild?.querySelector('.far.fa-inbox')).not.toBeNull();
    expect(tab.firstElementChild?.querySelector('.fas.fa-inbox')).not.toBeNull();
    expect(tab.lastElementChild).toHaveAttribute('data-tabs-remove');
    await user.click(tab.lastElementChild!);
    expect(onRemove).toHaveBeenCalledWith('inbox');
  });

  it.each(['fab fa-github', 'ts-tobit'] as const)(
    'preserves the single available icon style for %s',
    (icon) => {
      render(
        <Tabs defaultValue="one">
          <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
            <Tabs.Tab value="one" icon={icon}>
              One
            </Tabs.Tab>
            <Tabs.Tab value="two">
              <span>Two</span>
            </Tabs.Tab>
          </Tabs.List>
        </Tabs>,
      );
      const tab = screen.getByRole('tab', { name: 'One' });
      const glyphs = [...tab.querySelectorAll('i')];
      expect(glyphs.map((glyph) => glyph.className)).toEqual([icon, icon]);
      expect(
        screen.getByRole('tab', { name: 'Two' }).querySelector('.chayns-tabs__icon'),
      ).toBeNull();
    },
  );
  it('pairs tab and panel by their stable value', () => {
    render(<Example />);
    const tab = screen.getByRole('tab', { name: 'Eins' });
    const panel = screen.getByRole('tabpanel');
    expect(tab).toHaveAttribute('aria-controls', panel.id);
    expect(panel).toHaveAttribute('aria-labelledby', tab.id);
    expect(panel).toHaveTextContent('Erster Inhalt');
  });
  it('automatically activates and focuses tabs with cyclic arrows', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);
    screen.getByRole('tab', { name: 'Eins' }).focus();
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: 'Zwei' })).toHaveFocus();
    expect(onValueChange).toHaveBeenCalledWith('two');
  });
  it('preserves inactive panel state', async () => {
    const user = userEvent.setup();
    function StatefulInput() {
      const [value, setValue] = useState('');
      return (
        <label>
          Value
          <input value={value} onChange={(event) => setValue(event.target.value)} />
        </label>
      );
    }
    function StatefulExample() {
      return (
        <Tabs defaultValue="one">
          <Tabs.List
            scrollLeftLabel="Scroll left"
            scrollRightLabel="Scroll right"
            aria-label="Views"
          >
            <Tabs.Tab value="one">One</Tabs.Tab>
            <Tabs.Tab value="two">Two</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="one">
            <StatefulInput />
          </Tabs.Panel>
          <Tabs.Panel value="two">Second panel</Tabs.Panel>
        </Tabs>
      );
    }
    render(<StatefulExample />);
    const input = screen.getByRole('textbox', { name: 'Value' });
    await user.type(input, 'Retained');
    await user.click(screen.getByRole('tab', { name: 'Two' }));
    await user.click(screen.getByRole('tab', { name: 'One' }));
    expect(screen.getByRole('textbox', { name: 'Value' })).toHaveValue('Retained');
  });
  it('renders the legacy removal affordance and preserves consumer key cancellation', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    const onKeyDown = vi.fn((event: ReactKeyboardEvent<HTMLButtonElement>) =>
      event.preventDefault(),
    );
    render(
      <Tabs defaultValue="one">
        <Tabs.List
          scrollLeftLabel="Scroll left"
          scrollRightLabel="Scroll right"
          aria-label="Bereiche"
        >
          <Tabs.Tab onKeyDown={onKeyDown} onRemove={onRemove} value="one">
            Eins
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">Erster Inhalt</Tabs.Panel>
      </Tabs>,
    );

    const tab = screen.getByRole('tab', { name: 'Eins' });
    await user.click(tab.querySelector('[data-tabs-remove]')!);
    expect(onRemove).toHaveBeenCalledTimes(1);

    tab.focus();
    await user.keyboard('{Delete}');
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
  it('closes removable tabs with the middle mouse button and allows consumer cancellation', () => {
    const onRemove = vi.fn();
    const onAuxClick = vi.fn((event: React.MouseEvent<HTMLButtonElement>) =>
      event.preventDefault(),
    );
    render(
      <Tabs defaultValue="removable">
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right" aria-label="Views">
          <Tabs.Tab onRemove={onRemove} value="removable">
            Removable
          </Tabs.Tab>
          <Tabs.Tab value="fixed">Fixed</Tabs.Tab>
          <Tabs.Tab onAuxClick={onAuxClick} onRemove={onRemove} value="cancelled">
            Cancelled
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>,
    );

    for (const name of ['Removable', 'Fixed', 'Cancelled']) {
      fireEvent(
        screen.getByRole('tab', { name }),
        new MouseEvent('auxclick', { bubbles: true, button: 1, cancelable: true }),
      );
    }

    expect(onRemove).toHaveBeenCalledExactlyOnceWith('removable');
    expect(onAuxClick).toHaveBeenCalledTimes(1);
  });
  it('skips disabled tabs in DOM order after reordering children', async () => {
    const user = userEvent.setup();
    const contents = (reverse: boolean) => (
      <Tabs defaultValue="one">
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right" aria-label="Order">
          {(reverse ? ['one', 'three', 'two'] : ['one', 'two', 'three']).map((value) => (
            <Tabs.Tab key={value} value={value}>
              {value}
            </Tabs.Tab>
          ))}
          <Tabs.Tab disabled value="disabled">
            Disabled
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>
    );
    const { rerender } = render(contents(false));
    rerender(contents(true));
    screen.getByRole('tab', { name: 'one' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'three' })).toHaveFocus();
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'two' })).toHaveFocus();
  });

  it('retains the appearance default and shared panel relationships', () => {
    const { container, rerender } = render(
      <Tabs defaultValue="one">
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
          <Tabs.Tab value="one">One</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">Content</Tabs.Panel>
      </Tabs>,
    );
    expect(container.firstChild).toHaveClass('chayns-tabs--attached');
    rerender(
      <Tabs appearance="underline" defaultValue="one">
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
          <Tabs.Tab value="one">One</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">Content</Tabs.Panel>
      </Tabs>,
    );
    expect(container.firstChild).toHaveClass('chayns-tabs--underline');
    expect(screen.getByRole('tab')).toHaveAttribute(
      'aria-controls',
      screen.getByRole('tabpanel').id,
    );
  });

  it('passes the removed value and allows click cancellation', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(
      <Tabs defaultValue="one">
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
          <Tabs.Tab value="one" onRemove={onRemove}>
            One
          </Tabs.Tab>
          <Tabs.Tab value="two" onRemove={onRemove} onClick={(event) => event.preventDefault()}>
            Two
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>,
    );
    await user.click(screen.getByRole('tab', { name: 'One' }).querySelector('[data-tabs-remove]')!);
    expect(onRemove).toHaveBeenLastCalledWith('one');
    await user.click(screen.getByRole('tab', { name: 'Two' }).querySelector('[data-tabs-remove]')!);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('retains callback refs across selection updates and runs cleanup on removal', async () => {
    const user = userEvent.setup();
    const cleanup = vi.fn();
    const ref = vi.fn(() => cleanup);
    const { unmount } = render(
      <Tabs defaultValue="one">
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
          <Tabs.Tab value="one" ref={ref}>
            One
          </Tabs.Tab>
          <Tabs.Tab value="two">Two</Tabs.Tab>
        </Tabs.List>
      </Tabs>,
    );
    await user.click(screen.getByRole('tab', { name: 'Two' }));
    expect(ref).toHaveBeenCalledTimes(1);
    unmount();
    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(ref).toHaveBeenCalledTimes(1);
  });

  it('rejects public parts outside Tabs', () => {
    expect(() => render(<Tabs.Tab value="one">Eins</Tabs.Tab>)).toThrow(
      'Tabs.Tab must be rendered within Tabs.',
    );
  });
});

it('automatically adopts the first enabled tab and recovers from removal', () => {
  const onValueChange = vi.fn();
  const { rerender } = render(
    <Tabs onValueChange={onValueChange}>
      <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
        <Tabs.Tab disabled value="disabled">
          Disabled
        </Tabs.Tab>
        <Tabs.Tab value="one">One</Tabs.Tab>
        <Tabs.Tab value="two">Two</Tabs.Tab>
      </Tabs.List>
    </Tabs>,
  );
  expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith('one');
  rerender(
    <Tabs onValueChange={onValueChange}>
      <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
        <Tabs.Tab value="two">Two</Tabs.Tab>
      </Tabs.List>
    </Tabs>,
  );
  expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
  expect(onValueChange).toHaveBeenLastCalledWith('two');
});

it('proposes a controlled tab once in StrictMode and waits for parent confirmation', () => {
  const onValueChange = vi.fn();
  const { rerender } = render(
    <StrictMode>
      <Tabs value="missing" onValueChange={onValueChange}>
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
          <Tabs.Tab value="one">One</Tabs.Tab>
        </Tabs.List>
      </Tabs>
    </StrictMode>,
  );
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith('one');
  expect(screen.getByRole('tab')).toHaveAttribute('aria-selected', 'false');
  expect(screen.getByRole('tab')).toHaveAttribute('tabindex', '0');
  rerender(
    <StrictMode>
      <Tabs value="one" onValueChange={onValueChange}>
        <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
          <Tabs.Tab value="one">One</Tabs.Tab>
        </Tabs.List>
      </Tabs>
    </StrictMode>,
  );
  expect(screen.getByRole('tab')).toHaveAttribute('aria-selected', 'true');
  expect(onValueChange).toHaveBeenCalledTimes(1);
});

it('clears semantic selection when every tab becomes disabled', () => {
  const { rerender } = render(
    <Tabs defaultValue="one">
      <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
        <Tabs.Tab value="one">One</Tabs.Tab>
      </Tabs.List>
    </Tabs>,
  );
  rerender(
    <Tabs defaultValue="one">
      <Tabs.List scrollLeftLabel="Scroll left" scrollRightLabel="Scroll right">
        <Tabs.Tab value="one" disabled>
          One
        </Tabs.Tab>
      </Tabs.List>
    </Tabs>,
  );
  expect(screen.getByRole('tab')).toHaveAttribute('aria-selected', 'false');
  expect(screen.getByRole('tab')).toHaveAttribute('tabindex', '-1');
});
