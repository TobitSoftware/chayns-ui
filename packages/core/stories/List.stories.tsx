import { ResponsiveRows } from './examples/ResponsiveRows.js';
import { ListItem } from './docs/ListItem.js';
import { ListItemAction } from './docs/ListItemAction.js';
import { ListItemBody } from './docs/ListItemBody.js';
import { ListItemDescription } from './docs/ListItemDescription.js';
import { ListItemLeading } from './docs/ListItemLeading.js';
import { ListItemStatus } from './docs/ListItemStatus.js';
import { ListItemTitle } from './docs/ListItemTitle.js';
import { ListItemTrailing } from './docs/ListItemTrailing.js';
import usage from '../../../docs/03-components/list/list-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { ListItemAppearances } from '../src/components/list/List.types.js';
import Avatar from '../src/components/avatar/Avatar.js';
import List from '../src/components/list/List.js';
import HoverActionPopups, { exerciseHoverActionPopups } from './examples/HoverActionPopups.js';

const meta = {
  title: 'Core/List',
  component: List,
  subcomponents: {
    'List.Item': ListItem as never,
    'List.Item.Action': ListItemAction as never,
    'List.Item.Body': ListItemBody as never,
    'List.Item.Description': ListItemDescription as never,
    'List.Item.Leading': ListItemLeading as never,
    'List.Item.Status': ListItemStatus as never,
    'List.Item.Title': ListItemTitle as never,
    'List.Item.Trailing': ListItemTrailing as never,
  },
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof List>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Active: Story = {
  render: () => (
    <List>
      {(['default', 'three-line'] as const).map((appearance) => (
        <List.Item
          active
          appearance={appearance}
          aria-current="true"
          hoverActions={[{ id: 'complete', icon: 'fa-check', title: 'Erledigen', onClick: fn() }]}
          key={appearance}
        >
          <List.Item.Action aria-current="true" href={`#active-${appearance}`}>
            <List.Item.Body {...(appearance === 'three-line' ? { sender: 'Eva Sommer' } : {})}>
              <List.Item.Title>Aktiver Eintrag: {appearance}</List.Item.Title>
              <List.Item.Description>
                Hintergrund bleibt auch beim Hover aktiv.
              </List.Item.Description>
            </List.Item.Body>
          </List.Item.Action>
        </List.Item>
      ))}
    </List>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const item of canvas.getAllByRole('listitem')) {
      const row = within(item);
      const primary = row.getByRole('link');
      const action = row.getByRole('button', { name: 'Erledigen' });
      const viewport = item.querySelector<HTMLElement>(
        '.chayns-list-item__hover-actions-viewport',
      )!;
      const actions = item.querySelector<HTMLElement>('.chayns-list-item__hover-actions')!;
      const probe = document.createElement('span');
      probe.style.color = 'var(--accent-201)';
      item.append(probe);
      try {
        const checkBackground = async () => {
          await waitFor(async () => {
            const expected = getComputedStyle(probe).color;
            await expect(getComputedStyle(item).backgroundColor).toBe(expected);
            await expect(getComputedStyle(viewport).backgroundColor).toBe(expected);
            await expect(getComputedStyle(actions).backgroundColor).toBe(expected);
          });
        };
        await checkBackground();
        primary.focus();
        await userEvent.tab();
        await expect(action).toHaveFocus();
        await checkBackground();
        action.blur();
      } finally {
        probe.remove();
      }
    }
  },
};
export const ActiveDark: Story = {
  ...Active,
  globals: { colorMode: 'dark' },
};

