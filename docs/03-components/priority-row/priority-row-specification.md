---
{
  "name": "PriorityRow",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Display an item with its textual priority, origin and time."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/kommunikation",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/PriorityRow:Priorities"
  ]
}
---
# PriorityRow

C1 and Bodywork #kommunikation define urgency styling. A native list
item forwards compatible li props/ref and belongs in Core List. A native
link appears only when href is supplied. Optional trailing actions sit
outside the link. Caller supplies complete title, origin, occurrence time
and localized priority text. Urgent/important/info use the checked surface
colors and a 3px leading rule. The row gap is k12, padding k12/k14, radius
10, title fs-body and time fs-caption. Existing Badge provides the
pill styling. Formatted time is separate from the machine timestamp.
The row has no independent motion. Native links and action controls
follow tab order, long text can wrap and color is supplemental.
