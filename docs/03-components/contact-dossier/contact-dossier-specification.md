---
{
  "name": "ContactDossier",
  "package": "@chayns-ui/business",
  "category": "Business",
  "status": "implemented",
  "useWhen": [
    "Present a canonical contact and its data through a typed adapter."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/kontakte",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Business/ContactDossier:Contact",
    "Business/ContactDossier:SingleChannel"
  ]
}
---
# ContactDossier

C5 confirms adapter ownership of resolved identity, permissions,
trend samples, numeric scale, prose and provenance. The native root and
focus contract come from Core ContactProfile. Identity edits, field edits
and navigation are never invoked without explicit user activation.
An optional field edit callback receives the stable field id. The
adapter exposes provenance on machine and user fields as supplied.
The application handles routing, data refresh, and edit forms.
ContactProfile, RelationshipTrend, List, Card, Button and SectionState
provide the visual compounds. The empty history and missing trend use
the existing section empty state. A short accessible trend description
and per-value labels complement the decorative plot. View and edit
rights are tested independently.
