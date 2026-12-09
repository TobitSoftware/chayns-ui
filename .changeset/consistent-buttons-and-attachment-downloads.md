---
"@chayns-ui/core": minor
"@chayns-ui/business": minor
---

Replace Attachment's `downloadUrl` with `onDownload: () => void`, including attachment items in MessageComposer and SideKickInput. Applications now own download handling. The optional download action is a native ghost IconButton with `disableHoverLift`; `downloadLabel` remains required when the callback is provided.

**Migration required:** replace each attachment's `downloadUrl` with an `onDownload` callback that performs the application's download flow.

Remove hover lift and decorative hover shadows from ghost Button, IconButton and both SplitButton controls while preserving color/icon feedback, press scaling and keyboard focus rings.

Match every Button, IconButton and SplitButton variant to its corresponding ghost variant's height and width for identical content and density. Compensate outline borders within those dimensions instead of enlarging the controls.
