---
{
  "name": "MessageBubble",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": ["Eine einzelne eigene, fremde, System- oder AI-Nachricht als Bubble darstellen."],
  "doNotUseWhen": ["Autor, Herkunft und Reaktionen als klassischen Listeneintrag darstellen."],
  "alternatives": ["ConversationEntry"],
  "combinations": ["Avatar", "IconButton", "Tooltip", "Button"],
  "sourceReferences": ["message-bubble-contract-draft.md", "message-bubble-readiness-assessment.md"],
  "checkedOn": "2026-12-08",
  "stories": ["Core/MessageBubble:Own", "Core/MessageBubble:Other", "Core/MessageBubble:System", "Core/MessageBubble:Ai", "Core/MessageBubble:ContentActions", "Core/MessageBubble:HoverActions", "Core/MessageBubble:LongContent", "Core/MessageBubble:ThemeAndWidth", "Core/MessageBubble:ShortContent", "Core/MessageBubble:PopupActions"]
}
---
# MessageBubble

## Hover-action popup extension — confirmed 2026-12-08

READY user-confirmed extension shared with List.Item: hover actions may provide
`popup: ({ close }) => ReactNode` instead of, or alongside, onClick. A plain
action still requires onClick. When both exist, native onClick runs first;
preventDefault cancels toggling. The icon toggles its popup; the content owns
selection and calls close when appropriate. No automatic item/date selection,
formatting or business logic. DateTimePicker is composed inline; lists use
native buttons/links or confirmed Core composition; arbitrary interactive content
is supported without imposing menu semantics.

The existing Popup visual/positioning contract applies (body portal, fixed,
viewport-constrained, bottom with existing 4px gap and flip). A private shared
HoverAction composes the existing Popup and Tooltip primitives. Its internal
interactive-content mode does not change public Popup or PopupList behavior.
The popup is a nonmodal dialog named by the action title; the trigger owns
aria-haspopup="dialog", aria-expanded and aria-controls. Opening focuses the
first enabled sequential control, or the dialog when none exists. Native Tab
and Shift+Tab traverse content without a focus trap; leaving closes without
stealing focus. Escape and close() close and restore trigger focus. Outside
pointer press closes without restoring focus. Consumer preventDefault on
content Escape is respected. No new animations or styling tokens.

The action row stays visible while any trigger has an open popup, even after
pointer/focus leaves the row for the portal. Tooltip is suppressed while that
action's popup is open. Popup interaction does not trigger a sibling List.Action.
Unmount removes content/listeners; no delayed focus onto disconnected triggers.
Existing non-popup hover-action API, spacing and visibility remain unchanged.
PopupActions stories for both owners demonstrate selection-list, inline date
picker and custom form content, keyboard/outside dismissal and row persistence.
Manual screenreader/theme/zoom acceptance remains required.

## Scope and source

Core leaf with consumer-owned `content: ReactNode`, no business logic, transport,
live region, loading, disabled or controlled state API. No public compound parts.
The [decision history](message-bubble-contract-draft.md) records the screenshot,
Bodywork HTTP 404 on 2026-12-08 and the user's explicit replacement decisions.
Only the shown anatomy was checked against the screenshot. No Bodywork CSS/state
verification or manual accessibility evidence is claimed.

MBUB-013 supersedes the muted-time blocker: use `--text` and reduce time opacity
only while maintaining at least 4.5:1 against the actual opaque bubble background.
No remaining DESIGN REVIEW item blocks this bounded scope. Existing platform,
Avatar, Ghost IconButton and Tooltip behavior is reused.

## Public and DOM contract

`MessageBubbleProps` forwards compatible div props/ref to a full-width neutral
root. `id`, `locale`, `type`, `content` are required. Owns `tabIndex`: 0 only with
nonempty `hoverActions`, otherwise absent. With actions, consumer must provide a
nonempty `aria-label` or `aria-labelledby`. `children`, RDFa `content` and native
`tabIndex` are omitted solely for these collisions. No automatic announcements.

Types are `own | other | system | ai`, plus `MessageBubbleTypes` enum and runtime
list. No default. `userName` enables the existing Avatar/initials fallback;
`userImage` requires a nonempty name. System accepts neither image nor name.
Without name/image there is no avatar or gap. Native root ID is not a business ID.
`showAvatar?: boolean` defaults to `true`; `false` hides the avatar without
discarding `userName`/`userImage` identity props or reserving avatar spacing.
System messages remain avatar-free regardless of this prop.

Optional `time: Date` is rendered in a native time element with ISO `dateTime`;
required `locale` formats hour/minute with locale-selected hour cycle/day period,
browser time zone, no seconds/date. Invalid/unsupported locale or invalid Date
throws an explicit error. No parsing or implicit locale fallback.

Actions have stable unique nonempty string IDs, `ButtonIcon`, native button
`onClick` or the documented `popup` callback, and nonempty localized `title`. That title is both accessible name and
Tooltip content. Content, names and hints are already localized.

