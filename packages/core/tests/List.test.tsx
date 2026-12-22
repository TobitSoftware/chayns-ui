import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import List from '../src/components/list/List.js';
import { LIST_ITEM_APPEARANCES, ListItemAppearances } from '../src/components/list/List.types.js';

describe('List', () => {
  it.each(['default', 'three-line'] as const)(
    'controls the active highlight without changing native semantics for %s rows',
    (appearance) => {
      const { rerender } = render(
        <List>
          <List.Item active appearance={appearance} aria-current="true" data-row="active">
            Eintrag
          </List.Item>
        </List>,
      );
      const item = screen.getByRole('listitem');
      expect(item).toHaveClass('chayns-list-item--active');
      expect(item).not.toHaveAttribute('active');
      expect(item).toHaveAttribute('aria-current', 'true');
      expect(item).toHaveAttribute('data-row', 'active');
      expect(item).not.toHaveAttribute('aria-selected');
      expect(item).not.toHaveAttribute('tabindex');
      for (const active of [false, undefined]) {
        rerender(
          <List>
            <List.Item {...(active === undefined ? {} : { active })} appearance={appearance}>
              Eintrag
            </List.Item>
          </List>,
        );
        expect(item).not.toHaveClass('chayns-list-item--active');
        expect(item).not.toHaveAttribute('active');
      }
    },
  );

  it('keeps hover actions outside the primary action and exposes native keyboard buttons', async () => {
    const primaryClick = vi.fn();
    const actionClick = vi.fn();
    render(
      <List>
        <List.Item
          appearance="three-line"
          hoverActions={[
            { id: 'done', icon: 'fa-check', title: 'Erledigen', onClick: actionClick },
          ]}
        >
          <List.Item.Action onClick={primaryClick}>Nachricht öffnen</List.Item.Action>
        </List.Item>
      </List>,
    );
    const primary = screen.getByRole('button', { name: 'Nachricht öffnen' });
    const action = screen.getByRole('button', { name: 'Erledigen' });
    expect(primary).not.toContainElement(action);
    expect(screen.getByRole('listitem')).not.toHaveAttribute('hoverActions');
    await userEvent.tab();
    expect(primary).toHaveFocus();
    await userEvent.tab();
    expect(action).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(actionClick).toHaveBeenCalledOnce();
    expect(primaryClick).not.toHaveBeenCalled();
  });

  it.each([
    [{ id: '', title: 'Aktion' }],
    [{ id: 'one', title: ' ' }],
    [
      { id: 'one', title: 'Aktion' },
      { id: 'one', title: 'Weitere Aktion' },
    ],
  ])('rejects invalid hover action ids and names: %j', (...actions) => {
    expect(() =>
      render(
        <List>
          <List.Item
            hoverActions={actions.map((action) => ({
              ...action,
              icon: 'fa-check',
              onClick: vi.fn(),
            }))}
          />
        </List>,
      ),
    ).toThrow('List.Item: hover actions require unique nonempty ids and nonempty titles.');
  });

  it('exports compatible appearance values and leaves default rows unchanged', () => {
    expect(LIST_ITEM_APPEARANCES).toEqual(['default', 'three-line', 'responsive']);
    expect(ListItemAppearances.ThreeLine).toBe('three-line');
    render(
      <List>
        <List.Item appearance="default">Eintrag</List.Item>
      </List>,
    );
    expect(screen.getByRole('listitem')).toHaveClass('chayns-list-item');
    expect(screen.getByRole('listitem')).not.toHaveClass('chayns-list-item--three-line');
    expect(screen.getByRole('listitem')).not.toHaveAttribute('appearance');
  });

  it('composes three-line slots without leaking props or nesting trailing actions', async () => {
    const ref = createRef<HTMLSpanElement>();
    const onClick = vi.fn();
    render(
      <List>
        <List.Item appearance={ListItemAppearances.ThreeLine}>
          <List.Item.Action onClick={onClick}>
            <List.Item.Body
              ref={ref}
              data-testid="body"
              className="consumer-body"
              sender="Thomas"
              info={<time dateTime="09:12">09:12</time>}
              status={<List.Item.Status label="Ungelesen" />}
            >
              <List.Item.Title>Betreff</List.Item.Title>
              <List.Item.Description>Vorschau</List.Item.Description>
            </List.Item.Body>
          </List.Item.Action>
          <List.Item.Trailing>
            <button type="button">Mehr</button>
          </List.Item.Trailing>
        </List.Item>
      </List>,
    );
    expect(screen.getByRole('listitem')).toHaveClass('chayns-list-item--three-line');
    const body = screen.getByTestId('body');
    expect(body).toBe(ref.current);
    expect(body).toHaveClass('consumer-body');
    for (const prop of ['sender', 'info', 'status']) expect(body).not.toHaveAttribute(prop);
    const action = screen.getByRole('button', {
      name: /Thomas.*09:12.*Betreff.*Vorschau.*Ungelesen/,
    });
    expect(action).not.toContainElement(screen.getByRole('button', { name: 'Mehr' }));
    await userEvent.click(action);
    expect(onClick).toHaveBeenCalledOnce();
  });
  it('forwards native list and item props and refs', () => {
    const listRef = createRef<HTMLUListElement>();
    const itemRef = createRef<HTMLLIElement>();

    render(
      <List aria-label="Nachrichten" data-purpose="messages" ref={listRef}>
        <List.Item data-row="one" ref={itemRef}>
          <List.Item.Body>
            <List.Item.Title>Titel</List.Item.Title>
          </List.Item.Body>
        </List.Item>
      </List>,
    );

    expect(screen.getByRole('list', { name: 'Nachrichten' })).toBe(listRef.current);
    expect(screen.getByRole('listitem')).toBe(itemRef.current);
    expect(screen.getByRole('listitem')).toHaveAttribute('data-row', 'one');
  });

  it('forwards refs and native props on action and content parts', () => {
    const actionRef = createRef<HTMLAnchorElement>();
    const titleRef = createRef<HTMLSpanElement>();
    render(
      <List>
        <List.Item>
          <List.Item.Action href="/target" ref={actionRef}>
            <List.Item.Title ref={titleRef} data-part="title">
              Target
            </List.Item.Title>
          </List.Item.Action>
        </List.Item>
      </List>,
    );
    expect(screen.getByRole('link', { name: 'Target' })).toBe(actionRef.current);
    expect(screen.getByText('Target')).toBe(titleRef.current);
    expect(titleRef.current).toHaveAttribute('data-part', 'title');
  });

  it('renders native button and anchor actions without nested trailing controls', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <List>
        <List.Item>
          <List.Item.Action onClick={onClick}>
            <List.Item.Body>
              <List.Item.Title>Aktion</List.Item.Title>
            </List.Item.Body>
          </List.Item.Action>
          <List.Item.Trailing>
            <button type="button">Mehr</button>
          </List.Item.Trailing>
        </List.Item>
        <List.Item>
          <List.Item.Action href="#ziel">
            <List.Item.Body>
              <List.Item.Title>Navigation</List.Item.Title>
            </List.Item.Body>
          </List.Item.Action>
        </List.Item>
      </List>,
    );
    const button = screen.getByRole('button', { name: 'Aktion' });
    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByRole('link', { name: 'Navigation' })).toHaveAttribute('href', '#ziel');
    expect(button).not.toContainElement(screen.getByRole('button', { name: 'Mehr' }));
  });

  it('gives the neutral status indicator an accessible description', () => {
    render(
      <List>
        <List.Item>
          <List.Item.Trailing>
            <List.Item.Status label="Neu" />
          </List.Item.Trailing>
        </List.Item>
      </List>,
    );
    expect(screen.getByText('Neu')).toHaveClass('chayns-visually-hidden');
  });

  it('keeps long localized row content available for wrapping', () => {
    render(
      <List>
        <List.Item>
          <List.Item.Action>
            <List.Item.Body>
              <List.Item.Title>
                Änderungen für alle ausgewählten Empfängerinnen und Empfänger übernehmen
              </List.Item.Title>
              <List.Item.Description>
                Diese Beschreibung bleibt vollständig verfügbar und darf im verfügbaren Raum
                umbrechen.
              </List.Item.Description>
            </List.Item.Body>
          </List.Item.Action>
        </List.Item>
      </List>,
    );

    expect(screen.getByRole('button', { name: /Änderungen für alle/ })).toBeInTheDocument();
    expect(screen.getByText(/Diese Beschreibung bleibt vollständig/)).toBeInTheDocument();
  });

  it('rejects Item outside its documented parent', () => {
    expect(() => render(<List.Item />)).toThrow('List.Item must be rendered within List.');
  });
});

