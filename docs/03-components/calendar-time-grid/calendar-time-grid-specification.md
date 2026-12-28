---
{
  "name": "CalendarTimeGrid",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show one or more consecutive days as an hour grid: day, work week or week view."
  ],
  "doNotUseWhen": [
    "Show a month overview; CalendarMonthGrid is not specified yet (CAL-013).",
    "List events chronologically without a time scale; use DayAgenda."
  ],
  "alternatives": ["DayAgenda"],
  "combinations": ["CalendarDatePicker", "Button", "SegmentedControl"],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/#/muster/kalender",
    "../../01-decisions/ui-decision-register.md"
  ],
  "checkedOn": "2026-12-14",
  "stories": [
    "Core/CalendarTimeGrid:Week",
    "Core/CalendarTimeGrid:WorkWeek",
    "Core/CalendarTimeGrid:Day",
    "Core/CalendarTimeGrid:EmptyWeek"
  ]
}
---
# CalendarTimeGrid

CAL-001 to CAL-009 in the UI Decision Register define this component.

## Responsibility and API

The consumer supplies consecutive local `days` (one for a day view, five for a
work week, seven for a week), `events`, the current local `now`, the localized
`weekLabel` ("KW 51", "W51") and all labels and formatters. The component does
not compute week numbers, locales or time zones (CAL-005). It renders events of
the visible days only and owns no data loading.

`CalendarGridEvent` has `id`, `title`, local `start` and `end`, `allDay`,
`location`, `isRecurring`, `color`, `status` (`confirmed`, `tentative`,
`cancelled`) and `response` (`none`, `organizer`, `accepted`, `tentative`,
`declined`, `needsAction`). Exported enums: `CalendarEventStatuses`,
`CalendarEventResponses`. All-day `end` is exclusive. Timed events crossing
midnight are clipped per day and placed by local wall-clock time, so DST days
keep 24 rows. Timed events of at least 24 hours join the all-day row (C6).

The root is a `div` with `role="group"` and a required localized `aria-label`;
it forwards compatible native props and the ref. `onSelect` and `children` are
omitted. `onSelectEvent(id)` is required; `selectedEventId` is controlled.
`scrollToHour` (default 8) sets the initial scroll position on mount and when it
changes (CAL-006). Empty-slot selection is not part of this scope (CAL-004).

## Layout and geometry

Bodywork `#/muster/kalender` `.calw`, checked 2026-12-14: a 52u hour column and
day columns of equal width; 48u per hour; 56u headers with `--k6`/`--k6`/`--k8`
padding, weekday `--fs-micro`, date `--fs-bodyl` 500; `--border`
column and header borders; `--border-soft` hour lines; hour labels `--fs-meta`
500 `--text-2`, lifted by 0.6em; root `--surface`, 1px `--border`, 10px radius,
`--shadow-card`. Hour 0 has no label because it is the top edge. Bodywork
draws the week label and weekday in `--muted`, which is 3.95:1 on `--surface`;
as in CalendarDatePicker they use `--text-3` to meet WCAG 2.2 AA (axe, 2026-12-14).

The grid owns vertical scrolling over 0–24h. The header row and all-day row are
sticky. The all-day row (from the user's screenshot) appears only when the
visible days have all-day events; multi-day events span their days in lanes.
As in the screenshot it has no visible label; `labels.allDay` names the row's
group for assistive technology. The body starts with Bodywork's `--k10` gap
above 00:00, so the label of `scrollToHour` stays visible below the header.

Events: 2px inline-start border in the event colour, 12% `color-mix` tint over
`--surface`, 6px radius, `--fs-caption`, line-height 1.5, `--k4`/`--k6`
padding, 2px outer insets, minimum 18u. The title line holds the recurrence icon
(Regular `fa-arrows-rotate`, informative) and the title with ellipsis. The
detail line shows `formatTimeRange · location` (CAL-007). Events of at most 30
minutes are single-line. Content never paints outside its event: the clipping is
`!important` because the unlayered chayns base CSS sets `overflow: visible` on
buttons, which would otherwise win over the component layer. Overlapping events form clusters with equal columns
(CAL-008). Colour is free and falls back to `--muted` (CAL-002).

Today's date uses the Bodywork `.calw-date.is-today` treatment: a 32u `--accent` circle (pill for wider dates) with `--on-accent` text. Plain `--accent` text, as in the screenshot, fails AA contrast in the dark theme. On today's column a 2px `--danger` now line is
drawn and the hour scale shows `formatNow(now)` in a `--danger` pill with
`--on-accent` text (CAL-009). The component runs no timer.

## States

CAL-003: tentative (status or own response) uses diagonal stripes of the tint
and `--surface` in `--k4` widths; cancelled strikes the title with `--text-3`;
declined uses `--text-3`; needsAction adds a 1px dashed border in the event
colour. The selected event has `aria-current="true"` and a 24% tint. No hover
change is specified; the pointer cursor indicates the action.

## Accessibility

Events are native buttons whose `aria-label` comes from `eventAriaLabel`, which
must include title, time, location and status. Tab order follows reading order:
all-day events, then each day by start time. Enter, Space and click select.
The all-day row is a group named `labels.allDay`; day columns are groups named by their headers; today's header has
`aria-current="date"`. Hour labels and the now line are hidden from assistive
technology; the now pill is visual only. The scroll region is focusable so the
scale can be scrolled with the keyboard. Focus uses a `--focus-ring-size`
outline drawn inside the event. The scroll region's `scroll-padding` follows the
sticky header height, so focused events are not obscured (WCAG 2.4.11).
Events shorter than 24px rely on the WCAG 2.5.8 essential exception because
their height encodes duration (CAL-015). Forced colors use system colours for borders, the now line and pill.
Status never depends on colour alone. There is no motion, so Reduced Motion
needs no handling. Text uses token sizes and scales with density and zoom.

## Verification

Unit tests cover overlap columns, midnight clipping, all-day lanes, labels,
reading order, selection and omission of the now line and all-day row. Stories
cover the week, work week, day and an empty week in light and dark theme via the
Storybook toolbar. Browser keyboard, screenreader and visual review remain
required before release.
