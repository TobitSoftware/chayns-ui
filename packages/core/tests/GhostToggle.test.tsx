import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import Button from '../src/components/button/Button.js';
import IconButton from '../src/components/icon-button/IconButton.js';

describe.each(['Button', 'IconButton'] as const)('%s ghost toggle', (kind) => {
  const control = (props: {
    isActive?: boolean;
    disabled?: boolean;
    loading?: boolean;
    'aria-pressed'?: boolean;
    onClick?: () => void;
  }) =>
    kind === 'Button' ? (
      <Button variant="ghost" icon="fa-thumbtack" {...props}>
        Anheften
      </Button>
    ) : (
      <IconButton variant="ghost" icon="fa-thumbtack" aria-label="Anheften" {...props} />
    );

  it('is controlled, consumes isActive and owns aria-pressed when supplied', async () => {
    const onClick = vi.fn();
    const { rerender } = render(control({ isActive: false, 'aria-pressed': true, onClick }));
    const button = screen.getByRole('button', { name: 'Anheften' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).not.toHaveAttribute('isActive');
    expect(button).not.toHaveAttribute('data-active');
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
    expect(button).toHaveAttribute('aria-pressed', 'false');
    rerender(control({ isActive: true, 'aria-pressed': false }));
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveAttribute('data-active', 'true');
    rerender(control({ 'aria-pressed': true }));
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).not.toHaveAttribute('data-active');
    rerender(control({}));
    expect(button).not.toHaveAttribute('aria-pressed');
  });

  it.each([{ disabled: true }, { loading: true }])(
    'preserves toggle state while inactive: %j',
    async (state) => {
      const onClick = vi.fn();
      render(control({ isActive: true, onClick, ...state }));
      const button = screen.getByRole('button', { name: 'Anheften' });
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute('aria-pressed', 'true');
      await userEvent.click(button);
      expect(onClick).not.toHaveBeenCalled();
    },
  );

  it('rejects isActive on non-ghost variants', () => {
    expect(() =>
      render(
        kind === 'Button' ? (
          <Button variant="primary" isActive>
            Anheften
          </Button>
        ) : (
          <IconButton variant="primary" isActive icon="fa-thumbtack" aria-label="Anheften" />
        ),
      ),
    ).toThrow(`${kind}: isActive is only supported for variant="ghost".`);
  });
});