it('preserves window positions and native Tab order across mounted rows', async () => {
  const user = userEvent.setup();
  render(
    <List aria-label="People">
      {[101, 102].map((n) => (
        <List.Item key={n} aria-posinset={n} aria-setsize={5000}>
          <List.Item.Action href={'#' + n}>{n}</List.Item.Action>
        </List.Item>
      ))}
    </List>,
  );
  const rows = screen.getAllByRole('listitem');
  expect(rows[0]).toHaveAttribute('aria-posinset', '101');
  expect(rows[1]).toHaveAttribute('aria-setsize', '5000');
  await user.tab();
  await user.tab();
  expect(screen.getByRole('link', { name: '102' })).toHaveFocus();
  await user.tab({ shift: true });
  expect(screen.getByRole('link', { name: '101' })).toHaveFocus();
});

it('keeps windowed static actions mounted and in tab order when row height changes', async () => {
  const user = userEvent.setup();
  const row = (text: string) => (
    <List>
      <List.Item appearance="responsive" aria-setsize={500} aria-posinset={101}>
        <List.Item.Body>
          <List.Item.Title>Name</List.Item.Title>
          <List.Item.Description>{text}</List.Item.Description>
        </List.Item.Body>
        <List.Item.Trailing>
          <button>Menü</button>
          <input type="checkbox" aria-label="Aktiv" />
        </List.Item.Trailing>
      </List.Item>
    </List>
  );
  const { rerender } = render(row('Kurz'));
  const item = screen.getByRole('listitem');
  expect(item).toHaveClass('chayns-list-item--responsive');
  expect(item).toHaveAttribute('aria-posinset', '101');
  expect(item.querySelector('button button')).toBeNull();
  await user.tab();
  expect(screen.getByRole('button')).toHaveFocus();
  await user.tab();
  const input = screen.getByRole('checkbox');
  rerender(row('Längerer lokalisierter Inhalt für die zweite Zeile'));
  expect(input).toHaveFocus();
});
