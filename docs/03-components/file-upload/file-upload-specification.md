---
{
  "name": "FileUpload",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Select files or propose dropped files for an application-owned upload."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/komponenten/picker",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/FileUpload:UploadStates",
    "Core/FileUpload:SelectFiles"
  ]
}
---
# FileUpload

B3 confirms that the control proposes files only. The visible native button
opens the native file chooser. The input receives compatible native props and
ref. The control owns type, value and change wiring; accept is advisory.
Clear the input after each selection so the same file can be selected again.
The drop zone accepts operating-system Files, cancels navigation, and never
submits automatically. Disabled blocks both paths. Single selection limits
both input and drop to one file. Multiple selection forwards all files.
Consumer-provided descriptions and stable ids identify files and states.
The consumer filters formats and limits, persists files and owns upload,
progress, cancel, removal and retry. Each row has an optional action slot.
Status text is visible and app-provided. Use a consumer live message for
important state changes without forcing every progress tick into the live
region. Tab follows the native visible button and supplied row actions.
The consumer localizes the chooser and instructions.

Bodywork #picker File Upload, checked 2026-12-03. 2px dashed input-border,
12px radius, k26/k20 padding, k14 separation, k44 icon on surface-alt and
k12 gap below, heading fs-body/500, text-3 conditions at fs-caption, outline
choose action with Regular folder icon, k8 gap, effective btn-py/btn-px padding and 1.5px border. Bodywork’s button rule wins over the authored k9/k18 values. The localized optional separator uses fs-meta and k14 bottom spacing. Drag-active changes border and background using the Bodywork
accent and tint, dur-micro/ease-enter. Rows use k8 gap, k12 internal gap,
k10/k12 padding and radius 10. Standard rows use surface-2/border-soft,
error uses danger-bg/danger and on-danger for readable description text. Interrupted, error and uploading icons match
the reference. Reduced motion disables border/background transitions.
