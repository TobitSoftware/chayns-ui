# DayAgenda readiness

**READY — 2026-12-03.** C6 and the #kalender reference checked 2026-12-03 fix event styles, heading, source legend, overlap placement and focus protection. Core/DayAgenda Day covers all-day, overlap and event kinds.

**READY — 2026-12-14, calendar extension** (CAL-015 confirmed). The user chose extending DayAgenda for
the list view (CAL-010) and accepted the status treatments (CAL-003). The
changes are optional props; existing output is unchanged. Storybook
`MultiDayList` covers selection, colour, statuses and recurrence.

**READY — 2026-12-28, header icon** (CAL-017). The user requested a header with
only icon and text and no source legend. The `icon` prop is optional; existing
output is unchanged. Bodywork was unreachable (HTTP 404); the icon reuses the
heading's colour and size and existing tokens. Storybook `IconHeader` covers it.
