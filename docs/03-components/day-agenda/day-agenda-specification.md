---
{
  "name": "DayAgenda",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show controlled calendar rows, overlapping events and all-day items."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/#/muster/kalender",
    "../bodywork-implementation-decisions-2026-12-03.md",
    "../../01-decisions/ui-decision-register.md"
  ],
  "checkedOn": "2026-12-28",
  "stories": [
    "Core/DayAgenda:Day",
    "Core/DayAgenda:IconHeader",
    "Core/DayAgenda:MultiDayList"
  ]
}
---
# DayAgenda

C6 confirms grouped overlapping items and a separate all-day section.
The consumer supplies event order, day name, source labels, time text and
optional navigation callbacks. The root div forwards compatible props/ref.
Callers pass chronological groups; overlapping cards share a time row.
Use native navigation buttons, named links when href is supplied and
full visible label/source/time for each event. No locale or timezone
inference and no drag. Bodywork #kalender header k16/k20, divider border-soft,
legend k10/k20, source dots 8px, body k14/k20 and k10 gap. A 42px time
column and k14 gap precede each event group. Event k10/k14 inset, 3px
source stripe and 10px end radius over surface-2. Focus time uses tint
and lock. Suggestions use dashed 1.5px accent and no solid background.
Multiple event columns use the same event geometry and can wrap on narrow
viewports without losing time text. No motion.

## Calendar extension — 2026-12-14

CAL-010 adds optional, backwards-compatible event fields. `onSelect(id)` turns
the title into a native button whose `::after` hit area covers the card; the
focus ring is drawn on that area. `href` keeps precedence and renders the
existing link. `color` overrides the source stripe colour; `location` and the
visible `statusLabel` extend the detail line to `time · location · source ·
status`. `status` and `response` apply the CAL-003 treatments: tentative stripes
of a 12% source tint and `--surface-2` in `--k4` widths, cancelled title
strike-through with `--text-3`, declined `--text-3`, needsAction 1px dashed
border in the source colour with the 3px stripe kept solid. `isRecurring`
shows the Regular `fa-arrows-rotate` icon before the title, named by the
DayAgenda `recurringLabel` prop. A multi-day list stacks DayAgendas without
`previous`/`next`. Storybook `MultiDayList` covers the extension; unit tests
cover link precedence, selection, details, status attributes and colour.

## Header icon — 2026-12-28

CAL-017 adds the optional `icon` prop: a Regular, decorative Icon before
`dayLabel` inside the heading, in the heading's text colour and size, with
`--k10` gap. It is hidden from assistive technology, so the accessible name
stays `dayLabel`. Omitting `sources` (or passing an empty array) removes the
whole legend row including its divider. Together with omitted
`previous`/`next` the header shows only icon and text. No motion.
The Bodywork #kalender URL returned HTTP 404 on 2026-12-28, so the icon has no
checked Bodywork reference. Storybook `IconHeader` and a unit test cover it.
