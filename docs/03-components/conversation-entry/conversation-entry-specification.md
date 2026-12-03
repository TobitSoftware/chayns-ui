---
{
  "name": "ConversationEntry",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Display a conversation entry, author, significance and reactions."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/teamtalk",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/ConversationEntry:ThreadEntries"
  ]
}
---
# ConversationEntry

C4 confirms distinguishable human, AI and revoked entries. The native
li forwards compatible props/ref and belongs in Core List. The app supplies
localized names, body, origin tag, time and actions. React components for
mentions and reactions compose independently without interactive nesting.
Revocation keeps the entry but suppresses old body and unavailable actions.
Putting new records into the list does not move focus. Bodywork #teamtalk
Chat gives the body surface-alt, radius 10, k12/k14 padding, text-2 and fs-body.
Reactions wrap with k8. Avatar and origin marker stay outside the message
body. Header time uses fs-caption/text-3. Reduced motion is static.
