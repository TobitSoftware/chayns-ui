import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterAll, expect, it, vi } from 'vitest';
import DateRangePicker, {
  type DateRangePickerProps,
} from '../src/components/date-range-picker/DateRangePicker.js';

const day = (date: number) => new Date(2026, 2, date);
const props: DateRangePickerProps = {
  label: 'Travel',
  locale: 'en-GB',
  value: null,
  firstWeekday: 1,
  today: day(28),
  onChange: vi.fn(),
  labels: {
    previousMonth: 'Back',
    nextMonth: 'Next',
    apply: 'Apply',
    cancel: 'Cancel',
    placeholder: 'Select',
    weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    shortWeekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    formatMonth: (d) => String(d.getMonth() + 1),
    formatDate: (d) => d.toDateString(),
  },
};
const button = (name: string) => screen.getByRole('button', { name });

it.each([28, 30, 32])(
  'commits only completed local intervals ending on March day %i',
  async (end) => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DateRangePicker {...props} onChange={onChange} />);
    const trigger = button('Travel');
    await user.click(trigger);
    expect(button(day(28).toDateString())).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(button('Apply')).toBeDisabled();
    for (let i = 28; i < end; i++) await user.keyboard('{ArrowRight}');
    await user.keyboard('{Enter}');
    expect(onChange).not.toHaveBeenCalled();
    await user.click(button('Apply'));
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ start: day(28), end: day(end) });
    expect(trigger).toHaveFocus();
  },
);

it('discards draft on dismissal or external value and skips unchanged confirmation', async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  const field = (start: number) => (
    <DateRangePicker {...props} value={{ start: day(start), end: day(30) }} onChange={onChange} />
  );
  const { rerender } = render(field(27));
  const trigger = screen.getByRole('button', { name: /Travel/ });
  await user.click(trigger);
  await user.click(button('Apply'));
  await user.click(trigger);
  await user.keyboard('{Enter}');
  await user.click(button('Cancel'));
  expect(trigger).toHaveFocus();
  await user.click(trigger);
  fireEvent(screen.getByRole('dialog'), new Event('cancel', { cancelable: true }));
  expect(trigger).toHaveFocus();
  await user.click(trigger);
  await user.keyboard('{Enter}');
  rerender(field(28));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(trigger).toHaveFocus();
  expect(onChange).not.toHaveBeenCalled();
});

// jsdom lacks the native dialog lifecycle. Chrome covers modal focus and Escape.
const dialogPrototype = HTMLDialogElement.prototype;
const originalMethods = Object.getOwnPropertyDescriptors(dialogPrototype);
Object.assign(dialogPrototype, {
  showModal(this: HTMLDialogElement) {
    this.open = true;
  },
  close(this: HTMLDialogElement) {
    this.open = false;
  },
});
vi.stubGlobal(
  'ResizeObserver',
  class {
    observe = vi.fn();
    disconnect = vi.fn();
  },
);

afterAll(() => {
  for (const name of ['showModal', 'close'] as const) {
    const method = originalMethods[name];
    if (method) Object.defineProperty(dialogPrototype, name, method);
    else Reflect.deleteProperty(dialogPrototype, name);
  }
  vi.unstubAllGlobals();
});
