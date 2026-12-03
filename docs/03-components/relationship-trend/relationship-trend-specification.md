---
{
  "name": "RelationshipTrend",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show an ordered relationship history as proportional bars with an accessible text equivalent."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/kontakte",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/RelationshipTrend:WeeklyTrend"
  ]
}
---
# RelationshipTrend

C5 defines the consumer-owned scale, labels and descriptions. The
native root div forwards props/ref. Bars are decorative. A complete
localized prose summary and value list expose equivalent data to assistive
technology. The component has no control or focus behavior. Bodywork uses
a 64px plot, k5 gap, k10 bottom inset, radius 4, most recent two accent,
previous two accent-400 and older surface-alt. Header fs-meta, trend
fs-caption, boundary labels fs-micro, padding k22 and panel radius 16.
Increasing trend uses the reference arrow and an accessible success
foreground. The decreasing variant can be expressed in its text label.
No animation. Core/RelationshipTrend WeeklyTrend includes a locale and
ordered values.
