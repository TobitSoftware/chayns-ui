import Avatar from '../src/components/avatar/Avatar.js';
import Icon from '../src/components/icon/Icon.js';
import './Popup.stories.css';
import { useState } from 'react';
import Accordion from '../src/components/accordion/Accordion.js';
import Progress from '../src/components/progress/Progress.js';
import Button from '../src/components/button/Button.js';
import { PopupRoot } from './docs/PopupRoot.js';
import { PopupSubmenu } from './docs/PopupSubmenu.js';
import { PopupTrigger } from './docs/PopupTrigger.js';
import { PopupContent } from './docs/PopupContent.js';
import relatedUsage from '../../../docs/03-components/popup-list/popup-list-usage.md?raw';
import usage from '../../../docs/03-components/popup/popup-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import Popup from '../src/components/popup/Popup.js';
import PopupList from '../src/components/popup/PopupList.js';

const defaultItems = [
  { icon: 'fa-clock', onClick: fn(), text: 'Später senden' },
  { icon: 'fa-calendar', onClick: fn(), text: 'Zeitpunkt planen' },
  { icon: 'fa-floppy-disk', onClick: fn(), text: 'Als Entwurf speichern' },
] as const;

const meta = {
  title: 'Core/Popup',
  component: PopupList,
  subcomponents: {
    Popup: PopupRoot as never,
    'Popup.Trigger': PopupTrigger as never,
    'Popup.Content': PopupContent as never,
    'Popup.Submenu': PopupSubmenu as never,
  },
  tags: ['autodocs'],
  args: {
    items: [...defaultItems],
    trigger: <button type="button">Aktionen</button>,
  },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
    controls: { disable: true },
  },
} satisfies Meta<typeof PopupList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ActionList: Story = {
  parameters: { docs: { description: { story: relatedUsage } } },
  render: () => (
    <PopupList
      items={[...defaultItems]}
      trigger={
        <button className="chayns-button chayns-button--primary" type="button">
          Mehr Optionen
        </button>
      }
    />
  ),
};

