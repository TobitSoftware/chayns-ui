---
{
  "name": "KnowledgeNotes",
  "package": "@chayns-ui/business",
  "category": "Business",
  "status": "implemented",
  "useWhen": [
    "Compose linked Markdown notes, explicit document approvals and search results."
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
    "Business/KnowledgeNotes:Conflict",
    "Business/KnowledgeNotes:ReviewDocument"
  ]
}
---
# KnowledgeNotes

C8 confirms Markdown revisions and application-controlled persistence.
The note remains editable on a save conflict. The adapter receives id,
last revision and Markdown on a save request. Context links are native
anchors. Permission-aware callbacks cover dictation, attachments and
summary generation. Generated documents remain separate and editable
before acceptance. Sharing requires accepted state and a separate explicit
user action. The service controls destination permissions and revision
validation. Search text and results are controlled by the consumer and
links remain native. Text, source attribution and search labels are
localized by the adapter. Core NoteCard, TextArea, List, Card, Tag,
ApprovalCard, SectionState and Button supply presentation.
