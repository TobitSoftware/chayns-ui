import { createRef, useState } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import EntityPicker from '../src/components/entity-picker/EntityPicker.js';
import {
  ENTITY_KINDS,
  EntityKinds,
  type EntityPickerEntry,
  type EntityPickerLabels,
  type EntitySearch,
} from '../src/components/entity-picker/EntityPicker.types.js';

const person: EntityPickerEntry = { kind: 'person', id: '42', name: 'Eva Meyer' };
const site: EntityPickerEntry = { kind: 'site', id: '42', name: 'Nord' };
const group: EntityPickerEntry = { kind: EntityKinds.Uac, id: 42, name: 'Team' };
const entries = [person, site, group, person];
const labels: EntityPickerLabels = {
  placeholder: 'To',
  suggestions: 'Suggestions',
  empty: 'No results',
  loading: 'Finding',
  error: 'Failed',
  entry: (item) => item.name + ' ' + item.kind,
  remove: (item) => 'Remove ' + item.name,
};
const props = { labels, 'aria-label': 'Find', value: [], onValueChange: vi.fn() };
const input = () => screen.getByRole('combobox');
const options = () => screen.queryAllByRole('option').map((o) => o.getAttribute('aria-label'));
function Controlled() {
  const [value, setValue] = useState<EntityPickerEntry[]>([]);
  return (
    <EntityPicker
      {...props}
      entries={entries}
      kinds={ENTITY_KINDS}
      value={value}
      onValueChange={setValue}
    />
  );
}
afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe('EntityPicker', () => {
  it('defaults to people and sites, deduplicates by kind and id and searches names or IDs', async () => {
    const user = userEvent.setup();
    render(<EntityPicker {...props} entries={entries} />);
    await user.click(input());
    expect(options()).toEqual(['Eva Meyer person', 'Nord site']);
    await user.type(input(), '  mEyEr ');
    expect(options()).toEqual(['Eva Meyer person']);
    await user.clear(input());
    await user.type(input(), '42');
    expect(options()).toHaveLength(2);
    await user.type(input(), 'x');
    expect(screen.getByRole('status')).toHaveTextContent(labels.empty);
    expect(screen.queryByRole('listbox')).toBeNull();
  });
  it('keeps exclusions and own ID scoped to one kind and preserves selected entries', async () => {
    render(
      <EntityPicker
        {...props}
        entries={entries}
        value={[person]}
        ownPersonId="42"
        excluded={[site]}
        kinds={ENTITY_KINDS}
      />,
    );
    await userEvent.click(input());
    expect(options()).toEqual(['Team uac']);
    expect(screen.getByRole('button', { name: 'Remove Eva Meyer' })).toBeEnabled();
    await userEvent.keyboard('{Enter}');
    expect(props.onValueChange).toHaveBeenCalledWith([person, group]);
  });
  it('selects by keyboard and pointer, clears query and removes by ID pair', async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    await user.type(input(), 'Eva{Enter}');
    expect(input()).toHaveFocus();
    expect(input()).toHaveValue('');
    expect(input()).toHaveAttribute('aria-expanded', 'false');
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('option', { name: 'Eva Meyer person' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await user.click(screen.getByRole('option', { name: 'Nord site' }));
    await user.click(screen.getByRole('button', { name: 'Remove Eva Meyer' }));
    expect(screen.getByRole('button', { name: 'Remove Nord' })).toBeVisible();
    await user.click(input());
    await user.keyboard('{Backspace}');
    expect(screen.queryByRole('button')).toBeNull();
  });
  it('forwards the native ref and respects cancellation, maxItems and controlled updates', async () => {
    const ref = createRef<HTMLInputElement>();
    const { rerender } = render(
      <EntityPicker
        {...props}
        entries={entries}
        ref={ref}
        onFocus={(e) => e.preventDefault()}
        name="to"
      />,
    );
    expect(ref.current).toBe(input());
    expect(input()).toHaveAttribute('name', 'to');
    await userEvent.click(input());
    expect(options()).toEqual([]);
    rerender(<EntityPicker {...props} entries={entries} maxItems={1} value={[person]} />);
    expect(input()).toHaveAttribute('readonly');
    await userEvent.click(screen.getByRole('button'));
    expect(props.onValueChange).toHaveBeenCalledWith([]);
    expect(screen.getByRole('button')).toBeVisible();
  });
  it.each(['disabled', 'readOnly'] as const)('protects the selection when %s', (key) => {
    const search = vi.fn();
    render(<EntityPicker {...props} search={search} value={[person]} {...{ [key]: true }} />);
    fireEvent.focus(input());
    fireEvent.keyDown(input(), { key: 'Backspace' });
    expect(screen.getByRole('button')).toBeDisabled();
    expect(props.onValueChange).not.toHaveBeenCalled();
    expect(screen.queryByRole('status')).toBeNull();
  });
  it('throttles the latest query, aborts previous work and ignores late success', async () => {
    vi.useFakeTimers();
    const first = Promise.withResolvers<readonly EntityPickerEntry[]>();
    const search = vi
      .fn<EntitySearch>()
      .mockReturnValueOnce(first.promise)
      .mockResolvedValue([site, group]);
    render(<EntityPicker {...props} search={search} />);
    fireEvent.focus(input());
    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(search.mock.calls[0]?.[0]).toMatchObject({ query: '', kinds: ['person', 'site'] });
    fireEvent.change(input(), { target: { value: 'No' } });
    fireEvent.change(input(), { target: { value: 'Nord' } });
    expect(search.mock.calls[0]?.[0].signal.aborted).toBe(true);
    await act(() => vi.advanceTimersByTimeAsync(499));
    expect(search).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('status')).toHaveTextContent('Finding');
    await act(() => vi.advanceTimersByTimeAsync(1));
    expect(search.mock.calls[1]?.[0].query).toBe('Nord');
    expect(options()).toEqual(['Nord site']);
    await act(() => {
      first.resolve([person]);
      return first.promise.then(() => undefined);
    });
    expect(options()).toEqual(['Nord site']);
    fireEvent.keyDown(input(), { key: 'Enter' });
    expect(props.onValueChange).toHaveBeenCalledWith([site]);
  });
  it('distinguishes failure from no matches, retries and cancels on teardown', async () => {
    vi.useFakeTimers();
    const search = vi
      .fn<EntitySearch>()
      .mockRejectedValueOnce(new Error())
      .mockResolvedValueOnce([]);
    const { unmount } = render(<EntityPicker {...props} search={search} />);
    fireEvent.focus(input());
    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(screen.getByRole('status')).toHaveTextContent('Failed');
    fireEvent.change(input(), { target: { value: 'x' } });
    await act(() => vi.advanceTimersByTimeAsync(500));
    expect(screen.getByRole('status')).toHaveTextContent('No results');
    fireEvent.change(input(), { target: { value: 'next' } });
    unmount();
    await vi.advanceTimersByTimeAsync(500);
    expect(search).toHaveBeenCalledTimes(2);
  });
  it('cancels a pending adapter on Escape and ignores late errors', async () => {
    vi.useFakeTimers();
    const request = Promise.withResolvers<readonly EntityPickerEntry[]>();
    const search = vi.fn<EntitySearch>(() => request.promise);
    render(<EntityPicker {...props} search={search} />);
    fireEvent.focus(input());
    await act(() => vi.advanceTimersByTimeAsync(0));
    fireEvent.keyDown(input(), { key: 'Escape' });
    expect(search.mock.calls[0]?.[0].signal.aborted).toBe(true);
    await act(() => {
      request.reject(new Error());
      return request.promise.catch(() => undefined);
    });
    expect(screen.queryByRole('status')).toBeNull();
  });
});

it('assigns independently, excludes assigned identities and preserves a failed query', async () => {
  const user = userEvent.setup();
  const save = vi
    .fn<(entry: EntityPickerEntry, signal: AbortSignal) => Promise<void>>()
    .mockRejectedValue(new Error());
  const view = render(
    <EntityPicker
      entries={entries}
      labels={labels}
      value={[site]}
      assignment={{ add: 'Add', pending: 'Saving', error: (e) => 'Failed ' + e.name, onAdd: save }}
    />,
  );
  expect(screen.queryByText(/Nord/)).toBeNull();
  const field = screen.getByRole('textbox');
  await user.type(field, 'Eva');
  await user.tab();
  await user.keyboard('{Enter}');
  expect(await screen.findByRole('alert')).toHaveTextContent('Failed Eva');
  expect(field).toHaveValue('Eva');
  save.mockImplementation(() => new Promise(() => undefined));
  await user.keyboard('  ');
  expect(save).toHaveBeenCalledTimes(2);
  expect(screen.getByText('Saving')).toBeVisible();
  view.unmount();
  expect(save.mock.calls[1]![1].aborted).toBe(true);
});
