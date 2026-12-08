import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import List from '../src/components/list/List.js';
import MessageBubble from '../src/components/message-bubble/MessageBubble.js';
import type { MessageBubbleHoverAction } from '../src/components/message-bubble/MessageBubble.types.js';

describe.each(['message', 'list'] as const)('%s hover-action popups', (owner) => {
  function example(action: MessageBubbleHoverAction, primaryClick = vi.fn()) {
    return (
      <>
        {owner === 'message' ? (
          <MessageBubble
            id="message"
            type="other"
            locale="de-DE"
            content="Nachricht"
            aria-label="Nachricht"
            hoverActions={[action]}
          />
        ) : (
          <List>
            <List.Item appearance="three-line" hoverActions={[action]}>
              <List.Item.Action onClick={primaryClick}>Nachricht</List.Item.Action>
            </List.Item>
          </List>
        )}
        <button type="button">Außerhalb</button>
      </>
    );
  }

  it('portals named content, focuses controls and closes explicitly without activating the row', async () => {
    const primaryClick = vi.fn();
    const onClick = vi.fn();
    const popup = vi.fn(({ close }: { close: () => void }) => (
      <>
        <input aria-label="Notiz" />
        <button onClick={close}>Übernehmen</button>
      </>
    ));
    render(
      example(
        { id: 'note', icon: 'fa-pen', title: 'Notiz bearbeiten', onClick, popup },
        primaryClick,
      ),
    );
    const trigger = screen.getByRole('button', { name: 'Notiz bearbeiten' });
    expect(popup).not.toHaveBeenCalled();
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    expect(onClick).toHaveBeenCalledOnce();
    const dialog = screen.getByRole('dialog', { name: 'Notiz bearbeiten' });
    expect(dialog.parentElement).toBe(document.body);
    expect(trigger).toHaveAttribute('aria-controls', dialog.id);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('textbox', { name: 'Notiz' })).toHaveFocus();
    await userEvent.tab();
    expect(within(dialog).getByRole('button', { name: 'Übernehmen' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(primaryClick).not.toHaveBeenCalled();
  });

  it('supports Escape, toggle, outside press and focus leaving content', async () => {
    render(
      example({
        id: 'choose',
        icon: 'fa-ellipsis',
        title: 'Auswahl',
        popup: () => <button type="button">Eintrag</button>,
      }),
    );
    const trigger = screen.getByRole('button', { name: 'Auswahl' });
    await userEvent.click(trigger);
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Eintrag' })).toHaveFocus();
    await userEvent.click(trigger);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('button', { name: 'Außerhalb' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Außerhalb' })).toHaveFocus();
    await userEvent.click(trigger);
    fireEvent.focusIn(screen.getByRole('button', { name: 'Außerhalb' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('respects cancelled opening and content Escape', async () => {
    const { rerender } = render(
      example({
        id: 'cancel',
        icon: 'fa-pen',
        title: 'Bearbeiten',
        onClick: (event) => event.preventDefault(),
        popup: () => <input aria-label="Eingabe" />,
      }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Bearbeiten' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    rerender(
      example({
        id: 'cancel',
        icon: 'fa-pen',
        title: 'Bearbeiten',
        popup: () => (
          <input
            aria-label="Eingabe"
            onKeyDown={(event) => {
              if (event.key === 'Escape') event.preventDefault();
            }}
          />
        ),
      }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Bearbeiten' }));
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('focuses static content and removes the portal when the action unmounts', async () => {
    const { unmount } = render(
      example({
        id: 'info',
        icon: 'fa-circle-info',
        title: 'Information',
        popup: () => <p>Zusätzliche Informationen</p>,
      }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Information' }));
    expect(screen.getByRole('dialog', { name: 'Information' })).toHaveFocus();
    unmount();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
