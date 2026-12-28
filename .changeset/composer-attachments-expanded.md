---
'@chayns-ui/core': patch
---

MessageComposer with the `oneLine` layout now switches to its multiline arrangement as soon as attachments are present, so the surface uses the 24px radius instead of the pill shape. It returns to the compact arrangement when the last attachment is removed and the text fits on one line.
