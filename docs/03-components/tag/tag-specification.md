---
{
  "name": "Tag",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show a small label with an optional remove action."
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
    "Core/Tag:Tags"
  ]
}
---
# Tag

B7 confirms ordinary text or an optional native remove action. A span forwards
compatible props/ref. The app supplies the visible text and the localized
accessible name for removal. A click is a request to the app. It may keep or
remove the tag. When removal will unmount the focused button, the consumer
moves focus to the next tag or relevant entry control. No implicit state,
system text or keyboard shortcuts. Bodywork .badge-tag checked 2026-12-03.
Use 3px/9px padding, k5 gap, radius 6, fs-micro/600, surface-alt and text-2.
The remove target is at least 24px and visible with keyboard focus.
No tag movement. Core/Tag Tags shows static and removable values.
