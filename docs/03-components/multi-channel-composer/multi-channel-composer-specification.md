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
    "https://tappqa.tobit.com/Bodywork/Designsystem/#/muster/composer",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Business/MultiChannelComposer:PartialDelivery",
    "Business/MultiChannelComposer:EmailDraft",
    "Business/MultiChannelComposer:ChatReply",
    "Business/MultiChannelComposer:MarkdownContent",
    "Business/MultiChannelComposer:HtmlContent"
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
to its original channel. The subject is always visible, with or without
recipients and for every channel, in both the original and the addressing
layout (COMPOSER-008). Recipient changes never mutate its saved value. Proposals remain separate until explicitly accepted.
Discard is delegated through a confirmed application action. An explicit
Send proposes all distinct eligible channels; retry proposes only failed
channels. Pending and delivery result updates are controlled. Scope is
native receipt, subject, textarea, attachment and action composition.
The app provides accessible names, copy, confirmations and channel
persistence. Core ComposerFrame, SearchBox, TextField, TextArea, Tag,
ApprovalCard, List, SectionState and Button supply presentation.

## Address rows extension (2026-12-15)

The optional `addressing` adapter enables separate An, Cc and Bcc rows; absent
it, the original adapter, presentation and draft remain unchanged. The original
`draft.recipients` represents An; `draft.cc` and `draft.bcc` represent the
other lists. The application supplies a nonempty stable `personId` on each
recipient and a channel icon and `#RRGGBB` color. Duplicate person IDs in the
draft are invalid and reported; suggestions already selected in any row are
excluded. Each row has an independent controlled query, suggestions and change
callback. Reply-channel filtering applies to all rows. All rows contribute
equally to the distinct delivery channel IDs.

Cc/Bcc use native toggle buttons. Initial visibility follows whether their
draft list is populated; an empty list starts hidden. The buttons remain available
for every channel. Toggling open retains focus on the button; toggling closed
proposes removing that row's recipients without modifying other draft fields.
External additions make the relevant row visible. The application owns the
controlled draft and persists these changes. The subject row stays
visible and retains its saved value regardless of the selected recipients. The application supplies all row
labels, placeholders and remove labels in the current language.

Core `ComposerAddressFields` lays out SearchBox controls and the subject field;
native combobox semantics, portal, keyboard behavior and remove buttons remain
owned by SearchBox. Buttons expose `aria-pressed` and the input label is explicit.
Rows wrap and maintain visible focus. The reference chip colors are decorative;
the textual channel label remains in accessible option and removal names.
Application colors are checked centrally at 3:1 against the actual opaque chip
surface. The icon initially uses `--text-2` and switches to the supplied color
only after validation. If it fails, it keeps the system color. Invalid colors or
unsupported opaque surface colors are reported, not silently accepted. Theme
class/style changes and color-scheme changes trigger remeasurement; forced colors
remain under browser control. See the readiness assessment for evidence and the
deferred package engine limitation.

## Composed message content (2026-12-15)

The optional `children` slot replaces only the default controlled TextArea. Without
children, the existing TextArea and its `draft.body` update behavior are unchanged.
The application selects and labels its editor, owns its value and format, and
updates `draft.body` through `changeDraft` when the editor changes; the composer
does not convert Markdown or HTML. Proposal, attachment, status and footer behavior
remain unchanged. The slot may contain MarkdownEditor, HtmlEmailEditor or another
appropriate accessible control. It is rendered in a padding-free ComposerFrame
content slot with no imposed editor height. Other body content retains its padding.
The footer has no background as requested by the user. Bodywork's editor reference was checked via the user-provided HTML
and CSS on 2026-12-15; editor-specific visual and accessibility behavior remains
owned by each editor's existing specification.

When HtmlEmailEditor is the direct composed content, its outer border is removed
as requested on 2026-12-15; its internal separators and focus indicators remain
unchanged. Standalone HtmlEmailEditor retains its normal border.
