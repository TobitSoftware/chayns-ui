import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import SplitButton from '../src/components/split-button/SplitButton.js';

describe('SplitButton', () => {
  it('keeps the primary action and popup trigger separate', async () => {
    const user = userEvent.setup();
    const primaryClick = vi.fn();
    const alternativeClick = vi.fn();

    render(
      <SplitButton
        items={[{ icon: 'fa-clock', onClick: alternativeClick, text: 'Later' }]}
        onClick={primaryClick}
        variant="primary"
      >
        Send
      </SplitButton>,
    );

    const buttons = screen.getAllByRole('button');
    await user.click(buttons[0]!);
    expect(primaryClick).toHaveBeenCalledOnce();

    await user.click(buttons[1]!);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(buttons[1]).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes the menu and moves its focus to the unchanged primary action on collapse', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const props = {
      icon: 'fa-paper-plane' as const,
      items: [{ icon: 'fa-clock' as const, onClick: vi.fn(), text: 'Later' }],
      onClick,
      variant: 'primary' as const,
    };
    const { rerender } = render(<SplitButton {...props}>Send</SplitButton>);
    const [primary, trigger] = screen.getAllByRole('button');
    await user.click(trigger!);
    expect(screen.getByRole('menuitem', { name: 'Later' })).toHaveFocus();

    rerender(
      <SplitButton {...props} collapsed>
        Send
      </SplitButton>,
    );
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getAllByRole('button')).toEqual([primary]);
    expect(primary).toHaveFocus();
    await user.click(primary!);
    expect(onClick).toHaveBeenCalledOnce();

    rerender(<SplitButton {...props}>Send</SplitButton>);
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('keeps unrelated focus on collapse and requires an icon', () => {
    const { rerender } = render(
      <>
        <button type="button">Other</button>
        <SplitButton icon="fa-plus" items={[]} variant="primary">
          Create
        </SplitButton>
      </>,
    );
    screen.getByRole('button', { name: 'Other' }).focus();
    rerender(
      <>
        <button type="button">Other</button>
        <SplitButton collapsed icon="fa-plus" items={[]} variant="primary">
          Create
        </SplitButton>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Other' })).toHaveFocus();
    expect(() =>
      rerender(
        <SplitButton collapsed items={[]} variant="primary">
          Create
        </SplitButton>,
      ),
    ).toThrow('SplitButton requires an icon when collapsed.');
  });

  it('moves focus from the trigger and retains disabled state and wrapper props', () => {
    const props = { icon: 'fa-plus' as const, items: [], variant: 'primary' as const };
    const { rerender } = render(
      <SplitButton {...props} data-testid="split">
        Create
      </SplitButton>,
    );
    const [primary, trigger] = screen.getAllByRole('button', { name: 'Create' });
    if (!primary || !trigger) throw new Error('Expected both SplitButton controls.');
    trigger.focus();
    rerender(
      <SplitButton {...props} collapsed data-testid="split">
        Create
      </SplitButton>,
    );
    expect(primary).toHaveFocus();
    expect(screen.getByTestId('split')).toContainElement(primary);
    rerender(
      <SplitButton {...props} collapsed data-testid="split" disabled>
        Create
      </SplitButton>,
    );
    expect(primary).toBeDisabled();
    expect(screen.getAllByRole('button', { name: 'Create' })).toEqual([primary]);
  });

  it('calls the focus fallback when collapse and disabling remove the focused trigger', () => {
    const fallback = vi.fn();
    const props = {
      icon: 'fa-plus' as const,
      items: [],
      onCollapseFocusFallback: fallback,
      variant: 'primary' as const,
    };
    const { rerender } = render(<SplitButton {...props}>Create</SplitButton>);
    screen.getAllByRole('button', { name: 'Create' })[1]!.focus();
    rerender(
      <SplitButton {...props} collapsed disabled>
        Create
      </SplitButton>,
    );
    expect(fallback).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Create' })).toBeDisabled();
  });
});
