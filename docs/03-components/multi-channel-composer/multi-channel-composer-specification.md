---
{
  "name": "MultiChannelComposer",
  "package": "@chayns-ui/business",
  "category": "Business",
  "status": "implemented",
  "useWhen": [
    "Compose a draft for one or more channels from a typed application adapter."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/composer",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Business/MultiChannelComposer:PartialDelivery",
    "Business/MultiChannelComposer:EmailDraft",
    "Business/MultiChannelComposer:ChatReply"
  ]
}
---
# MultiChannelComposer

C2 confirms an adapter controlling recipients, lookup, fields, attachment
records, draft revision, autosave status, proposal, permissions and
delivery outcome per channel. Draft changes propose a copy of the edited
draft, preserving its id and revision for persistence. The adapter may
autosave and updates the reported result. A conflict stays visible and
the local fields remain editable until it is resolved. A reply is restricted
to its original channel. The subject appears if a selected recipient is email
capable. Removing the last email recipient hides the field without mutating
its saved value. Proposals remain separate until explicitly accepted.
Discard is delegated through a confirmed application action. An explicit
Send proposes all distinct eligible channels; retry proposes only failed
channels. Pending and delivery result updates are controlled. Scope is
native receipt, subject, textarea, attachment and action composition.
The app provides accessible names, copy, confirmations and channel
persistence. Core ComposerFrame, SearchBox, TextField, TextArea, Tag,
ApprovalCard, List, SectionState and Button supply presentation.
