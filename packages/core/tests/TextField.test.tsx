import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import TextField from '../src/components/text-field/TextField.js';

describe('TextField', () => {
  it('renders a labelled native input and forwards native props, events and ref', async () => {
    const ref = createRef<HTMLInputElement>();
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(
      <TextField
        className="consumer-class"
        data-purpose="account-name"
        inputMode="email"
        aria-label="Email"
        maxLength={120}
        onChange={onChange}
        placeholder="name@example.com"
        ref={ref}
        required
        type="email"
      />,
    );

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toBe(ref.current);
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute('inputmode', 'email');
    expect(input).toHaveAttribute('maxlength', '120');
    expect(input).toHaveAttribute('data-purpose', 'account-name');
    expect(input).toHaveClass('consumer-class', 'chayns-text-field__input');
    expect(input).toBeRequired();

    await user.type(input, 'a');
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('links help and error content while owning aria-invalid', () => {
    render(
      <TextField
        counter="3 / 120"
        error="Ungültige E-Mail-Adresse"
        helpText="Geschäftliche Adresse"
        aria-label="Email"
      />,
    );

    const input = screen.getByRole('textbox', { name: 'Email' });
    const descriptionIds = input.getAttribute('aria-describedby')?.split(' ');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(descriptionIds).toHaveLength(2);
    expect(screen.getByText('Geschäftliche Adresse')).toHaveAttribute('id', descriptionIds?.[0]);
    expect(screen.getByText('Ungültige E-Mail-Adresse')).toHaveAttribute('id', descriptionIds?.[1]);
    expect(screen.getByText('3 / 120')).not.toHaveAttribute('id');
  });

  it('uses placeholder as the associated Bodywork floating label', async () => {
    const user = userEvent.setup();

    render(<TextField placeholder="Kontoname" />);

    const input = screen.getByRole('textbox', { name: 'Kontoname' });
    expect(input).toHaveAttribute('placeholder', ' ');
    expect(screen.getByText('Kontoname')).toHaveAttribute('for', input.id);

    await user.type(input, 'Ada');
    expect(input).toHaveValue('Ada');
  });

  it('preserves native controlled, disabled and readonly behaviour', () => {
    const { rerender } = render(<TextField aria-label="Name" defaultValue="Initial" readOnly />);
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input).toHaveValue('Initial');
    expect(input).toHaveAttribute('readonly');

    rerender(
      <TextField aria-label="Name" disabled value="Controlled" onChange={() => undefined} />,
    );
    expect(input).toBeDisabled();
    expect(input).toHaveValue('Controlled');
  });

  it('supports password fields through the native input type', () => {
    render(
      <TextField
        autoComplete="current-password"
        placeholder="Passwort"
        type="password"
        defaultValue="secret"
      />,
    );

    const input = screen.getByLabelText('Passwort');
    expect(input).toHaveAttribute('type', 'password');
    expect(input).toHaveAttribute('autocomplete', 'current-password');
    expect(input).toHaveValue('secret');
  });

  it('renders safely on the server', () => {
    const markup = renderToString(<TextField aria-label="Name" helpText="Optional" />);
    expect(markup).toContain('<input');
    expect(markup).toContain('Name');
  });
});
it('clears controlled searches with Escape or a keyboard button and keeps input focus', async () => {
  const user = userEvent.setup(),
    change = vi.fn();
  const { rerender } = render(
    <TextField
      type="search"
      value="GPT"
      onValueChange={change}
      aria-label="Models"
      clearLabel="Clear"
    />,
  );
  const field = screen.getByRole('searchbox', { name: 'Models' });
  await user.tab();
  await user.keyboard('{Escape}');
  expect(change).toHaveBeenCalledWith('');
  await user.tab();
  await user.keyboard('{Enter}');
  expect(field).toHaveFocus();
  expect(change).toHaveBeenCalledTimes(2);
  rerender(
    <TextField
      type="search"
      value="GPT"
      onKeyDown={(e) => e.preventDefault()}
      onValueChange={change}
      aria-label="Models"
      clearLabel="Clear"
    />,
  );
  await user.keyboard('{Escape}');
  expect(change).toHaveBeenCalledTimes(2);
});

describe.each(['default', 'compact'] as const)('TextField size %s', (size) => {
  const unit = { symbol: 'von 5.000.000 Credits', label: 'von fünf Millionen Credits' };
  const props = { size, unit, defaultValue: '250.000', placeholder: 'Credit-Limit' };

  it.each([280, 160])('focuses and edits the value through the unit at %i px', async (width) => {
    const user = userEvent.setup();
    render(
      <div style={{ width }}>
        <TextField {...props} />
      </div>,
    );

    const field = screen.getByRole('textbox', { name: 'Credit-Limit' });
    expect(field).not.toHaveAttribute('size');
    expect(field).toHaveValue('250.000');
    expect(field).toHaveAccessibleDescription(unit.label);
    await user.click(screen.getByText(unit.symbol));
    expect(field).toHaveFocus();
    await user.keyboard('{End}0');
    expect(field).toHaveValue('250.0000');
  });

  it('keeps the unit description through validation, read-only and disabled states', async () => {
    const user = userEvent.setup();
    const feedback = { helpText: 'Budget', counter: '7 / 10', validationPending: 'Prüfung läuft' };
    const { rerender } = render(<TextField {...props} {...feedback} readOnly />);
    const field = screen.getByRole('textbox', { name: 'Credit-Limit' });
    expect(field).toHaveAccessibleDescription('Prüfung läuft ' + unit.label);
    expect(field).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Prüfung läuft');
    await user.click(screen.getByText(unit.symbol));
    expect(field).toHaveFocus();
    await user.keyboard('9');
    expect(field).toHaveValue('250.000');
    await user.tab();

    rerender(<TextField {...props} {...feedback} error="Limit überschritten" disabled />);
    expect(field).toHaveAccessibleDescription('Budget Limit überschritten ' + unit.label);
    expect(field).toBeInvalid();
    expect(field).not.toHaveAttribute('aria-busy');
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    expect(screen.getByText('7 / 10')).toBeVisible();
    await user.click(screen.getByText(unit.symbol));
    expect(field).not.toHaveFocus();
  });
});

it('forwards only numeric input sizes and preserves edits when changing the size or unit', async () => {
  const user = userEvent.setup();
  const { rerender } = render(<TextField size={12} placeholder="Betrag" />);
  const field = screen.getByRole('textbox', { name: 'Betrag' });
  expect(field).toHaveAttribute('size', '12');
  await user.type(field, '12');
  rerender(<TextField size="compact" placeholder="Betrag" unit={{ symbol: '€', label: 'Euro' }} />);
  expect(field).not.toHaveAttribute('size');
  expect(field).toHaveFocus();
  expect(field).toHaveValue('12');
  expect(field).toHaveAccessibleDescription('Euro');
});
