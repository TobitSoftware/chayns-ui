import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import {
  Switch,
  Avatar,
  Button,
  IconButton,
  PopupList,
  DataTable,
  type DataTableColumn,
  type DataTableSort,
} from '@chayns-ui/core';
import './DataTable.stories.css';
import usage from '../../../docs/03-components/data-table/data-table-usage.md?raw';

const columns: DataTableColumn[] = [
  { id: 'name', label: 'Name', priority: 'primary', width: 'minmax(180px, 1.7fr)', sortable: true },
  { id: 'role', label: 'Rolle', priority: 'secondary', width: 'minmax(90px, .8fr)' },
  { id: 'status', label: 'Status', priority: 'status', width: 'minmax(100px, .9fr)' },
  { id: 'date', label: 'Hinzugefügt', priority: 'secondary', width: 'minmax(110px, 1fr)' },
];
const members = [
  { name: 'Ada', role: 'Redaktion', status: 'Aktiv', date: '12. Mai' },
  { name: 'Eva', role: 'Admin', status: 'Aktiv', date: '14. Mai' },
  { name: 'Max', role: 'Planung', status: 'Eingeladen', date: '16. Mai' },
  { name: 'Thea', role: 'Redaktion', status: 'Aktiv', date: '18. Mai' },
];
const defaultSort: DataTableSort = { columnId: 'name', direction: 'ascending' };

function TeamTable() {
  const [sort, setSort] = useState(defaultSort);
  const [selected, setSelected] = useState<readonly string[]>([]);
  const [page, setPage] = useState(1);
  const sorted = sort.direction === 'ascending' ? members : [...members].reverse();
  const loaded = sorted.slice((page - 1) * 2, page * 2);
  function changeSort(next: DataTableSort) {
    setSort(next);
    setPage(1);
  }
  return (
    <DataTable
      caption="Teammitglieder"
      columns={columns}
      toolbar={
        <Button variant="outline" icon="fa-plus" onClick={fn()}>
          Einladen
        </Button>
      }
      rows={loaded.map((member) => ({
        id: member.name,
        cells: {
          ...member,
          name: (
            <div className="chayns-story-table-person">
              <Avatar aria-hidden="true" name={member.name} />
              <span>
                {member.name}
                <small>{member.name.toLowerCase()}@example.org</small>
              </span>
            </div>
          ),
          status: (
            <span
              className="chayns-story-table-status"
              data-pending={member.status === 'Eingeladen' || undefined}
            >
              {member.status}
            </span>
          ),
        },
        action: (
          <PopupList
            trigger={
              <IconButton
                className="chayns-story-table-action"
                aria-label={`Aktionen für ${member.name}`}
                icon="fa-ellipsis"
                variant="ghost"
              />
            }
            items={[{ icon: 'fa-user', text: 'Person anzeigen', onClick: fn() }]}
          />
        ),
        detail: `${member.role} · ${member.status} · hinzugefügt am ${member.date}`,
      }))}
      sorting={{
        value: sort,
        onChange: changeSort,
        onReset: () => changeSort(defaultSort),
        resetLabel: 'Sortierung zurücksetzen',
        buttonLabel: (column, direction) =>
          direction === 'ascending'
            ? `${column.label}, aufsteigend sortiert`
            : `${column.label}, absteigend sortiert`,
      }}
      selection={{
        ids: selected,
        allLabel: 'Geladene auswählen',
        rowLabel: (row) => `${row.id} auswählen`,
        onChange: setSelected,
      }}
      pagination={{
        summary: `${(page - 1) * 2 + 1}–${page * 2} von 4 · 2 pro Seite`,
        previousLabel: 'Zurück',
        nextLabel: 'Weiter',
        ...(page === 2 ? { onPrevious: () => setPage(1) } : { onNext: () => setPage(2) }),
      }}
    />
  );
}
TeamTable.displayName = 'TeamTable';

const meta = {
  title: 'Core/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  args: { caption: 'Teammitglieder', columns, rows: [] },
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  render: () => <TeamTable />,
} satisfies Meta<typeof DataTable>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {};