export const PopupActions: Story = {
  render: () => <HoverActionPopups owner="list" />,
  play: async ({ canvasElement }) => exerciseHoverActionPopups(canvasElement),
};
export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-constrained">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <List>
      <List.Item>
        <List.Item.Action onClick={fn()}>
          <List.Item.Leading>
            <Avatar name="Eva Sommer" />
          </List.Item.Leading>
          <List.Item.Body>
            <List.Item.Title>Eva Sommer</List.Item.Title>
            <List.Item.Description>Das Q3-Budget ist freigegeben.</List.Item.Description>
          </List.Item.Body>
        </List.Item.Action>
        <List.Item.Trailing>
          <time dateTime="08:40">08:40</time>
          <List.Item.Status label="Neu" />
        </List.Item.Trailing>
      </List.Item>
      <List.Item>
        <List.Item.Action href="#dokumente">
          <List.Item.Body>
            <List.Item.Title>Dokumente</List.Item.Title>
            <List.Item.Description>Zur Übersicht navigieren</List.Item.Description>
          </List.Item.Body>
        </List.Item.Action>
      </List.Item>
    </List>
  ),
};

export const ThreeLine: Story = {
  render: () => (
    <List aria-label="Posteingang">
      <List.Item appearance={ListItemAppearances.ThreeLine}>
        <List.Item.Action href="#partnerabend" aria-current="true">
          <List.Item.Leading>
            <Avatar name="Thomas Dahm" />
          </List.Item.Leading>
          <List.Item.Body
            sender="Thomas Dahm"
            info={
              <>
                <i className="far fa-paperclip" role="img" aria-label="Mit Anhang" />
                <time dateTime="09:12">09:12</time>
              </>
            }
            status={<List.Item.Status label="Ungelesen" />}
          >
            <List.Item.Title>Anlieferung für den Partnerabend</List.Item.Title>
            <List.Item.Description>
              Anlieferung am 12. November um 16 Uhr über den Nordhof bestätigt. Sarah braucht noch
              die finale Gästeliste.
            </List.Item.Description>
          </List.Item.Body>
        </List.Item.Action>
      </List.Item>
      <List.Item appearance={ListItemAppearances.ThreeLine}>
        <List.Item.Action onClick={fn()}>
          <List.Item.Leading>
            <Avatar name="Thea Mau" />
          </List.Item.Leading>
          <List.Item.Body sender="Thea Mau" info="gestern">
            <List.Item.Title>Frage zum Vertragsentwurf</List.Item.Title>
            <List.Item.Description>
              Kannst du dir Paragraf 4 noch einmal ansehen? Die Kündigungsfrist passt nicht zu
              unserem Angebot.
            </List.Item.Description>
          </List.Item.Body>
        </List.Item.Action>
        <List.Item.Trailing>
          <button type="button">Mehr</button>
        </List.Item.Trailing>
      </List.Item>
    </List>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link');
    await expect(link).toHaveAttribute('aria-current', 'true');
    await expect(link).toHaveAccessibleName(
      /Thomas Dahm.*Mit Anhang.*09:12.*Anlieferung.*Ungelesen/,
    );
    const action = canvas.getByRole('button', { name: /Thea Mau/ });
    await expect(action).not.toContainElement(canvas.getByRole('button', { name: 'Mehr' }));
    link.focus();
    await userEvent.tab();
    await expect(action).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Mehr' })).toHaveFocus();
    const avatar = link.querySelector<HTMLElement>('.chayns-avatar')!;
    const title = link.querySelector<HTMLElement>('.chayns-list-item__title')!;
    const preview = link.querySelector<HTMLElement>('.chayns-list-item__description')!;
    const surface = link.closest('li')!;
    await expect(getComputedStyle(link).paddingInlineStart).toBe('8px');
    await expect(getComputedStyle(link).paddingBlockStart).toBe('12px');
    await expect(getComputedStyle(link).borderRadius).toBe('10px');
    await expect(getComputedStyle(avatar).width).toBe('42px');
    await expect(getComputedStyle(title).fontWeight).toBe('500');
    await expect(getComputedStyle(preview).webkitLineClamp).toBe('2');
    const colorProbe = document.createElement('span');
    colorProbe.style.color = 'var(--surface-alt)';
    surface.append(colorProbe);
    await expect(getComputedStyle(surface).backgroundColor).toBe(
      getComputedStyle(colorProbe).color,
    );
    colorProbe.remove();
  },
};

