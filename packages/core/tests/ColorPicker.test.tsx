import { createRef, useState } from 'react';
import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import ColorPicker, { type ColorPickerProps } from '../src/components/color-picker/ColorPicker.js';

const labels = {
  color: 'Area',
  saturation: 'Saturation',
  brightness: 'Brightness',
  hue: 'Hue',
  format: 'Format',
  hex: 'Hex',
  rgb: 'RGB',
  invalid: 'Invalid',
};
const alphaLabels = {
  ...labels,
  opacity: 'Opacity',
  formatOpacity: (byte: number) => `${Math.round((byte * 100) / 255)} %`,
};

function Controlled(props: ColorPickerProps) {
  const [value, setValue] = useState(props.value);
  return (
    <ColorPicker
      {...props}
      value={value}
      onValueChange={(next) => {
        props.onValueChange(next);
        setValue(next);
      }}
    />
  );
}
const trigger = () => screen.getByRole('button', { name: /^Header/ });

beforeEach(() => {
  HTMLElement.prototype.setPointerCapture = vi.fn();
});
afterEach(() => {
  Reflect.deleteProperty(HTMLElement.prototype, 'setPointerCapture');
});

it('forwards native trigger props and restores focus', async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLButtonElement>();
  const onClick = vi.fn();
  const picker = (disabled: boolean) => (
    <ColorPicker
      ref={ref}
      id="color"
      className="custom"
      style={{ margin: 4 }}
      disabled={disabled}
      label="Header"
      labels={labels}
      value="#112233"
      onClick={onClick}
      onValueChange={vi.fn()}
    />
  );
  const { rerender } = render(picker(false));
  expect(ref.current).toHaveAccessibleName('Header #112233');
  expect(ref.current).toHaveClass('custom');
  expect(ref.current).toHaveStyle({ margin: '4px' });
  await user.click(trigger());
  expect(onClick).toHaveBeenCalledOnce();
  expect(screen.getByRole('dialog', { name: 'Header' })).toBeVisible();
  expect(screen.getByRole('slider', { name: 'Saturation' })).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(ref.current).toHaveFocus();
  rerender(picker(true));
  await user.click(trigger());
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

it('applies complete text and restores invalid drafts', async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(<Controlled label="Header" labels={labels} value="#000000" onValueChange={change} />);
  await user.click(trigger());
  const hex = screen.getByRole('textbox', { name: 'Hex' });
  await user.clear(hex);
  await user.type(hex, '#12');
  expect(hex).toBeInvalid();
  expect(hex).toHaveAccessibleDescription('Invalid');
  expect(change).not.toHaveBeenCalled();
  await user.tab();
  expect(hex).toHaveValue('#000000');
  expect(hex).toBeValid();
  await user.clear(hex);
  await user.type(hex, '#abc{Enter}');
  expect(change).toHaveBeenLastCalledWith('#aabbcc');
  await user.clear(hex);
  await user.type(hex, '#12345678');
  expect(hex).toBeInvalid();
  const format = screen.getByRole('button', { name: 'Format' });
  await user.click(format);
  await user.keyboard('{Escape}');
  expect(screen.getByRole('dialog')).toBeVisible();
  expect(format).toHaveFocus();
  await user.click(format);
  await user.click(screen.getByRole('option', { name: 'RGB' }));
  expect(screen.getByRole('dialog')).toBeVisible();
  const rgb = screen.getByRole('textbox', { name: 'RGB' });
  expect(rgb).toHaveValue('18, 52, 86');
  fireEvent.change(rgb, { target: { value: '300, 0, 0' } });
  expect(rgb).toBeInvalid();
  fireEvent.change(rgb, { target: { value: 'rgb(255 0 10)' } });
  expect(change).toHaveBeenLastCalledWith('#ff000a');
});

it('keeps the hue of gray colors and preserves opacity', async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(
    <Controlled
      alpha
      label="Header"
      labels={alphaLabels}
      value="#80808080"
      onValueChange={change}
    />,
  );
  await user.click(trigger());
  const hue = screen.getByRole('slider', { name: 'Hue' });
  fireEvent.change(hue, { target: { value: '120' } });
  expect(change).not.toHaveBeenCalled();
  expect(hue).toHaveValue('120');
  fireEvent.change(screen.getByRole('slider', { name: 'Saturation' }), {
    target: { value: '100' },
  });
  expect(change).toHaveBeenLastCalledWith('#00800080');
  const opacity = screen.getByRole('slider', { name: 'Opacity' });
  expect(opacity).toHaveAttribute('aria-valuetext', '50 %');
  fireEvent.change(opacity, { target: { value: '4' } });
  expect(change).toHaveBeenLastCalledWith('#00800004');
  const percent = screen.getByRole('spinbutton', { name: 'Opacity' });
  await user.clear(percent);
  expect(percent).toBeInvalid();
  await user.type(percent, '100');
  expect(change).toHaveBeenLastCalledWith('#008000ff');
  await user.clear(percent);
  await user.tab();
  expect(percent).toHaveValue(100);
});

