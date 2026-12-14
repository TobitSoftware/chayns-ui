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
covers it. Week numbers, markers, holiday tone and outside-month selection stay
BLOCKED by CAL-012.
