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
      mode,
      value,
      today,
      labels,
      firstWeekday,
      minDate,
      maxDate,
      highlightedRange,
      formatWeekNumber,
      onChange,
      onKeyDown,
      className,
      ...gridProps
    },
    ref,
  ) {
    const start = mode === 'range' ? value?.start : value;
    const end = mode === 'range' ? value?.end : undefined;
    const min = minDate ? civilDate(minDate).getTime() : -Infinity;
    const max = maxDate ? civilDate(maxDate).getTime() : Infinity;
    const [cursor, setCursor] = useState(() => civilDate(start ?? today));
    const monthDate = clampCalendarDate(cursor, min, max);
    const activeTime = monthDate.getTime();
    const first = civilDate(monthDate, monthDate.getFullYear(), monthDate.getMonth(), 1);
    const firstCell = changeDay(first, -weekdayOffset(first, firstWeekday));
    const selectedTime = start ? civilDate(start).getTime() : NaN;
    const endTime = end ? civilDate(end).getTime() : NaN;
    const todayTime = civilDate(today).getTime();
    const rangeStart = highlightedRange
      ? civilDate(highlightedRange.start).getTime()
      : selectedTime;
    const rangeEnd = highlightedRange ? civilDate(highlightedRange.end).getTime() : endTime;
    const dayRef = useRef<HTMLButtonElement>(null);
    const focusOnCommit = useRef(false);

    useLayoutEffect(() => {
      if (!focusOnCommit.current) return;
      focusOnCommit.current = false;
      dayRef.current?.focus();
    }, [activeTime]);

    function selectDay(date: Date) {
      setCursor(date);
      if (mode !== 'range') {
        onChange(new Date(date));
        return;
      }

      if (start && !end && selectedTime >= min && selectedTime <= date.getTime()) {
        onChange({ start: new Date(selectedTime), end: new Date(date) });
      } else {
        onChange({ start: new Date(date) });
      }
    }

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
          <span
            aria-live={mode === 'range' ? 'polite' : undefined}
            aria-atomic={mode === 'range' || undefined}
          >
            {start ? labels.formatDate(start) : labels.placeholder}
            {end && ` – ${labels.formatDate(end)}`}
          </span>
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
            className={[
              'chayns-calendar-date-picker__grid',
              formatWeekNumber && 'chayns-calendar-date-picker__grid--week-numbers',
              className,
            ]
              .filter(Boolean)
              .join(' ')}
            ref={ref}
            role="grid"
            aria-multiselectable={mode === 'range' ? true : gridProps['aria-multiselectable']}
            tabIndex={gridProps.tabIndex ?? -1}
            onKeyDown={handleKeyboard}
          >
            <div className="chayns-calendar-date-picker__weekdays" role="row">
              {formatWeekNumber && (
                <span role="columnheader" aria-label={labels.weekNumber}>
                  {labels.shortWeekNumber}
                </span>
              )}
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
                  {formatWeekNumber && (
                    <div role="rowheader">{formatWeekNumber(changeDay(firstCell, week * 7))}</div>
                  )}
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

                    const selected = time === selectedTime || time === endTime;
                    return (
                      <div
                        className="chayns-calendar-date-picker__cell"
                        key={day}
                        role="gridcell"
                        aria-selected={selected || (mode === 'range' && inRange)}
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
                          onClick={() => selectDay(date)}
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