it('previews a range while dragging and emits on native change', async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(<Controlled label="Header" labels={labels} value="#ff0000" onValueChange={change} />);
  await user.click(trigger());
  const hue = screen.getByRole('slider', { name: 'Hue' });
  fireEvent.input(hue, { target: { value: '120' } });
  expect(screen.getByRole('textbox')).toHaveValue('#00FF00');
  expect(change).not.toHaveBeenCalled();
  fireEvent(hue, createEvent.change(hue));
  expect(change).toHaveBeenCalledExactlyOnceWith('#00ff00');
});

it('previews the area while dragging, emits once on release and supports cancel', async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(<Controlled label="Header" labels={labels} value="#ff0000" onValueChange={change} />);
  await user.click(trigger());
  const area = screen.getByRole('group', { name: 'Area' });
  area.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100);
  const field = screen.getByRole('textbox');
  fireEvent.pointerDown(area, { pointerId: 1, button: 0, clientX: 0, clientY: 0 });
  expect(field).toHaveValue('#FFFFFF');
  fireEvent.pointerMove(area, { pointerId: 1, clientX: 500, clientY: 50 });
  expect(field).toHaveValue('#800000');
  expect(change).not.toHaveBeenCalled();
  fireEvent.pointerCancel(area, { pointerId: 1 });
  expect(field).toHaveValue('#FF0000');
  fireEvent.pointerDown(area, { pointerId: 2, button: 0, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(area, { pointerId: 2, clientX: 0, clientY: 100 });
  expect(change).toHaveBeenCalledExactlyOnceWith('#000000');
});

it('applies a preset and closes', async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(
    <Controlled
      label="Header"
      labels={labels}
      value="#ff0000"
      presets={['#FF0000', '#00FF00', '#00ff00']}
      onValueChange={change}
    />,
  );
  await user.click(trigger());
  expect(screen.getByRole('button', { name: '#FF0000' })).toHaveAttribute('aria-pressed', 'true');
  await user.click(screen.getByRole('button', { name: '#00FF00' }));
  expect(change).toHaveBeenCalledExactlyOnceWith('#00FF00');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(trigger()).toHaveFocus();
});

it('offers the default palette with opacity and hides an empty one', async () => {
  const user = userEvent.setup();
  const props = {
    label: 'Header',
    value: '#ff000080',
    alpha: true as const,
    onValueChange: vi.fn(),
  };
  const { rerender } = render(<ColorPicker {...props} labels={alphaLabels} />);
  await user.click(trigger());
  expect(screen.getAllByRole('button', { name: /^#/ })).toHaveLength(18);
  rerender(<ColorPicker {...props} labels={alphaLabels} presets={[]} />);
  expect(screen.queryByRole('button', { name: /^#/ })).not.toBeInTheDocument();
});

it('saves up to nine new colors', async () => {
  const user = userEvent.setup();
  const save = vi.fn();
  const saved = Array.from({ length: 9 }, (_, index) => `#00000${index + 1}`);
  const picker = (value: string) => (
    <ColorPicker
      label="Header"
      labels={{ ...labels, saveColor: 'Save' }}
      value={value}
      presets={['#ffffff']}
      savedColors={saved}
      onSavedColorsChange={save}
      onValueChange={vi.fn()}
    />
  );
  const { rerender } = render(picker('#ffffff'));
  await user.click(trigger());
  const button = screen.getByRole('button', { name: 'Save' });
  expect(button).toHaveAttribute('aria-disabled', 'true');
  await user.click(button);
  expect(save).not.toHaveBeenCalled();
  rerender(picker('#123456'));
  await user.click(button);
  expect(save).toHaveBeenCalledExactlyOnceWith([...saved.slice(1), '#123456']);
});

it.each([
  ['#fff', []],
  ['#ffffffff', []],
  ['#ffffff', ['red']],
])('rejects %s with presets %j', (value, presets) => {
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
  expect(() =>
    render(
      <ColorPicker
        label="Header"
        labels={labels}
        value={value}
        presets={presets}
        onValueChange={vi.fn()}
      />,
    ),
  ).toThrow('Invalid ColorPicker hex value');
});
