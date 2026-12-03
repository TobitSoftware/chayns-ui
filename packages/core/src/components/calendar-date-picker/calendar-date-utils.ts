export function civilDate(
  date: Date,
  year = date.getFullYear(),
  month = date.getMonth(),
  day = date.getDate(),
) {
  const local = new Date(date);
  local.setHours(0, 0, 0, 0);
  local.setFullYear(year, month, day);
  return local;
}

export function changeMonth(date: Date, delta: number) {
  const start = civilDate(date, date.getFullYear(), date.getMonth() + delta, 1);
  const last = civilDate(start, start.getFullYear(), start.getMonth() + 1, 0);
  return civilDate(
    start,
    start.getFullYear(),
    start.getMonth(),
    Math.min(date.getDate(), last.getDate()),
  );
}

export function changeDay(date: Date, delta: number) {
  return civilDate(date, date.getFullYear(), date.getMonth(), date.getDate() + delta);
}

export function weekdayOffset(date: Date, firstWeekday: number) {
  return (date.getDay() + 7 - firstWeekday) % 7;
}

export function isSameMonth(first: Date, second: Date) {
  return first.getFullYear() === second.getFullYear() && first.getMonth() === second.getMonth();
}

export function clampCalendarDate(date: Date, min: number, max: number) {
  return new Date(Math.min(max, Math.max(min, date.getTime())));
}

export function keyboardDate(date: Date, key: string, shift: boolean, firstWeekday: number) {
  const offset = weekdayOffset(date, firstWeekday);
  switch (key) {
    case 'ArrowLeft':
      return changeDay(date, -1);
    case 'ArrowRight':
      return changeDay(date, 1);
    case 'ArrowUp':
      return changeDay(date, -7);
    case 'ArrowDown':
      return changeDay(date, 7);
    case 'Home':
      return changeDay(date, -offset);
    case 'End':
      return changeDay(date, 6 - offset);
    case 'PageUp':
      return changeMonth(date, shift ? -12 : -1);
    case 'PageDown':
      return changeMonth(date, shift ? 12 : 1);
    default:
      return null;
  }
}
