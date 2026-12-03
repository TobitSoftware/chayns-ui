---
{
  "name": "TeamTalkThread",
  "package": "@chayns-ui/business",
  "category": "Business",
  "status": "implemented",
  "useWhen": [
    "Show the object conversation with controlled paging, new entries and reactions."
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
    "Business/TeamTalkThread:NewsAndReactions"
  ]
}
---
# TeamTalkThread

C4 confirms newest-first stable entries. The application owns insertion
and paging. It supplies a localized pending-count message and explicit
reveal action for pending comments, then adds confirmed records without
moving focus. The same id persists when an entry is revoked. Revoked
display uses a text-only replacement supplied by the adapter. Reaction
requests carry the object, entry and reaction ids plus proposed selection.
The adapter supplies current picked state, counts and permissions.
An optional composer slot may hold a configured TeamTalkInput with its
existing controlled draft and mention contract. Native root and ref are a
Core Card. Core List, ConversationEntry, ReactionChip, Button and Banner
provide all visible UI. No Dialog or Drawer is required for this embedded
thread. Accessibility tests cover new entries, retained focus, paging,
AI source marker, disabled reactions and revoked content.
