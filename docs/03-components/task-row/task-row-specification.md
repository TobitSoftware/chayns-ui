---
{
  "name": "TaskRow",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Present a task, completion control and its due date within a list."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/aufgaben",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/TaskRow:Tasks"
  ]
}
---
# TaskRow

C7 confirms presentational task rows with a separate native completion
checkbox and optional source anchor. The li forwards compatible native
props/ref and uses the existing List semantics. The consumer controls
completion and permission as well as assignee, time and localized task
labels. State-tone conveys color with a matching text label. The source
link never toggles the checkbox. The focus remains on the original control
while a controlled task changes state. The body and labels wrap at narrow
widths. Bodywork #aufgaben uses k12 gap and k12/k20 row insets,
border-soft dividers, 8px priority dot, k20 checkbox, fs-body/500 task
text, fs-caption due label and k28 avatar. Completed has a struck title
and muted text with preserved contrast. No unrelated layout motion.
