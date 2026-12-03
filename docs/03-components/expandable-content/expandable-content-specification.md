---
{
  "name": "ExpandableContent",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show a short preview with an optional full version."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/komponenten/karten",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/ExpandableContent:Preview"
  ]
}
---
# ExpandableContent

B4 confirms a consumer-provided preview, full content and localized action labels.
A native div forwards compatible props/ref. One ghost button controls the full
content by id and aria-expanded. The abbreviated text is a separate paragraph
with the Bodywork three-line clamp, fs-body, text-2 and 1.6 line height. Expanded
content replaces the preview. Only one version is in the accessibility tree.
Native Tab reaches the toggle and any expanded controls in document order.
Only the button toggles. Closing keeps focus on its trigger. The arrow rotates
180 degrees with dur-spring/spring-default. Reduced motion snaps. The p has
10px bottom margin as shown in Bodywork #karten; the button uses the standard
ghost styles. Bodywork contains a long text example. The full slot may contain
localized paragraphs and links. Align with the native disclosure contract.
