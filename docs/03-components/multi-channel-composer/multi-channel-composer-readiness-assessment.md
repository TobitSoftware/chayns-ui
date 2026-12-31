# MultiChannelComposer readiness

**READY — 2026-12-03.** C2 and Bodywork #composer checked 2026-12-03 establish draft controls, subject predicate, recipient ownership, conflict, send and retry. Core contracts cover the native controls and all visible frame states. Business/MultiChannelComposer PartialDelivery verifies the retry request.

## An/Cc/Bcc extension — 2026-12-15

The requested Bodywork screenshot shows separate An, Cc and Bcc
rows, Cc/Bcc controls and a subject row. The existing READY scope covers one
recipient list, not this extension. The linked Bodywork page returned HTTP 404
when checked on 2026-12-15; the screenshot alone does not establish exact tokens,
responsive behavior or interactive states. User-provided rendered Bodywork HTML
and `tobit-ds.css` confirm the rows, pressed-state buttons and their base styling.
The user confirmed the behaviors in COMPOSER-002–007, including Cc/Bcc removal,
focus, lookup independence, channel eligibility, application-provided person IDs,
icons and colors, and a compatible legacy path. The scoped contract is described
in the specification. The user explicitly requested proceeding while deferring the
Tokens Node engine discrepancy (`>=24` versus Business `>=18`). This remains a
distribution limitation, not a change to the published engine declarations.

**READY — 2026-12-15**, bounded by the documented contract. Reference evidence:
user-provided rendered HTML and `tobit-ds.css`, checked 2026-12-15. Field rows use
`--k8`, `--k10`, `--k16`, `--border-soft`, `--fs-meta` and 49 units minimum;
buttons use `--k10`, 28 units, `--surface-alt` and `--accent`. Bodywork transitions
background and color with `--dur-micro`/`--ease-enter`; reduced motion removes them.
Rows wrap as in the source; focus indication and 24px minimum pointer targets add
WCAG affordances. Storybook evidence is required for separate rows, visibility,
selection and delivery. Manual screenreader, visual, zoom and forced-color review
remain release obligations.

**Composed content READY — 2026-12-15.** The user requested dynamic content such
as MarkdownEditor and HtmlEmailEditor. The specification defines the children
slot, default fallback, ownership and localization. Business/MultiChannelComposer
editor stories exercise both compositions. Existing individual editor readiness
and manual accessibility obligations continue to apply.

**Embedded HTML border revision READY — 2026-12-15.** The user explicitly
requested removing the outer border of HtmlEmailEditor when composed here.
The existing editor keeps its internal controls, focus styling and standalone
appearance. Business/MultiChannelComposer:HtmlContent covers the embedded state;
manual visual and accessibility reviews remain release obligations.

**Permanent subject READY — 2026-12-31.** The user explicitly requested that the
subject row is always shown instead of only after an email recipient is selected
(COMPOSER-008). This replaces the subject predicate from 2026-12-03 and
deliberately deviates from it; geometry, tokens, labels and focus behavior of the
row are unchanged. Unit tests cover the empty, chat-only and email states;
Business/MultiChannelComposer:ChatReply covers a chat-only draft.
