---
{
  "name": "Timeline",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show a chronological activity history for one object."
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
    "Core/Timeline:Activity"
  ]
}
---
# Timeline

B4 confirms navigable source and actor links supplied by the consumer.
Timeline is an ordered list with compatible native props and ref. The app
orders items, supplies a stable id, fully localized content including the
optional actor link, machine-readable datetime, time label, decorative icon,
optional source link and semantic tone. Time uses native time and links are
native anchors. The timeline adds no controls or keyboard behavior. Access
to the source is conveyed by a localized link name and does not rely on color.

Bodywork #karten Timeline. k14 horizontal gap, k22 between items, k32 circle,
2px surface outline, fs-meta icon, 2px border-colored line with k4 top spacing
and k16 minimum. Main content uses fs-body/1.5 with k5 top inset. Time uses
fs-caption, text-3 for contrast and fixed 3px gap. Tones match surface-alt
and accent, success-bg and success, warning-bg and warning. No motion.
Allow long entries and text zoom. The connector is decorative.
