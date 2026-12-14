---
{
  "name": "CalendarDatePicker",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": ["Select a date from an inline month grid."],
  "doNotUseWhen": ["Use DateTimePicker for time, combined date/time, or wheel selection."],
  "alternatives": ["DateTimePicker"],
  "combinations": ["Card"],
  "sourceReferences": ["https://tappqa.tobit.com/Bodywork/Designsystem/#/komponenten/picker", "../bodywork-implementation-decisions-2026-12-03.md"],
  "checkedOn": "2026-12-14",
  "stories": ["Core/CalendarDatePicker:DateSelection", "Core/CalendarDatePicker:SundayFirst", "Core/CalendarDatePicker:WeekRange"]
}
---
# CalendarDatePicker

A1, A2 and PICKER-013 confirm the inline, single-date Gregorian picker. Bodywork
shows a selected-date display and a six-row month grid. The primary control is
the grid. Compatible native div properties and the ref target that grid.
Its name comes from the caller's localized label. The consumer controls
`value`, receives a new local date at midnight through `onChange`, and
supplies `today`, date bounds, the first weekday and display/accessible
formatters. Monday and Sunday use the same seven-value weekday configuration.
Use local civil date comparisons. No timezone is inferred from language.
The selected date, today and month navigation are independent. Changing the
displayed month alone does not select a date. Outside-month filler cells show
their day number and do not accept focus or selection.

The month heading announces month changes politely. Adjacent navigation has
native buttons and localized labels. The grid uses native buttons in ARIA
grid cells, with one day in the Tab sequence. Left/Right moves by a day,
Up/Down by a week, Home/End to the week bounds, Page Up/Down by a month and
Shift+Page Up/Down by a year. Keyboard navigation clamps to date bounds and
preserves the day where possible. Enter/Space selects the focused in-month
date. Selected and current dates use aria-selected and aria-current,
respectively. The focus ring is separate from the current-day ring. No focus
movement on first mount or from changing a value supplied by the consumer.
External value changes update the selection marker. Browsed month remains
under calendar navigation. Consumer grid key handlers run natively and can
prevent the internal navigation via preventDefault.

Bodywork #picker inline demo and .dp-grid. The summary uses a calendar
icon with k10 gap, input-py/input-px, 1.5px input-border, 10px radius,
fs-body and k16 bottom spacing. Grid surface, border and 16px constant
radius. Heading insets k16/k14/k10. Nav buttons k32, radius 8,
surface-2, border and fs-caption. Column headers fs-caption, k5 vertical
padding with k4/k14 row insets. Day cells use k8 horizontal and k14 bottom
grid insets, k3 vertical cell padding, k36 day buttons, radius 10 and
fs-body. Today has a 2px inset accent ring. Selection uses accent/on-accent.
Interactive small targets retain at least 24px, keyboard focus stays visible
in forced colors, and readable weekday text uses text-3. Hover transitions
are dur-micro/ease-enter and turn off with reduced motion.

Use the keyboard and pointer against the selected, current, outside month,
disabled, week-start and month-boundary Storybook states. Check density,
zoom, localized month/day names, native forwarding and year rollover.

`highlightedRange` (CAL-011, 2026-12-14) marks inclusive local dates, for
example the week shown in a CalendarTimeGrid, with the Bodywork `.calw-strip`
band: `--surface-alt` behind the day buttons with pill-shaped ends at the range
and row boundaries. It is visual only and changes neither selection, focus nor
keyboard behaviour. Week numbers, event markers, a holiday tone and selectable
outside-month days are in DESIGN REVIEW (CAL-012).
