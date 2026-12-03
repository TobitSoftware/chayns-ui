---
{
  "name": "SectionState",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show empty, loading, error, partial or offline status within a page section."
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
    "Core/SectionState:States"
  ]
}
---
# SectionState

B8 confirms that retry appears only when the consumer supplies an action.
A native div forwards compatible props/ref. The caller supplies localized
heading, supporting text and optional action. Loading renders the existing
decorative Spinner with text and a status role. Other states are notes by
default. The caller may use the established native status/alert role when
the application needs an announcement. No automatic focus change. The
action slot remains in normal tab order. Partial and offline describe
existing content without controlling its visibility.

Bodywork #status, checked 2026-12-03. Empty uses 1px dashed border,
error and loading use border-soft, all have radius 12 and k26/k20 padding.
Loading uses k30 spinner and k14 gap. Empty and error use the k48 circular
inbox and error marks, fs-bodyl, followed by 14px gap. Title fs-body/600
and 5px gap, supporting text fs-meta/1.5. Partial and offline use k20
padding, k10 icon gap and k8 title spacing. Partial uses warning-bg/warning
and offline surface-2/input-border. Text under low-contrast overlays uses
text-3 or text-2. Reduced motion follows Spinner. Verify all five poses and
explicit retry action in Core/SectionState States.
