import {
  forwardRef,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithRef,
} from 'react';
import Button from '../button/Button.js';
import CalendarDatePicker from '../calendar-date-picker/CalendarDatePicker.js';
import type {
  CalendarDateRange,
  CalendarDatePickerLabels,
  CalendarWeekday,
} from '../calendar-date-picker/CalendarDatePicker.types.js';
import { civilDate } from '../calendar-date-picker/calendar-date-utils.js';

type Interval = Required<CalendarDateRange>;
export interface DateRangePickerProps extends Omit<
  ComponentPropsWithRef<'button'>,
  | 'type'
  | 'children'
  | 'dangerouslySetInnerHTML'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'aria-controls'
  | 'aria-haspopup'
  | 'aria-expanded'
  | 'aria-label'
  | 'aria-labelledby'
> {
  value: Interval | null;
  onChange: (value: Interval) => void;
  label: string;
  locale: string;
  today: Date;
  firstWeekday: CalendarWeekday;
  labels: CalendarDatePickerLabels & { apply: string; cancel: string };
}

function intervalKey(value: Interval | null) {
  return value && [civilDate(value.start).getTime(), civilDate(value.end).getTime()].join('/');
}

const DateRangePicker = forwardRef<HTMLButtonElement, DateRangePickerProps>(
  function DateRangePicker(
    {
      value,
      onChange,
      label,
      locale,
      today,
      firstWeekday,
      labels,
      disabled,
      onClick,
      className,
      ...props
    },
    ref,
  ) {
    const trigger = useRef<HTMLButtonElement>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const id = useId();
    const [draft, setDraft] = useState<CalendarDateRange | null>(null);
    const [session, setSession] = useState<{ initial: string | null } | null>(null);
    const open = !!session && !disabled && session.initial === intervalKey(value);
    const formatted = value
      ? new Intl.DateTimeFormat(locale, { dateStyle: 'short' }).formatRange(value.start, value.end)
      : null;
    useImperativeHandle(ref, () => trigger.current!, []);

    function close() {
      dialog.current?.close();
      setSession(null);
      setDraft(null);
      trigger.current?.focus({ preventScroll: true });
    }

    function apply() {
      if (!draft?.end) return;
      const next = { start: draft.start, end: draft.end };
      close();
      if (intervalKey(next) !== intervalKey(value)) onChange(next);
    }

    useLayoutEffect(() => {
      if (!open && session) close();
    }, [open, session]);

    useLayoutEffect(() => {
      const surface = dialog.current;
      const button = trigger.current;
      if (!open || !surface || !button) return;
      surface.showModal();
      function dismiss(event: MouseEvent) {
        if (!surface || event.target !== surface) return;
        const { left, right, top, bottom } = surface.getBoundingClientRect();
        if (
          event.clientX < left ||
          event.clientX > right ||
          event.clientY < top ||
          event.clientY > bottom
        )
          close();
      }
      surface.addEventListener('click', dismiss);
      function position() {
        if (!surface || !button) return;
        const rect = button.getBoundingClientRect();
        const left = Math.max(0, Math.min(rect.left, window.innerWidth - surface.offsetWidth));
        const above = rect.top - surface.offsetHeight;
        const top =
          rect.bottom + surface.offsetHeight <= window.innerHeight
            ? rect.bottom
            : Math.max(0, above);
        surface.style.setProperty('--chayns-range-left', left + 'px');
        surface.style.setProperty('--chayns-range-top', top + 'px');
      }
      position();
      surface.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
      const observer = new ResizeObserver(position);
      observer.observe(surface);
      window.addEventListener('resize', position);
      window.addEventListener('scroll', position, true);
      return () => {
        surface.removeEventListener('click', dismiss);
        observer.disconnect();
        window.removeEventListener('resize', position);
        window.removeEventListener('scroll', position, true);
        surface.close();
      };
    }, [open]);

    return (
      <div
        className={[
          'chayns-date-time-picker',
          'chayns-date-range-picker',
          open && 'chayns-date-time-picker--open',
          value && 'chayns-date-time-picker--filled',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <button
          {...props}
          type="button"
          className={['chayns-date-time-picker__trigger', className].filter(Boolean).join(' ')}
          ref={trigger}
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          onClick={(event) => {
            onClick?.(event);
            if (event.defaultPrevented) return;
            setDraft(value);
            setSession({ initial: intervalKey(value) });
          }}
        >
          <span className="chayns-date-time-picker__label">{label}</span>
          {formatted}
        </button>
        {open && (
          <dialog
            id={id}
            ref={dialog}
            aria-label={label}
            className="chayns-date-range-picker__dialog"
            onCancel={(event) => {
              event.preventDefault();
              close();
            }}
          >
            <CalendarDatePicker
              aria-label={label}
              mode="range"
              value={draft}
              today={today}
              labels={labels}
              firstWeekday={firstWeekday}
              onChange={setDraft}
            />
            <div className="chayns-date-range-picker__actions">
              <Button variant="ghost" onClick={close}>
                {labels.cancel}
              </Button>
              <Button variant="primary" disabled={!draft?.end} onClick={apply}>
                {labels.apply}
              </Button>
            </div>
          </dialog>
        )}
      </div>
    );
  },
);
DateRangePicker.displayName = 'DateRangePicker';
export default DateRangePicker;
