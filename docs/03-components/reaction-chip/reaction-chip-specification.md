---
{
  "name": "ReactionChip",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Toggle one reaction and display its localized count."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/komponenten/status",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/ReactionChip:Controlled"
  ]
}
---
# ReactionChip

B7 confirms a controlled reaction. The native button owns type and
aria-pressed. All other compatible button props/ref pass through. The
consumer supplies the emoji, count label, accessible action name and pressed
state. Native pointer, Enter and Space activate onClick without an internal
state update. The consumer may update optimistically. Disabled is native.
Bodywork .badge-chip and TeamTalk reactions checked 2026-12-03. k6 gap,
k5/k12 padding, pill radius, fs-meta/500, surface-alt and accent. The
selected state uses accent and on-accent, and exposes aria-pressed. The
visible focus ring and 24px minimum target apply at all densities. No
layout animation. Core/ReactionChip Controlled covers selection and counts.
