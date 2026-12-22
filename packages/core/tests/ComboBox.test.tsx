import type { ComboBoxMultipleProps } from '../src/components/combo-box/ComboBox.types.js';
import { renderToString } from 'react-dom/server';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import ComboBox from '../src/components/combo-box/ComboBox.js';

const options = (
  <>
    <ComboBox.Option value="design">Design</ComboBox.Option>
    <ComboBox.Option value="engineering">Engineering</ComboBox.Option>
    <ComboBox.Option value="support">Support</ComboBox.Option>
  </>
);

describe('ComboBox', () => {
  it('uses the single visible placeholder as the accessible name before and after selection', async () => {
    const user = userEvent.setup();
    render(<ComboBox placeholder="Anbietertyp">{options}</ComboBox>);
    const trigger = screen.getByRole('button', { name: 'Anbietertyp' });
    expect(screen.getByText('Anbietertyp')).toBeInTheDocument();
    expect(trigger).toHaveTextContent('Anbietertyp');
    await user.click(trigger);
    expect(screen.getByRole('listbox', { name: 'Anbietertyp' })).toBeInTheDocument();
    await user.keyboard('{Enter}');
    expect(trigger).toHaveAccessibleName('Anbietertyp');
    expect(trigger).toHaveTextContent('Design');
    expect(screen.getByText('Anbietertyp')).toHaveClass('chayns-combo-box__label');
  });

  it('restores a single placeholder after clearing the last controlled option', () => {
    const design = <ComboBox.Option value="design">Design</ComboBox.Option>;
    const { rerender } = render(
      <ComboBox multiple value={[design]} placeholder="Anbietertyp">
        {options}
      </ComboBox>,
    );
    const trigger = screen.getByRole('button', { name: 'Anbietertyp' });
    expect(trigger).toHaveTextContent('Design');
    rerender(
      <ComboBox multiple value={[]} placeholder="Anbietertyp">
        {options}
      </ComboBox>,
    );
    expect(trigger).toHaveAccessibleName('Anbietertyp');
    expect(trigger).toContainElement(screen.getByText('Anbietertyp'));
  });

  it('opens all options and selects a single option with the keyboard', async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    const user = userEvent.setup();

    render(
      <ComboBox aria-label="Kategorie" onValueChange={onValueChange} placeholder="Kategorie">
        {options}
      </ComboBox>,
    );

    const trigger = screen.getByRole('button', { name: 'Kategorie' });
    await user.click(trigger);

    expect(screen.getByRole('listbox', { name: 'Kategorie' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Design' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Engineering' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Support' })).toBeInTheDocument();

    await user.keyboard('{Enter}');

    expect(trigger).toHaveTextContent('Design');
    expect(onValueChange).toHaveBeenCalledWith('design');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('keeps multiple selection focused across clicks, Space and Enter until Escape', async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <ComboBox
        aria-label="Kategorien"
        multiple
        onValueChange={onValueChange}
        placeholder="Kategorien"
      >
        {options}
      </ComboBox>,
    );

    const trigger = screen.getByRole('button', { name: 'Kategorien' });
    await user.click(trigger);
    const support = screen.getByRole('option', { name: 'Support' });
    await user.click(support);
    expect(support).toHaveFocus();
    expect(support).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{ArrowUp}{Enter}');
    expect(trigger).toHaveTextContent('Support, Engineering');
    await user.keyboard(' ');
    expect(trigger).toHaveTextContent('Support');
    expect(onValueChange).toHaveBeenCalledTimes(3);
    await user.keyboard('{Escape}');
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('portals the popup to the document body and aligns it to the trigger', async () => {
    const user = userEvent.setup();

    render(
      <ComboBox aria-label="Kategorie" placeholder="Kategorie">
        {options}
      </ComboBox>,
    );

    const trigger = screen.getByRole('button', { name: 'Kategorie' });
    vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue({
      bottom: 48,
      height: 40,
      left: 24,
      right: 224,
      top: 8,
      width: 200,
      x: 24,
      y: 8,
      toJSON: () => ({}),
    });
    await user.click(trigger);

    const listbox = screen.getByRole('listbox');
    expect(listbox.parentElement).toBe(document.body);
    expect(listbox).toHaveStyle({
      insetBlockStart: 'calc(48px + var(--k4))',
      insetInlineStart: '24px',
      inlineSize: '200px',
    });
  });

  it('skips disabled options and restores trigger focus on Escape', async () => {
    const user = userEvent.setup();

    render(
      <ComboBox aria-label="Kategorie" placeholder="Kategorie">
        <ComboBox.Option disabled value="design">
          Design
        </ComboBox.Option>
        <ComboBox.Option value="engineering">Engineering</ComboBox.Option>
      </ComboBox>,
    );

    const trigger = screen.getByRole('button', { name: 'Kategorie' });
    await user.click(trigger);

    await user.click(screen.getByRole('option', { name: 'Design' }));
    expect(screen.getByRole('option', { name: 'Engineering' })).toHaveFocus();
    await user.keyboard('{Escape}');

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('keeps option IDs distinct for punctuation and unmounts without a transition event', async () => {
    const user = userEvent.setup();
    render(
      <ComboBox placeholder="Werte">
        <ComboBox.Option value="a b">Space</ComboBox.Option>
        <ComboBox.Option value="a-b">Dash</ComboBox.Option>
      </ComboBox>,
    );
    await user.click(screen.getByRole('button', { name: 'Werte' }));
    expect(screen.getByRole('option', { name: 'Space' }).id).not.toBe(
      screen.getByRole('option', { name: 'Dash' }).id,
    );
    await user.click(screen.getByRole('option', { name: 'Dash' }));
    await waitFor(() => expect(document.querySelector('[role="listbox"]')).toBeNull());
  });

  it('requires an accessible name and renders on the server', () => {
    expect(() => render(<ComboBox>{options}</ComboBox>)).toThrow();
    expect(() => render(<ComboBox.Option value="orphan">Orphan</ComboBox.Option>)).toThrow(
      'ComboBox.Option must be rendered within ComboBox.',
    );
    expect(renderToString(<ComboBox aria-label="Kategorie">{options}</ComboBox>)).toContain(
      'Kategorie',
    );
  });
});
it('repeats only the selected decorative icon and preserves option names', async () => {
  const user = userEvent.setup();
  render(
    <ComboBox aria-label="Style" defaultValue="a">
      <ComboBox.Option icon={<i>A</i>} value="a">
        First
      </ComboBox.Option>
      <ComboBox.Option icon={<i>B</i>} value="b">
        Second
      </ComboBox.Option>
    </ComboBox>,
  );
  const trigger = screen.getByRole('button', { name: 'Style' });
  expect(trigger.querySelector('i')).toHaveTextContent('A');
  await user.click(trigger);
  expect(screen.getByRole('option', { name: 'Second' })).toBeVisible();
  await user.keyboard('{ArrowDown}{Enter}');
  expect(trigger.querySelector('i')).toHaveTextContent('B');
});

it('retains the active option through controlled updates and follows outside focus', async () => {
  const user = userEvent.setup();
  const change = vi.fn<NonNullable<ComboBoxMultipleProps['onValueChange']>>();
  const form = (disabled: boolean) => (
    <>
      <ComboBox
        multiple
        value={change.mock.lastCall?.[0] ?? []}
        disabled={disabled}
        onValueChange={change}
        aria-label="Modelle"
      >
        {options}
      </ComboBox>
      <button>Weiter</button>
    </>
  );
  const { rerender } = render(form(false));
  const trigger = screen.getByRole('button', { name: 'Modelle' });
  await user.click(trigger);
  await user.keyboard('{ArrowDown}{Enter}');
  rerender(form(true));
  await user.keyboard(' ');
  expect(change).toHaveBeenCalledTimes(1);
  rerender(form(false));
  expect(screen.getByRole('option', { name: 'Engineering' })).toHaveFocus();
  await user.keyboard('{ArrowDown} ');
  rerender(form(false));
  expect(trigger).toHaveTextContent('Engineering, Support');
  const next = screen.getByRole('button', { name: 'Weiter' });
  await user.click(next);
  expect(next).toHaveFocus();
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

it.each([false, true])(
  'preserves composed text, counts and descriptions (multiple %s)',
  async (multiple) => {
    const user = userEvent.setup();
    const label = 'Alle';
    const filter = (count: number) => (
      <>
        <span id="hint">Auswahl</span>
        <ComboBox multiple={multiple} aria-label="Filter" aria-describedby="hint">
          <ComboBox.Option value="all">
            {label} ({count})<span aria-hidden="true">!</span>
          </ComboBox.Option>
          <ComboBox.Option value="next">
            <>
              <strong>Neu</strong> ({0})
            </>
          </ComboBox.Option>
        </ComboBox>
      </>
    );
    const { rerender } = render(filter(12));
    const trigger = screen.getByRole('button', { name: 'Filter' });
    await user.click(trigger);
    await user.keyboard('{Enter}');
    expect(trigger).toHaveTextContent('Alle (12)');
    expect(trigger).toHaveAccessibleDescription('Auswahl Alle (12)');
    rerender(filter(13));
    expect(trigger).toHaveTextContent('Alle (13)');
    if (!multiple) await user.click(trigger);
    await user.keyboard('{ArrowDown} ');
    expect(trigger).toHaveTextContent(multiple ? 'Alle (13), Neu (0)' : 'Neu (0)');
  },
);