export const KeyboardNavigation: Story = {
  render: () => (
    <PopupList
      items={[...defaultItems]}
      trigger={
        <button className="chayns-button chayns-button--primary" type="button">
          Aktionen
        </button>
      }
    />
  ),
  play: async () => {
    const body = within(document.body);
    await userEvent.click(body.getByRole('button', { name: 'Aktionen' }));
    await expect(body.getByRole('menuitem', { name: 'Später senden' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(body.getByRole('menuitem', { name: 'Zeitpunkt planen' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();
  },
};

export const Contextual: Story = {
  render: () => (
    <PopupList
      contextual
      longPress
      menuLabel="Aktionen"
      items={[...defaultItems]}
      trigger={
        <button className="chayns-button chayns-button--primary" type="button">
          Kontextziel
        </button>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const trigger = canvas.getByRole('button', { name: 'Kontextziel' });
    await userEvent.click(trigger);
    await expect(body.queryByRole('menu')).toBeNull();
    await userEvent.keyboard('{Shift>}{F10}{/Shift}');
    await expect(body.getByRole('menu', { name: 'Aktionen' })).toBeVisible();
    await expect(body.getByRole('menuitem', { name: 'Später senden' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
  },
};

export const BaseComposition: Story = {
  render: () => (
    <Popup>
      <Popup.Trigger className="chayns-button chayns-button--outline">
        Benutzerdefinierter Inhalt
      </Popup.Trigger>
      <Popup.Content>
        <div style={{ padding: 'var(--sp-4)' }}>Komponierter Popup-Inhalt</div>
      </Popup.Content>
    </Popup>
  ),
};

export const LongLocalizedItems: Story = {
  render: () => (
    <PopupList
      items={[
        {
          icon: 'fa-clock',
          onClick: fn(),
          text: 'Später an alle ausgewählten Empfängerinnen und Empfänger senden',
        },
        {
          icon: 'fa-calendar',
          onClick: fn(),
          text: 'Einen benutzerdefinierten Zeitpunkt für die Zustellung planen',
        },
      ]}
      trigger={
        <button className="chayns-button chayns-button--primary" type="button">
          Senden
        </button>
      }
    />
  ),
};

function AccountPanelExample() {
  const [open, setOpen] = useState(false);
  return (
    <Popup interactiveContent open={open} onOpenChange={setOpen}>
      <Popup.Trigger className="chayns-button chayns-button--outline">Marketing</Popup.Trigger>
      <Popup.Content aria-label="Konto und Nutzung">
        <div className="chayns-storybook-example-stack">
          <Accordion title="Workspace">
            <Accordion.Content>Marketing</Accordion.Content>
          </Accordion>
          <Accordion title="Server">
            <Accordion.Content>Studio Nord</Accordion.Content>
          </Accordion>
        </div>
        <hr />
        <strong>Nutzung</strong>
        <Progress label="Du" value={25} />
        <Progress label="Workspace" value={31} />
        <Progress label="Server" value={42} />
        <hr />
        <Button variant="outline" onClick={() => setOpen(false)}>
          Einstellungen
        </Button>
        <hr />
        <Button variant="primary" onClick={() => setOpen(false)}>
          Abmelden
        </Button>
      </Popup.Content>
    </Popup>
  );
}
AccountPanelExample.displayName = 'AccountPanelExample';
export const AccountPanel: Story = {
  render: AccountPanelExample,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Marketing' });
    await userEvent.click(trigger);
    const panel = within(within(document.body).getByRole('dialog', { name: 'Konto und Nutzung' }));
    await expect(panel.getAllByRole('separator')).toHaveLength(3);
    const workspace = panel.getByRole('button', { name: 'Workspace' });
    const server = panel.getByRole('button', { name: 'Server' });
    const gap =
      server.closest('.chayns-accordion')!.getBoundingClientRect().top -
      workspace.closest('.chayns-accordion')!.getBoundingClientRect().bottom;
    await expect(gap).toBeCloseTo(
      10 * Number(getComputedStyle(workspace).getPropertyValue('--sf')),
      1,
    );
    await expect(workspace).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await expect(panel.getByRole('button', { name: 'Server' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
  },
};

const longWorkspace = 'Communication & Entertainment International';

function AccountChoices({
  label,
  icon,
  choices,
  value,
  onSelect,
}: {
  label: string;
  icon: 'fa-server' | 'fa-briefcase';
  choices: string[];
  value: string;
  onSelect: (name: string) => void;
}) {
  return (
    <Popup.Submenu
      label={
        <>
          <Icon icon={icon} />
          <span>{label}</span>
        </>
      }
    >
      {choices.map((name) => (
        <button
          type="button"
          className="chayns-popup-list__item"
          key={name}
          aria-current={name === value || undefined}
          onClick={() => onSelect(name)}
        >
          <Icon icon={icon} />
          <span className="account-example__choice-name">{name}</span>
          {name === value && <Icon icon="fa-check" interactive={false} />}
        </button>
      ))}
    </Popup.Submenu>
  );
}
AccountChoices.displayName = 'AccountChoices';

function ResponsiveAccountExample() {
  const [server, setServer] = useState('tobit.com');
  const [workspace, setWorkspace] = useState(longWorkspace);
  const [open, setOpen] = useState(false);
  return (
    <div className="account-example">
      <Popup interactiveContent open={open} onOpenChange={setOpen}>
        <Popup.Trigger className="chayns-button chayns-button--outline">
          <Avatar name="Lea König" size="small" aria-hidden /> Persönlich{' '}
          <Icon icon={open ? 'fa-chevron-up' : 'fa-chevron-down'} />
        </Popup.Trigger>
        <Popup.Content aria-label="Persönliches Konto" className="account-example__panel">
          <button type="button" className="chayns-popup-list__item" onClick={() => setOpen(false)}>
            <Icon icon="fa-user" />
            Einstellungen
          </button>
          <AccountChoices
            label="Server"
            icon="fa-server"
            choices={['tobit.com', 'tappqa.tobit.com']}
            value={server}
            onSelect={setServer}
          />
          <AccountChoices
            label="Workspace"
            icon="fa-briefcase"
            choices={[longWorkspace, 'Studio Nord']}
            value={workspace}
            onSelect={setWorkspace}
          />
          <hr />
          <section className="account-example__usage">
            <div>
              <strong>Nutzung</strong>
              <small>Credits im Abrechnungszeitraum</small>
            </div>
            <Progress
              variant="compact"
              label="Persönlich"
              value={51.925}
              valueText="51.925 / 100.000"
              percentageText="52 %"
            />
            <Progress
              variant="compact"
              label="Workspace"
              value={27.6408}
              valueText="69.102 / 250.000"
              percentageText="28 %"
            />
          </section>
          <hr />
          <button type="button" className="chayns-popup-list__item" onClick={() => setOpen(false)}>
            <Icon icon="fa-right-from-bracket" />
            Abmelden
          </button>
        </Popup.Content>
      </Popup>
    </div>
  );
}
ResponsiveAccountExample.displayName = 'ResponsiveAccountExample';

export const ResponsiveAccount: Story = {
  render: ResponsiveAccountExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(document.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Persönlich' }));
    const server = page.getByRole('button', { name: 'Server' });
    await userEvent.tab();
    await expect(server).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await expect(page.getByRole('button', { name: 'tobit.com' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(server).toHaveFocus();
    await expect(server).toHaveAttribute('aria-expanded', 'false');
    await userEvent.hover(server);
    if (server.getAttribute('aria-expanded') === 'false') await userEvent.keyboard('{Enter}');
    const choice = page.getByRole('button', { name: 'tappqa.tobit.com' });
    await userEvent.click(choice);
    await expect(choice).toHaveAttribute('aria-current', 'true');
    await userEvent.keyboard('{Escape}');
    await expect(server).toHaveFocus();
    const workspace = page.getByRole('button', { name: 'Workspace' });
    await userEvent.hover(workspace);
    if (workspace.getAttribute('aria-expanded') === 'false') await userEvent.click(workspace);
    await expect(page.getByRole('button', { name: longWorkspace })).toHaveAttribute(
      'aria-current',
      'true',
    );
  },
};

export const RightAligned: Story = {
  render: () => (
    <div className="account-example">
      <Popup alignment="bottom-left" interactiveContent>
        <Popup.Trigger className="chayns-button chayns-button--outline">Details</Popup.Trigger>
        <Popup.Content aria-label="Details">
          <button type="button" className="chayns-popup-list__item">
            Einstellungen
          </button>
        </Popup.Content>
      </Popup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Details' });
    await userEvent.click(trigger);
    const dialog = within(document.body).getByRole('dialog', { name: 'Details' });
    await expect(within(dialog).getByRole('button')).toHaveFocus();
    await expect(dialog.getBoundingClientRect().right).toBeCloseTo(
      trigger.getBoundingClientRect().right,
      0,
    );
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
  },
};

const workspaces = Array.from({ length: 16 }, (_, index) => `Studio ${index + 1}`);

function SafeAreaExample() {
  const [server, setServer] = useState('tobit.com');
  const [workspace, setWorkspace] = useState('Studio 1');
  return (
    <div className="account-example account-example--safe-area">
      <Popup alignment="bottom-left" interactiveContent>
        <Popup.Trigger className="chayns-button chayns-button--outline">Konto</Popup.Trigger>
        <Popup.Content aria-label="Konto" className="account-example__panel">
          <button type="button" className="chayns-popup-list__item">
            Einstellungen
          </button>
          <AccountChoices
            label="Server"
            icon="fa-server"
            choices={['tobit.com', 'tappqa.tobit.com']}
            value={server}
            onSelect={setServer}
          />
          <AccountChoices
            label="Workspace"
            icon="fa-briefcase"
            choices={workspaces}
            value={workspace}
            onSelect={setWorkspace}
          />
          <hr />
          {[
            'Profil',
            'Nachrichten',
            'Benachrichtigungen',
            'Sprache',
            'Darstellung',
            'Datenschutz',
            'Hilfe',
            'Abmelden',
          ].map((label) => (
            <button type="button" className="chayns-popup-list__item" key={label}>
              {label}
            </button>
          ))}
        </Popup.Content>
      </Popup>
    </div>
  );
}
SafeAreaExample.displayName = 'SafeAreaExample';

export const SafeArea: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Simuliert rechts 90 px und unten 34 px freien Platz. Öffne das Konto und wechsle zwischen Server und Workspace.',
      },
    },
  },
  render: SafeAreaExample,
};