The root ref owns the full-width alignment wrapper; an internal row owns width
and avatar ordering; an internal relative bubble owns content and absolute
metadata. Internal action DOM belongs to MessageBubble; public native props
target only the root. Pointer enter/leave calls native handlers first, then
`onHover(boolean)` unless prevented. Prevention never suppresses visibility.
Focus does not emit onHover. Other native events propagate unchanged; action
clicks bubble normally.

## Geometry, tokens and states

The inner row shrink-wraps content, maximum 50% for own/other and 80% for system.
AI always occupies exactly 80% of available root width, including avatar and gap;
its surface fills the remaining row width even for short content. This
user-confirmed sizing correction (2026-12-08) is READY within the existing API.
Own aligns right with avatar
right; other/AI align left with optional avatar left; system centers without
avatar. These widths persist at narrow widths. No external message spacing.
Content wraps long words and has no implicit fixed width/height.

User-confirmed short-content sizing correction (2026-12-08): READY for own,
other and system bubbles to size to at least the formatted time plus their
existing k16 inline padding on both sides (and existing borders). An invisible,
aria-hidden, zero-height copy of the formatted time participates in intrinsic
width calculation with the exact caption typography. No measurement effect,
new token or API is needed; font, locale and density changes stay CSS-driven.
The existing percentage caps and available space take precedence, so the
intrinsic minimum may shrink on narrow containers. Without time, no minimum
is introduced. AI retains its exact 80% row width.

Bubble background: own `--accent-100`, other/AI `--accent-102`, system
`--accent-000`. Border `1px solid var(--border)`, radius 12px, padding `--k16`
on top and sides, `--k24` on bottom (user correction, 2026-12-08),
no shadow. Content `--text`, `--fs-body`, 400, line-height 1.5; consumer content
can provide its own text roles. Avatar is existing small `--k36`, top aligned,
gap `--sp-2`. No local density API; token dimensions follow global density,
border/radius stay fixed.

Time: `--text`, `--fs-caption`, 400, line-height 1.5. It is absolutely positioned
right `--k16`, bottom `--k8`, with no layout reservation. Actions replace it at
the same position while pointer/focus is within the message or its tooltips;
time is visually hidden, not removed from accessibility semantics. No actions
means time stays visible. Actions without time use the same position.
For optical alignment with the time's 1.5 line-height, the action row uses
the same caption size and 0.25em block padding on each side of its 1em icons.
The shared right k16 / bottom k8 offsets remain unchanged; buttons have no
fixed inline/block size.
Consumer explicitly owns clearance so overlays do not obscure important content.

Actions use existing Ghost IconButtons/Tooltip with a scoped visual override:
transparent background in all states, no decorative shadow or button movement,
icon size `--fs-caption` (12px at M). Action buttons use intrinsic sizing
(`inline-size: auto; block-size: auto`) instead of the IconButton control size,
as explicitly corrected by the user. The focus-visible ring remains.
Classic icons change Regular (`far`) to Solid (`fas`)
on hover/active, with hover color `--accent`; unpaired/Brands icons retain their
existing fallback. Gap `--sp-3`, wrapping upward in
right-aligned rows within bubble width. They enter as a row from
translateX(k16)/opacity 0 to translateX(0)/opacity 1 with
`--dur-micro`/`--ease-enter`; exit is immediate. Reduced Motion removes entrance.
They are visibility-hidden and unfocusable until revealed; root focus reveals
them before Tab reaches their controls. No focus transfer/trap/positive tabindex.
Root focus-visible uses the existing Button focus ring and forced-colors outline.
Tooltip Escape dismisses only Tooltip. No custom touch interaction is added.

## Contrast algorithm

Resolve computed foreground/background colors through an sRGB canvas pixel,
including CSS color-mix output. Determine the lowest alpha maintaining WCAG
relative-luminance contrast >=4.5 by bounded binary search of sRGB source-over
composition. Target 4.55 where possible to absorb 8-bit canvas/compositing
rounding; if full-opacity contrast is between 4.5 and 4.55, retain full opacity.
Round alpha upward, never downward. Full opacity is used before
measurement (SSR included). Recompute on ancestor/root class/style changes and
system color-scheme/forced-colors changes; clean up observers/listeners.
Unresolvable colors or a foreground failing at full opacity produce explicit
errors rather than pretending to meet the threshold. Only time opacity is adjusted;
no new theme system/dependency or other foreground substitution is introduced.

## Acceptance and evidence

Stories: Own, Other, System, Ai, ContentActions, HoverActions, LongContent,
ThemeAndWidth.
Verify native props/ref, identity restrictions, literal/enum types, locale/date
errors, hover cancellation, keyboard reveal, action callbacks, Tooltip Escape
and pointer continuity. Browser evidence covers actual 50%/80% bounds including
avatar, computed tokens, long content at 320px, dark/light themes, time opacity
contrast >=4.5, theme changes and Reduced Motion. Root/content/actions must retain
keyboard access and no horizontal document overflow at tested widths.
Manual screenreader, visual contrast/focus, zoom and localized content review
remain release requirements, not claims made by automated checks.
