import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import usage from '../../../docs/03-components/entity-picker/entity-picker-usage.md?raw';
import EntityPicker from '../src/components/entity-picker/EntityPicker.js';
import {
  ENTITY_KINDS,
  type EntityPickerEntry,
  type EntityPickerLabels,
  type EntityPickerProps,
  type EntitySearch,
} from '../src/components/entity-picker/EntityPicker.types.js';

const entries: EntityPickerEntry[] = [
  { kind: 'person', id: 'p-1', name: 'Lea König' },
  { kind: 'site', id: 'site-1', name: 'Studio Nord' },
  { kind: 'uac', id: 42, name: 'Redaktion' },
  { kind: 'person', id: 'p-2', name: 'Sam Weber' },
];
const types = { person: 'Person', site: 'Site', uac: 'UAC-Gruppe' };
const labels: EntityPickerLabels = {
  placeholder: 'An:',
  suggestions: 'Vorschläge',
  empty: 'Keine Treffer',
  loading: 'Suche läuft …',
  error: 'Suche fehlgeschlagen',
  entry: (entry) => entry.name + ' · ' + types[entry.kind],
  remove: (entry) => entry.name + ' entfernen',
};

function Example(props: EntityPickerProps) {
  const [value, setValue] = useState(props.value);
  if (props.assignment)
    return (
      <EntityPicker
        {...props}
        value={value}
        assignment={{
          ...props.assignment,
          onAdd: async (entry, signal) => {
            await props.assignment.onAdd(entry, signal);
            if (!signal.aborted) setValue((prev) => [...prev, entry]);
          },
        }}
      />
    );
  return <EntityPicker {...props} value={value} onValueChange={setValue} />;
}
Example.displayName = 'EntityPickerExample';
const shared = {
  'aria-label': 'Empfänger suchen',
  labels,
  value: [] as EntityPickerEntry[],
  onValueChange: fn(),
};
const meta = {
  title: 'Business/EntityPicker',
  component: EntityPicker,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  render: Example,
} satisfies Meta<typeof EntityPicker>;
export default meta;
type Story = StoryObj<typeof EntityPicker>;

export const AllKinds: Story = {
  args: { ...shared, entries, kinds: ENTITY_KINDS, value: [entries[0]!] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    await userEvent.type(input, 'Redak');
    await userEvent.click(
      within(document.body).getByRole('option', { name: 'Redaktion · UAC-Gruppe' }),
    );
    await expect(canvas.getByRole('button', { name: 'Redaktion entfernen' })).toBeVisible();
    await expect(input).toHaveFocus();
  },
};
export const SinglePerson: Story = {
  args: { ...shared, entries, kinds: ['person'], maxItems: 1, ownPersonId: 'p-1' },
};
let heldSearch: Promise<void> | undefined;
const search: EntitySearch = async ({ query, kinds, signal }) => {
  await (heldSearch ?? new Promise((resolve) => setTimeout(resolve, 250)));
  signal.throwIfAborted();
  return entries.filter(
    (item) => kinds.includes(item.kind) && item.name.toLowerCase().includes(query.toLowerCase()),
  );
};
export const Remote: Story = {
  args: { ...shared, search },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    // Hold the response until the loading state is checked, however long that takes.
    let releaseSearch: (() => void) | undefined;
    heldSearch = new Promise((resolve) => {
      releaseSearch = resolve;
    });
    try {
      await userEvent.type(input, 'Nord');
      const loading = await canvas.findByText(labels.loading, {}, { timeout: 3000 });
      await expect(loading.closest('[role="status"]')).toBeVisible();
      await expect(input).toHaveFocus();
    } finally {
      heldSearch = undefined;
      releaseSearch?.();
    }
    await within(document.body).findByRole(
      'option',
      { name: 'Studio Nord · Site' },
      { timeout: 3000 },
    );
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('button', { name: 'Studio Nord entfernen' })).toBeVisible();
  },
};
export const FailedSearch: Story = {
  args: { ...shared, search: () => Promise.reject(new Error('Unavailable')) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('combobox'));
    await canvas.findByText(labels.error);
  },
};

export const Assignment: Story = {
  args: {
    labels,
    entries,
    kinds: ['person'],
    value: [],
    'aria-label': 'Mitglieder suchen',
    assignment: {
      add: 'Hinzufügen',
      pending: 'Speichert …',
      error: (item) => item.name + ' konnte nicht hinzugefügt werden',
      onAdd: () => Promise.resolve(),
    },
  },
};
