import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import DataTable from '../src/components/data-table/DataTable.js';
import Switch from '../src/components/switch/Switch.js';

it('keeps the supplied model order and focused control across value updates', async () => {
  const user = userEvent.setup();
  const models = ['Zeta', 'Alpha'];
  function Models() {
    const [enabled, setEnabled] = useState<Record<string, boolean>>({});
    return (
      <DataTable
        caption="Modelle"
        columns={[
          { id: 'name', label: 'Modell', priority: 'primary', width: '1fr' },
          { id: 'hosting', label: 'Hosting', priority: 'secondary', width: '1fr' },
        ]}
        rows={models.map((name) => ({
          id: name,
          cells: {
            name: (
              <Switch
                checked={enabled[name] ?? false}
                onChange={(event) =>
                  setEnabled({ ...enabled, [name]: event.currentTarget.checked })
                }
              >
                Aktiv – {name}
              </Switch>
            ),
            hosting: 'EU',
          },
          detail: 'Hosting in der EU',
        }))}
      />
    );
  }
  render(<Models />);
  const toggle = screen.getByRole('checkbox', { name: 'Aktiv – Zeta' });
  await user.tab();
  expect(toggle).toHaveFocus();
  await user.keyboard(' ');

  expect(toggle).toBeChecked();
  expect(toggle).toHaveFocus();
  expect(screen.getAllByRole('rowheader')[0]).toContainElement(toggle);
  expect(screen.getAllByText('Hosting in der EU')).toHaveLength(2);
});
it('names the trailing column and switch even with visually hidden text', async () => {
  const user = userEvent.setup();
  render(
    <DataTable
      caption="Models"
      actionLabel="Active"
      columns={[{ id: 'model', label: 'Model', priority: 'primary', width: '1fr' }]}
      rows={[
        {
          id: '1',
          cells: { model: 'GPT' },
          detail: 'EU',
          action: <Switch hideLabel>Active – GPT</Switch>,
        },
      ]}
    />,
  );
  expect(screen.getByRole('columnheader', { name: 'Active' })).toHaveAttribute('scope', 'col');
  await user.tab();
  await user.keyboard(' ');
  expect(screen.getByRole('checkbox', { name: 'Active – GPT' })).toBeChecked();
});