export const ThreeLineConstrained: Story = {
  render: () => (
    <div style={{ width: 320, maxWidth: '100%' }}>
      <List aria-label="Schmaler Posteingang">
        <List.Item appearance={ListItemAppearances.ThreeLine}>
          <List.Item.Action href="#lange-nachricht">
            <List.Item.Leading>
              <Avatar name="Alexandra Mustermann" />
            </List.Item.Leading>
            <List.Item.Body
              sender="Alexandra Mustermann mit einem sehr langen lokalisierten Namen"
              info={<time dateTime="2026-12-08">gestern</time>}
              status={<List.Item.Status label="Ungelesen" />}
            >
              <List.Item.Title>
                Ein ausführlicher Betreff für die gemeinsame Terminabstimmung
              </List.Item.Title>
              <List.Item.Description>
                Diese ausführliche Vorschau muss nach spätestens zwei Zeilen abgeschnitten werden.
                Die vollständige Nachricht bleibt im zugänglichen Linknamen vorhanden und ist in der
                Detailansicht lesbar.
              </List.Item.Description>
            </List.Item.Body>
          </List.Item.Action>
        </List.Item>
      </List>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link');
    for (const selector of ['.chayns-list-item__sender', '.chayns-list-item__title']) {
      const element = link.querySelector<HTMLElement>(selector)!;
      await expect(getComputedStyle(element).whiteSpace).toBe('nowrap');
      await expect(element.scrollWidth).toBeGreaterThan(element.clientWidth);
    }
    const preview = link.querySelector<HTMLElement>('.chayns-list-item__description')!;
    await expect(preview.getBoundingClientRect().height).toBeLessThanOrEqual(
      Number.parseFloat(getComputedStyle(preview).lineHeight) * 2 + 1,
    );
    await expect(preview.scrollHeight).toBeGreaterThan(preview.clientHeight);
    await expect(link.scrollWidth).toBeLessThanOrEqual(
      Math.ceil(link.getBoundingClientRect().width),
    );
  },
};

const openMessage = fn();
const completeMessage = fn();

export const ThreeLineHoverActions: Story = {
  render: () => (
    <div style={{ width: 320, maxWidth: '100%' }}>
      <List aria-label="Nachrichten mit Schnellaktionen">
        <List.Item
          appearance="three-line"
          hoverActions={[
            { id: 'complete', icon: 'fa-check', title: 'Erledigen', onClick: completeMessage },
            { id: 'wait', icon: 'fa-hourglass', title: 'Zurückstellen', onClick: fn() },
            { id: 'remind', icon: 'fa-clock', title: 'Erinnern', onClick: fn() },
            { id: 'delete', icon: 'fa-trash-can', title: 'Löschen', onClick: fn() },
            { id: 'more', icon: 'fa-ellipsis-vertical', title: 'Weitere Aktionen', onClick: fn() },
          ]}
        >
          <List.Item.Action onClick={openMessage} aria-current="true">
            <List.Item.Leading>
              <Avatar name="Anna Müller" />
            </List.Item.Leading>
            <List.Item.Body
              sender="Anna Müller"
              info={<time dateTime="09:12">09:12</time>}
              status={<List.Item.Status label="Ungelesen" />}
            >
              <List.Item.Title>Re: Kundenreport und aktuelle Planung</List.Item.Title>
              <List.Item.Description>
                Anbei findest du den Kundenreport. Lass uns die offenen Punkte gemeinsam durchgehen.
              </List.Item.Description>
            </List.Item.Body>
          </List.Item.Action>
        </List.Item>
      </List>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const primary = canvas.getByRole('button', { name: /Anna Müller/ });
    const complete = canvas.getByRole('button', { name: 'Erledigen' });
    const actions = complete.parentElement!;
    await expect(getComputedStyle(actions).opacity).toBe('0');
    const item = primary.closest('li')!;
    await expect(item.scrollWidth).toBeLessThanOrEqual(
      Math.ceil(item.getBoundingClientRect().width),
    );
    await expect(primary).not.toContainElement(complete);
    primary.focus();
    await userEvent.tab();
    await expect(complete).toHaveFocus();
    await waitFor(async () => {
      await expect(getComputedStyle(actions).opacity).toBe('1');
    });
    await expect(getComputedStyle(actions).transform).toBe('matrix(1, 0, 0, 1, 0, 0)');
    const header = primary.querySelector<HTMLElement>('.chayns-list-item__header')!;
    await expect(
      Math.abs(actions.getBoundingClientRect().top - header.getBoundingClientRect().top),
    ).toBeLessThan(1);
    await expect(actions.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      primary.querySelector('.chayns-list-item__title')!.getBoundingClientRect().top + 1,
    );
    await expect(getComputedStyle(complete).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(complete).transform).toBe('none');
    await expect(getComputedStyle(complete).width).toBe(getComputedStyle(complete).fontSize);
    await userEvent.keyboard('{Enter}');
    await expect(completeMessage).toHaveBeenCalledOnce();
    await expect(openMessage).not.toHaveBeenCalled();
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Zurückstellen' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    const originalBackground = item.style.backgroundColor;
    try {
      for (const color of ['var(--accent-102)', 'var(--surface)']) {
        item.style.backgroundColor = color;
        await waitFor(async () => {
          await expect(getComputedStyle(actions).backgroundColor).toBe(
            getComputedStyle(item).backgroundColor,
          );
        });
      }
      item.style.removeProperty('background-color');
      primary.removeAttribute('aria-current');
      await waitFor(async () => {
        await expect(getComputedStyle(actions).backgroundColor).toBe(
          getComputedStyle(item).backgroundColor,
        );
      });
    } finally {
      item.style.backgroundColor = originalBackground;
      primary.setAttribute('aria-current', 'true');
    }
  },
};

