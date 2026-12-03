---
{
  "name": "NoteCard",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Display a note and its contextual links with optional note actions."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/notizen",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/NoteCard:Note"
  ]
}
---
# NoteCard

C8 and Bodywork #notizen establish the presentational note card, native
div props/ref, resolved heading and context/notes/foot actions. The
localized heading uses the existing heading contract. Native links,
controls and children retain keyboard order. Bodywork uses 16px card
radius, border, k18/k22/k10 header, fs-bodyl/700 note title, k6 context
gap, k4/k22/k18 body, fs-body/1.65 text, and a k12/k22 foot with k10 gap
and border-soft. The card adds no loading behavior or motion. Text wraps.
