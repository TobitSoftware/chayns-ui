import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { DataTable, type DataTableColumn, type DataTableSort } from '@chayns-ui/core';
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
      rows={loaded.map((member) => ({
        id: member.name,
        cells: member,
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
    await expect(canvas.getByRole('rowheader', { name: 'Thea' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Sortierung zurücksetzen' }));
    await expect(canvas.getByRole('rowheader', { name: 'Ada' })).toBeVisible();
  },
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
    await userEvent.click(canvas.getByRole('button', { name: 'Name, aufsteigend sortiert' }));
    await expect(canvas.getByText('Redaktion · Aktiv · hinzugefügt am 18. Mai')).toBeVisible();
    await expect(canvas.getByRole('table', { name: 'Teammitglieder' })).toBeVisible();
  },
};