export const WindowedRows: Story = {
  render: () => (
    <List aria-label="Mitglieder">
      {['Lea', 'Sam'].map((name, index) => (
        <List.Item key={name} aria-posinset={101 + index} aria-setsize={5000}>
          <List.Item.Action href={'#' + name}>
            <List.Item.Title>{name}</List.Item.Title>
          </List.Item.Action>
        </List.Item>
      ))}
    </List>
  ),
};

export const ResponsiveActions: Story = {
  render: () => <ResponsiveRows />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const menu = canvas.getByRole('button', { name: 'Aktionen für Alexandra Mustermann' });
    menu.focus();
    await userEvent.keyboard('{Enter}');
    await expect(within(document.body).getByRole('menuitem')).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(menu).toHaveFocus();
    await userEvent.tab();
    const toggle = canvas.getByRole('checkbox', { name: 'Zugriff für Alexandra Mustermann' });
    await expect(toggle).toHaveFocus();
    await userEvent.keyboard('   ');
    await waitFor(() => expect(toggle).toHaveAttribute('aria-busy', 'false'));
    await expect(toggle).toHaveFocus();
    await expect(toggle).not.toBeChecked();
  },
};
export const NarrowActions: Story = {
  render: () => (
    <div style={{ maxWidth: 257 }}>
      <ResponsiveRows />
    </div>
  ),
};

export const NarrowTitles: Story = {
  render: () => (
    <List lang="de" style={{ maxInlineSize: 255 }}>
      {[
        'Erstellung des Erinnerungsprofils',
        'Erinnerungsverarbeitung',
        'Erinnerungsverarbeitungseinstellungen',
      ].map((title) => (
        <List.Item appearance="responsive" key={title}>
          <List.Item.Leading>
            <Avatar size="small" name="Ada" aria-hidden />
          </List.Item.Leading>
          <List.Item.Body>
            <List.Item.Title>{title}</List.Item.Title>
            <List.Item.Description>Heute</List.Item.Description>
          </List.Item.Body>
          <List.Item.Trailing>12.345,67 Credits</List.Item.Trailing>
        </List.Item>
      ))}
    </List>
  ),
};
