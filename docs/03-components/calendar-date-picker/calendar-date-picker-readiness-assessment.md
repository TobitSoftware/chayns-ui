# CalendarDatePicker readiness

**READY — 2026-12-03.** A1, A2 and PICKER-013 close inline and weekday
configuration. This scope uses existing date semantics and tokens. Bodywork
#picker and .dp-grid were checked for empty and selected summary, the current,
selected, ordinary and adjacent days, month navigation, geometry, hover motion
and narrow layout. Bounds, focus, keyboard, reduced motion, names and the
native grid/ref contract are fixed in the specification. Core/CalendarDatePicker
DateSelection and SundayFirst verify selection, localization, week-start and
bounds. No blocking design review for this inline scope.

**READY — 2026-12-14, highlighted range.** CAL-011 takes the band from Bodywork
`#/muster/kalender` `.calw-strip`, checked 2026-12-14. Storybook `WeekRange`
covers it. Markers, holiday tone and outside-month selection stay
BLOCKED by CAL-012.

## CAL-016 · READY · 2026-12-18

The requested interval behavior follows the CalendarType.Interval selection
branch in chayns-components. Reuse the Bodywork #picker states checked on
2026-12-03 and the #/muster/kalender .calw-strip mapping checked on 2026-12-14.
The specification fixes selection, summary, naming, keyboard, bounds, native
props and motion. RangeSelection, WeekRange and DateSelection cover these
contracts in Chromium and WebKit. CAL-012 remains outside scope. No pending
design review for the interval itself.

## CAL-018 · READY · 2026-12-29

The user confirmed caller-supplied week numbers and their appearance without a
divider. Bodywork returned HTTP 404 on 2026-12-29, so the existing weekday
heading tokens apply. The specification fixes API, naming, semantics, geometry
and keyboard scope. No new states or motion. WeekNumbers covers the year change.
No pending design review for this scope.
