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
import { expect, fn, userEvent, within } from 'storybook/test';
import { ListItemAppearances } from '../src/components/list/List.types.js';
import Avatar from '../src/components/avatar/Avatar.js';
import List from '../src/components/list/List.js';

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
