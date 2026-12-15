import { useState } from 'react';
import Accordion from '../src/components/accordion/Accordion.js';
import Progress from '../src/components/progress/Progress.js';
import Button from '../src/components/button/Button.js';
import { PopupRoot } from './docs/PopupRoot.js';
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
        <Accordion title="Workspace">
          <Accordion.Content>Marketing</Accordion.Content>
        </Accordion>
        <Accordion title="Server">
          <Accordion.Content>Studio Nord</Accordion.Content>
        </Accordion>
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
    await expect(panel.getByRole('button', { name: 'Workspace' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await expect(panel.getByRole('button', { name: 'Server' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
  },
};
