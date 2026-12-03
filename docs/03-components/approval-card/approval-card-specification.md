---
{
  "name": "ApprovalCard",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Present a controlled approval request and its current status."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/ki-sidekick",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/ApprovalCard:States"
  ]
}
---
# ApprovalCard

C3 and the Bodywork Tool-Call card establish the five visual states.
The native div forwards compatible props/ref. The caller supplies localized
title, origin, details, status and action content. The compact visible
status is announced politely when it changes. A transition does not move
focus unless a focused action disappears, in which case the existing
status node takes focus. Controls remain native and callbacks are
supplied as action slots. The body and labels wrap at narrow widths.
Proposed and running use accent border/surface, successful success and
success-bg, failed danger and danger-bg, rejected border and surface-2.
The 1.5px border, 12px radius, k14/k16 padding, k10 header gap, k36 icon
tile and k10 geometry come from Bodywork. Details use surface-alt,
k10/k12 and 8px radius. The actions wrap with k8. Status text identifies
the state independently of color. Surface and border transition using
dur-micro/ease-enter, disabled with reduced motion. The existing
decorative Spinner respects reduced motion.
