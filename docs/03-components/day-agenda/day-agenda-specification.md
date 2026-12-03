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
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/kalender",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/DayAgenda:Day"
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
