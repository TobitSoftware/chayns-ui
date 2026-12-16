import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import ColorPicker from '../src/components/color-picker/ColorPicker.js';
it('validates drafts, preserves alpha, selects presets and restores focus', async () => {
  const user = userEvent.setup(),
    change = vi.fn(),
    ref = createRef<HTMLButtonElement>();
  render(
    <ColorPicker
      ref={ref}
      alpha
      value="#00000080"
      presets={['#ffffff00']}
      labels={{
        color: 'Color',
        hex: 'Hex',
        invalid: 'Invalid',
        opacity: 'Opacity',
        formatOpacity: String,
      }}
      label="Header"
      onValueChange={change}
    />,
  );
  await user.tab();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('button', { name: '#ffffff00' })).toHaveFocus();
  await user.keyboard(' ');
  expect(change).toHaveBeenCalledWith('#ffffff00');
  const field = screen.getByRole('textbox');
  await user.clear(field);
  expect(field).toBeInvalid();
  expect(change).toHaveBeenCalledTimes(1);
  await user.type(field, '#12345678');
  expect(change).toHaveBeenCalledWith('#12345678');
  fireEvent.change(screen.getByLabelText('Color'), { target: { value: '#112233' } });
  expect(change).toHaveBeenCalledWith('#11223380');
  fireEvent.change(screen.getByRole('slider'), { target: { value: '4' } });
  expect(change).toHaveBeenCalledWith('#00000004');
  await user.keyboard('{Escape}');
  expect(ref.current).toHaveFocus();
});
