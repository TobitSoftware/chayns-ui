---
'@chayns-ui/core': patch
---

Preserve rapid typing in RichTextEditor and MessageComposer and keep dictation active across consecutive speech recognition results. An earlier controlled value could overwrite a new character, reset the caret and undo history, or interrupt dictation.
