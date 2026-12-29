---
'@chayns-ui/core': patch
'@chayns-ui/tokens': minor
---

Embedded apps using `scoped.css` now color headings (`h1` to `h6`) with `--accent` and normal text with `--text`, overriding the host's chayns CSS. Headings in `MessageBox`, `NoteCard` and `SetupAssistant` keep `--text`. Font family and size are still inherited.
