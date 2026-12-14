# CalendarTimeGrid readiness

**READY — 2026-12-14** (CAL-015 confirmed). The user answered the gate questions on 2026-12-14
(CAL-001 to CAL-009). Bodywork `#/muster/kalender` `.calw` was checked on
2026-12-14 at its new path `/Bodywork/Designsystem/`; it defines geometry,
tokens, event tint, short events and side-by-side overlap. The user's Tobit.One
screenshot of 2026-12-14 is the confirmed reference for the all-day row, today
emphasis, recurrence icon and now line. axe found AA contrast gaps for `--muted` header text and `--accent` date text in dark mode; both use existing Bodywork/CalendarDatePicker treatments instead (`--text-3`, accent circle). The screenshot is not stored because it
shows real meetings. Status treatments come from the request and were accepted
by the user (CAL-003). Keyboard model: native buttons in reading order (CAL-004).
No design-review point remains within this scope. Slot selection (`onSelectSlot`)
and CalendarMonthGrid are excluded.

Storybook evidence: `Core/CalendarTimeGrid` Week, WorkWeek, Day and EmptyWeek.
Browser, screenreader and visual checks remain required before release.