export const TeamMembers: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const all = canvas.getByRole('checkbox', { name: 'Geladene auswählen' });
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Ada auswählen' }));
    await expect(all).toBePartiallyChecked();
    await userEvent.click(canvas.getByRole('button', { name: 'Weiter' }));
    await userEvent.click(all);
    await userEvent.click(canvas.getByRole('button', { name: 'Zurück' }));
    await expect(all).toBePartiallyChecked();
    const sort = canvas.getByRole('button', { name: 'Name, aufsteigend sortiert' });
    sort.focus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('columnheader', { name: /Name/ })).toHaveAttribute(
      'aria-sort',
      'descending',
    );
    await expect(canvas.getByRole('rowheader', { name: /^Thea/ })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Sortierung zurücksetzen' }));
    await expect(canvas.getByRole('rowheader', { name: /^Ada/ })).toBeVisible();
  },
};

export const Medium: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 640 }}>
        <Story />
      </div>
    ),
  ],
};
export const Empty: Story = {
  render: () => (
    <DataTable
      caption="Teammitglieder"
      columns={columns}
      rows={[]}
      emptyContent={<p>Keine Teammitglieder gefunden.</p>}
    />
  ),
};

export const Compact: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const selectAll = canvas.getByRole('checkbox', { name: 'Geladene auswählen' });
    await userEvent.click(selectAll);
    await expect(selectAll).toBeChecked();
    await userEvent.click(canvas.getByRole('button', { name: 'Name, aufsteigend sortiert' }));
    await expect(canvas.getByText('Redaktion · Aktiv · hinzugefügt am 18. Mai')).toBeVisible();
    await expect(canvas.getByRole('table', { name: 'Teammitglieder' })).toBeVisible();
  },
};

export const ModelActions: Story = {
  render: () => (
    <DataTable
      caption="Modelle"
      columns={[
        { id: 'model', label: 'Modell', width: '1fr', priority: 'primary' },
        { id: 'cost', label: 'Kosten', width: '1fr', priority: 'secondary' },
      ]}
      actionLabel="Aktiv"
      rows={[
        {
          id: 'gpt',
          cells: { model: 'GPT-5', cost: '€€€' },
          detail: 'Kosten – €€€',
          action: <Switch hideLabel>Aktiv – GPT-5</Switch>,
        },
      ]}
    />
  ),
};

function ModelTable({ label }: { label: string }) {
  return (
    <DataTable
      caption="Native Modelle"
      showActionLabel
      actionLabel={label}
      columns={[{ id: 'name', label: 'Modell', priority: 'primary', width: '1fr' }]}
      rows={['Alpha', 'Beta'].map((name) => ({
        id: name,
        cells: { name },
        detail: 'EU',
        action: (
          <Switch hideLabel>
            {label} – {name}
          </Switch>
        ),
      }))}
    />
  );
}

export const VisibleActions: Story = {
  render: () => <ModelTable label="Eingeblendet" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('checkbox', { name: 'Eingeblendet – Alpha' });
    toggle.focus();
    await userEvent.keyboard(' ');
    await expect(toggle).toBeChecked();
    await expect(toggle).toHaveFocus();
    const header = canvas.queryByRole('columnheader', { name: 'Eingeblendet' });
    if (header) {
      await expect(header.getBoundingClientRect().left).toBe(
        toggle.closest('td')!.getBoundingClientRect().left,
      );
      await expect(header.scrollWidth).toBeLessThanOrEqual(header.clientWidth);
    }
  },
};

export const LongActionHeading: Story = {
  render: () => (
    <ModelTable label="Automatische Veröffentlichung in allen angeschlossenen Organisationseinheiten" />
  ),
};

export const CompactActions: Story = {
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <ModelTable label="Aktiv" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('columnheader')).toBeNull();
    const toggle = canvas.getByRole('checkbox', { name: 'Aktiv – Beta' });
    await userEvent.click(toggle.closest('label')!);
    await expect(toggle).toBeChecked();
  },
};
