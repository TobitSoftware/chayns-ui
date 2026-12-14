import { forwardRef, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

import Icon from '../icon/Icon.js';
import { CALENDAR_WEEKDAYS } from './CalendarDatePicker.types.js';
import type { CalendarDatePickerProps } from './CalendarDatePicker.types.js';
import {
  changeDay,
  changeMonth,
  civilDate,
  clampCalendarDate,
  isSameMonth,
  keyboardDate,
  weekdayOffset,
} from './calendar-date-utils.js';

const CalendarDatePicker = forwardRef<HTMLDivElement, CalendarDatePickerProps>(
  function CalendarDatePicker(
    {
      value,
      today,
      labels,
      firstWeekday,
      minDate,
      maxDate,
      highlightedRange,
      onChange,
      onKeyDown,
      className,
      ...gridProps
    },
    ref,
  ) {
    const min = minDate ? civilDate(minDate).getTime() : -Infinity;
    const max = maxDate ? civilDate(maxDate).getTime() : Infinity;
    const [cursor, setCursor] = useState(() => civilDate(value ?? today));
    const monthDate = clampCalendarDate(cursor, min, max);
    const activeTime = monthDate.getTime();
    const first = civilDate(monthDate, monthDate.getFullYear(), monthDate.getMonth(), 1);
    const firstCell = changeDay(first, -weekdayOffset(first, firstWeekday));
    const selectedTime = value ? civilDate(value).getTime() : undefined;
    const todayTime = civilDate(today).getTime();
    const rangeStart = highlightedRange ? civilDate(highlightedRange.start).getTime() : NaN;
    const rangeEnd = highlightedRange ? civilDate(highlightedRange.end).getTime() : NaN;
    const dayRef = useRef<HTMLButtonElement>(null);
    const focusOnCommit = useRef(false);

    useLayoutEffect(() => {
      if (!focusOnCommit.current) return;
      focusOnCommit.current = false;
      dayRef.current?.focus();
    }, [activeTime]);

    function handleKeyboard(event: KeyboardEvent<HTMLDivElement>) {
      onKeyDown?.(event);
      if (event.defaultPrevented || !(event.target instanceof HTMLButtonElement)) return;
      const next = keyboardDate(monthDate, event.key, event.shiftKey, firstWeekday);
      if (!next) return;
      event.preventDefault();
      const clamped = clampCalendarDate(next, min, max);
      if (clamped.getTime() === activeTime) return;
      focusOnCommit.current = true;
      setCursor(clamped);
    }

    const previous = clampCalendarDate(changeMonth(monthDate, -1), min, max);
    const next = clampCalendarDate(changeMonth(monthDate, 1), min, max);

    return (
      <div className="chayns-calendar-date-picker">
        <div className="chayns-calendar-date-picker__summary" data-empty={!value || undefined}>
          <Icon icon="fa-calendar" interactive={false} />
          <span>{value ? labels.formatDate(value) : labels.placeholder}</span>
        </div>
        <div className="chayns-calendar-date-picker__panel">
          <div className="chayns-calendar-date-picker__toolbar">
            <button
              type="button"
              aria-label={labels.previousMonth}
              disabled={isSameMonth(previous, monthDate)}
              onClick={() => setCursor(previous)}
            >
              <Icon icon="fa-chevron-left" />
            </button>
            <span aria-live="polite" aria-atomic="true">
              {labels.formatMonth(monthDate)}
            </span>
            <button
              type="button"
              aria-label={labels.nextMonth}
              disabled={isSameMonth(next, monthDate)}
              onClick={() => setCursor(next)}
            >
              <Icon icon="fa-chevron-right" />
            </button>
          </div>
          <div
            {...gridProps}
            className={['chayns-calendar-date-picker__grid', className].filter(Boolean).join(' ')}
            ref={ref}
            role="grid"
            tabIndex={gridProps.tabIndex ?? -1}
            onKeyDown={handleKeyboard}
          >
            <div className="chayns-calendar-date-picker__weekdays" role="row">
              {CALENDAR_WEEKDAYS.map((day) => {
                const index = (firstWeekday + day) % 7;
                return (
                  <span key={day} role="columnheader" aria-label={labels.weekdays[index]}>
                    {labels.shortWeekdays[index]}
                  </span>
                );
              })}
            </div>
            <div className="chayns-calendar-date-picker__weeks" role="rowgroup">
              {Array.from({ length: 6 }, (_, week) => (
                <div role="row" key={week}>
                  {CALENDAR_WEEKDAYS.map((day) => {
                    const date = changeDay(firstCell, week * 7 + day);
                    const time = date.getTime();
                    const inMonth = isSameMonth(date, monthDate);
                    const inRange = time >= rangeStart && time <= rangeEnd;
                    const range = inRange
                      ? {
                          'data-in-range': '',
                          'data-range-start': time === rangeStart || day === 0 ? '' : undefined,
                          'data-range-end': time === rangeEnd || day === 6 ? '' : undefined,
                        }
                      : {};
                    if (!inMonth)
                      return (
                        <div key={day} role="gridcell" data-outside {...range}>
                          {date.getDate()}
                        </div>
                      );

                    const selected = time === selectedTime;
                    return (
                      <div
                        className="chayns-calendar-date-picker__cell"
                        key={day}
                        role="gridcell"
                        aria-selected={selected}
                        {...range}
                      >
                        <button
                          type="button"
                          aria-label={labels.formatDate(date)}
                          aria-current={time === todayTime ? 'date' : undefined}
                          data-selected={selected || undefined}
                          disabled={time < min || time > max}
                          ref={time === activeTime ? dayRef : undefined}
                          tabIndex={time === activeTime ? 0 : -1}
                          onClick={() => {
                            setCursor(date);
                            onChange(new Date(time));
                          }}
                        >
                          {date.getDate()}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  },
);
CalendarDatePicker.displayName = 'CalendarDatePicker';

export default CalendarDatePicker;
