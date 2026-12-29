import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import Popup from '../src/components/popup/Popup.js';
import PopupList from '../src/components/popup/PopupList.js';

describe('PopupList', () => {
  it('opens on long press and suppresses the follow-up click', () => {
    vi.useFakeTimers();
    const click = vi.fn();
    try {
      render(
        <PopupList
          contextual
          longPress
          menuLabel="Actions"
          items={[{ icon: 'fa-clock', onClick: vi.fn(), text: 'Later' }]}
          trigger={<button onClick={click}>Tab</button>}
        />,
      );
      const target = screen.getByRole('button', { name: 'Tab' });
      const pointer = new MouseEvent('pointerdown', { bubbles: true, clientX: 10, clientY: 10 });
      Object.defineProperties(pointer, {
        pointerType: { value: 'touch' },
        pointerId: { value: 1 },
        isPrimary: { value: true },
      });
      fireEvent(target, pointer);
      act(() => {
        vi.advanceTimersByTime(500);
      });
      expect(screen.getByRole('menu', { name: 'Actions' })).toBeInTheDocument();
      fireEvent.click(target);
      expect(click).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it('opens contextually without changing normal clicks or the trigger relationship', async () => {
    const user = userEvent.setup();
    const click = vi.fn();
    const ref = vi.fn();
    render(
      <PopupList
        contextual
        menuLabel="Actions"
        items={[{ icon: 'fa-clock', onClick: vi.fn(), text: 'Later' }]}
        trigger={
          <button ref={ref} aria-controls="panel" onClick={click}>
            Tab
          </button>
        }
      />,
    );
    const trigger = screen.getByRole('button', { name: 'Tab' });
    await user.click(trigger);
    expect(click).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    fireEvent.contextMenu(trigger);
    expect(screen.getByRole('menu', { name: 'Actions' })).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-controls', 'panel');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menuitem')).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(trigger).toHaveFocus();
    expect(ref).toHaveBeenCalledWith(trigger);
  });

  it('lets trigger handlers cancel contextual opening', () => {
    render(
      <PopupList
        contextual
        menuLabel="Actions"
        items={[{ icon: 'fa-clock', onClick: vi.fn(), text: 'Later' }]}
        trigger={<button onContextMenu={(event) => event.preventDefault()}>Tab</button>}
      />,
    );
    fireEvent.contextMenu(screen.getByRole('button'));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
  it('opens, focuses the first item and closes after an action', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <PopupList
        items={[{ icon: 'fa-clock', onClick, text: 'Later' }]}
        trigger={<button type="button">More</button>}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'More' }));

    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Later' })).toHaveFocus();

    await user.click(screen.getByRole('menuitem', { name: 'Later' }));

    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('supports Escape and cyclic arrow navigation', async () => {
    const user = userEvent.setup();

    render(
      <PopupList
        items={[
          { icon: 'fa-clock', onClick: vi.fn(), text: 'Later' },
          { icon: 'fa-calendar', onClick: vi.fn(), text: 'Schedule' },
        ]}
        trigger={<button type="button">More</button>}
      />,
    );

    const trigger = screen.getByRole('button', { name: 'More' });
    await user.click(trigger);
    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('menuitem', { name: 'Schedule' })).toHaveFocus();

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});

describe('Popup composition', () => {
  it.each([
    ['bottom-left', 160, 224],
    ['bottom-center', 230, 224],
    ['bottom-right', 300, 224],
    ['top-left', 160, 116],
    ['top-center', 230, 116],
    ['top-right', 300, 116],
  ] as const)(
    'positions %s without adding dialog or menu semantics',
    async (alignment, left, top) => {
      const user = userEvent.setup();
      render(
        <Popup alignment={alignment}>
          <Popup.Trigger>Open</Popup.Trigger>
          <Popup.Content
            ref={(node) => {
              if (node)
                vi.spyOn(node, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 200, 80));
            }}
          >
            Details
          </Popup.Content>
        </Popup>,
      );
      const trigger = screen.getByRole('button');
      vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue(new DOMRect(300, 200, 60, 20));
      await user.click(trigger);
      const surface = screen.getByText('Details');
      expect(surface).toHaveStyle({ left: left + 'px', top: top + 'px' });
      expect(surface).not.toHaveAttribute('role');
      expect(trigger).toHaveFocus();
    },
  );

  it('preserves the child action and its cancellation', async () => {
    const user = userEvent.setup();
    const childAction = vi.fn((event: React.MouseEvent<HTMLButtonElement>) =>
      event.preventDefault(),
    );
    const outerAction = vi.fn();
    render(
      <Popup>
        <Popup.Trigger asChild onClick={outerAction}>
          <button onClick={childAction} type="button">
            Open
          </button>
        </Popup.Trigger>
        <Popup.Content>Content</Popup.Content>
      </Popup>,
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(childAction).toHaveBeenCalledOnce();
    expect(outerAction).not.toHaveBeenCalled();
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });

  it('preserves child and public callback refs without reattaching on open changes', async () => {
    const user = userEvent.setup();
    const childRef = vi.fn();
    const publicRef = vi.fn();
    const { unmount } = render(
      <Popup>
        <Popup.Trigger asChild ref={publicRef}>
          <button ref={childRef} type="button">
            Open
          </button>
        </Popup.Trigger>
        <Popup.Content>Content</Popup.Content>
      </Popup>,
    );
    const trigger = screen.getByRole('button', { name: 'Open' });
    expect(childRef).toHaveBeenCalledWith(trigger);
    await user.click(trigger);
    expect(childRef).toHaveBeenCalledTimes(1);
    expect(publicRef).toHaveBeenCalledTimes(1);
    unmount();
    expect(childRef).toHaveBeenLastCalledWith(null);
    expect(publicRef).toHaveBeenLastCalledWith(null);
  });
});

it('renders disclosures and multiple separators but closes generic content on Tab', async () => {
  const user = userEvent.setup();
  render(
    <Popup>
      <Popup.Trigger>Account</Popup.Trigger>
      <Popup.Content>
        <details>
          <summary>Workspace</summary>Marketing
        </details>
        <hr />
        <details>
          <summary>Server</summary>Studio Nord
        </details>
        <hr />
        <button type="button">Sign out</button>
      </Popup.Content>
    </Popup>,
  );
  const trigger = screen.getByRole('button', { name: 'Account' });
  await user.click(trigger);
  expect(trigger).toHaveFocus();
  expect(screen.getAllByRole('separator')).toHaveLength(2);
  await user.click(screen.getByText('Workspace'));
  expect(screen.getByText('Marketing')).toHaveAttribute('open');
  await user.tab();
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByText('Server')).toBeNull();
});

describe('interactive Popup', () => {
  it('supports disclosures, named non-modal semantics and free forward and reverse tabbing', async () => {
    const user = userEvent.setup();
    render(
      <Popup interactiveContent>
        <Popup.Trigger>Account</Popup.Trigger>
        <Popup.Content aria-label="Account options">
          <button disabled>Disabled</button>
          <button hidden>Hidden</button>
          <details>
            <summary>Workspace</summary>
            <button>Switch</button>
          </details>
          <hr />
          <button>Settings</button>
          <hr />
          <button>Logout</button>
        </Popup.Content>
      </Popup>,
    );
    const trigger = screen.getByRole('button', { name: 'Account' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    await user.click(trigger);
    expect(screen.getByRole('dialog', { name: 'Account options' })).toHaveAttribute(
      'aria-modal',
      'false',
    );
    expect(screen.getByText('Workspace')).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.tab();
    expect(screen.getByText('Switch')).toHaveFocus();
    await user.tab({ shift: true });
    expect(screen.getByText('Workspace')).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(trigger).toHaveFocus();
    expect(screen.queryByRole('dialog')).toBeNull();
  });
  it('falls back to the surface and restores focus on a controlled close', () => {
    const view = (open: boolean) => (
      <Popup interactiveContent open={open}>
        <Popup.Trigger>Account</Popup.Trigger>
        <Popup.Content aria-labelledby="usage">
          <strong id="usage">Usage</strong>
        </Popup.Content>
      </Popup>
    );
    const { rerender } = render(view(true));
    expect(screen.getByRole('dialog', { name: 'Usage' })).toHaveFocus();
    rerender(view(false));
    expect(screen.getByRole('button')).toHaveFocus();
  });
  it('rejects unnamed dialogs', () => {
    expect(() =>
      render(
        <Popup interactiveContent defaultOpen>
          <Popup.Content>Data</Popup.Content>
        </Popup>,
      ),
    ).toThrow(/aria-label/);
  });
  it('closes on leaving via Tab without stealing focus', async () => {
    const user = userEvent.setup();
    render(
      <>
        <button>After portal</button>
        <Popup interactiveContent defaultOpen>
          <Popup.Trigger>Account</Popup.Trigger>
          <Popup.Content aria-label="Actions">
            <button>Action</button>
          </Popup.Content>
        </Popup>
      </>,
    );
    await user.tab();
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByText('Account')).not.toHaveFocus();
  });
});

describe('Popup.Submenu', () => {
  function account() {
    render(
      <Popup interactiveContent defaultOpen>
        <Popup.Trigger>Account</Popup.Trigger>
        <Popup.Content aria-label="Account">
          <button type="button">Settings</button>
          <Popup.Submenu label="Server">
            <button type="button">Alpha</button>
          </Popup.Submenu>
          <Popup.Submenu label="Workspace">
            <button type="button">Beta</button>
          </Popup.Submenu>
          <Popup.Submenu label="Cancelled" onClick={(event) => event.preventDefault()}>
            Never
          </Popup.Submenu>
        </Popup.Content>
      </Popup>,
    );
    return screen.getByRole('button', { name: 'Server' });
  }
  it('keeps focus order and closes sections before the dialog', async () => {
    const user = userEvent.setup();
    const server = account();
    await user.tab();
    expect(server).toHaveFocus();
    await user.keyboard(' ');
    await user.tab();
    expect(screen.getByRole('button', { name: 'Alpha' })).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(server).toHaveFocus();
    expect(server).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById(server.getAttribute('aria-controls')!)).toHaveAttribute('inert');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
  it('supports exclusive inline selection and consumer cancellation', async () => {
    const user = userEvent.setup();
    const server = account();
    await user.click(server);
    await user.click(screen.getByRole('button', { name: 'Alpha' }));
    expect(server).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByRole('button', { name: 'Workspace' }));
    expect(server).toHaveAttribute('aria-expanded', 'false');
    await user.click(screen.getByRole('button', { name: 'Cancelled' }));
    expect(screen.getByRole('button', { name: 'Cancelled' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });
});

it('opens a flyout on fine hover, reflows on resize and leaves focus in place', async () => {
  const user = userEvent.setup();
  vi.stubGlobal('matchMedia', () => ({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  try {
    render(
      <Popup interactiveContent defaultOpen>
        <Popup.Trigger>Account</Popup.Trigger>
        <Popup.Content aria-label="Account" style={{ minInlineSize: '196px', paddingLeft: '8px' }}>
          <button type="button">Settings</button>
          <Popup.Submenu label="Server">
            <button type="button">Alpha</button>
          </Popup.Submenu>
        </Popup.Content>
      </Popup>,
    );
    const dialog = screen.getByRole('dialog');
    const bounds = vi
      .spyOn(dialog, 'getBoundingClientRect')
      .mockReturnValue(new DOMRect(700, 20, 300, 300));
    const server = screen.getByRole('button', { name: 'Server' });
    vi.spyOn(server, 'getBoundingClientRect').mockReturnValue(new DOMRect(708, 40, 284, 42));
    await user.hover(server);
    const group = screen.getByRole('group', { name: 'Server' });
    expect(group).toHaveAttribute('data-floating');
    expect(group.style.left).toBe('496px');
    expect(screen.getByRole('button', { name: 'Settings' })).toHaveFocus();
    await user.unhover(server);
    expect(group).toHaveAttribute('aria-hidden', 'true');
    expect(group).toHaveAttribute('inert');
    expect(group).toHaveAttribute('data-floating');
    await user.hover(server);
    expect(group).toHaveAttribute('aria-hidden', 'false');
    bounds.mockReturnValue(new DOMRect(0, 20, window.innerWidth, 300));
    fireEvent(window, new Event('resize'));
    expect(group).not.toHaveAttribute('data-floating');
    await user.unhover(server);
    expect(server).toHaveAttribute('aria-expanded', 'false');
  } finally {
    vi.unstubAllGlobals();
  }
});
