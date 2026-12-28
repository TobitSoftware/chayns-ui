# Tabs — Component Implementation Readiness Gate

- Component Specification: `tabs-specification.md`
- Gate Result: READY

The compound hierarchy, value relationship, DOM/ref owners, keyboard/focus contract, remove/add behaviours, visual tokens and test matrix are explicit. Tabs is READY for only this contract.

## Addendum 2026-10-06

READY for the additive attached/underline appearance contract confirmed by the user.
Reference: user screenshot and dashboard SCSS checked 2026-10-06; states and density/token
mapping are recorded in the specification. Stories: WorkspaceTabs, Underline.
No unresolved design-review item for this addition. Browser checks remain required.

The initial appearance addendum was bounded to initialized selection. The subsequent
confirmed automatic-selection extension below resolves AUDIT-001 and broadens that state scope.

## Automatic selection extension — 2026-10-06

READY includes the confirmed automatic initial/replacement proposal contract in the
specification. Uncontrolled defaultValue is optional; controlled ownership remains.
Unit evidence covers missing/disabled/removal cases and StrictMode proposal de-duplication.
Native keyboard, focus, tokens, localization and reduced-motion contracts are unchanged.

## Optional action examples — 2026-10-06

READY remains the existing optional onRemove / composed Tabs.Add contract. The user
confirmed retaining explicit Add composition after considering a List callback.
No production API change is needed. Reference geometry, native semantics, localized
Add name, keyboard removal, selection ownership and reduced motion are unchanged.
Story evidence: Underline (fixed), UnderlineEditable (dynamic with a fixed first tab).

## Global icon rule follow-up — 2026-10-06

READY remains the existing component contract with ICON-001–003 consistently
applied to owned action/information glyphs. Existing internal wrappers and native
owners determine Regular/Solid; API, token mapping, focus, events and geometry stay
unchanged. Bodywork/global source checked 2026-10-06; states and findings are in the
[icon rule review](../icon-rule-review-2026-10-06.md). No new design-review gap.

## Underline focus and contrast correction — 2026-10-07

READY for the explicitly user-confirmed 2px / `--k6` underline, enclosing keyboard
focus and near-white semantic `--text` active foreground in dark mode. Specification
records geometry, existing token mapping, native ownership, reduced-motion handling
and acceptance evidence (Underline / UnderlineEditable). No unresolved design-review
point in this bounded correction; the separately requested panel/indicator animation
requires its own confirmed contract before implementation.

## Confirmed motion extension — 2026-10-07

READY for the panel crossfade (timing revised below on 2026-12-15) in both
appearances and the 220ms moving underline. Specification records Bodywork reference
checked 2026-10-07, token/state mapping, private DOM ownership, outgoing inert/hidden
semantics, bounded mount lifetime, interruption and Reduced Motion rules, geometry
updates and acceptance criteria. Public API and keyboard selection stay unchanged.
The earlier animation interpretation gap is resolved by the structured answers.
Browser and lifecycle verification are required before marking this addition complete.

## Text overlap during panel changes — 2026-12-15

READY for the user-confirmed 60ms overlap in both appearances. The supplied
recording shows overlapping headings with the original parallel timing.
Keep the Bodywork curves checked on 2026-10-07 and the 220ms underline.
Verify WorkspaceTabs and Underline with immediate exit (120ms), delayed
entry (60ms delay plus 160ms fade), and near-half opacity at 92ms.
Check interrupted switches, immediate focus and selection, and Reduced Motion.
No token or public API changes. No outstanding design review for this timing.

## Underline width and alignment — 2026-12-15

READY for the user-requested full-width bar with a centered, width-limited
panel. The specification reuses the 48rem Storybook reference for the panel
limit and the existing Underline spacing. The change follows the user's
layout correction. See Underline for wide layout and ScrollableWithoutScrollbar
for narrow layout, reachability and focus. Selection and Reduced Motion follow
the existing contract.

## Centered focus and exit endpoint correction — 2026-10-07

READY for the user's shorter centered focus and stable outgoing fade. The
specification records symmetric existing `--k6` block insets, transparent exit
retention through unmount/reactivation and live Reduced Motion. Existing checked
Bodywork reference and motion timing remain unchanged; no new API or token.
WorkspaceTabs/Underline native-animation endpoint and S/M/L geometry checks are
required. No unresolved design-review point in this bounded correction.

## Attached dark foreground correction — 2026-10-07

READY for the explicitly confirmed extension of the existing near-white `--text`
active foreground to Attached in dark and auto-dark. Tokens, geometry, native
ownership and Reduced Motion are unchanged. WorkspaceTabs/Underline provide story
evidence; both appearances require browser contrast/state checks. No unresolved
design-review point exists.

## Icon composition story evidence — 2026-10-07

READY remains the existing child-composition/icon contract. AttachedWithIcons and
UnderlineWithIcons show existing paired native glyph markup without a private
React helper or new API. The checked Bodywork reference, density tokens, disabled
and hover/pressed ownership, accessible labels and Reduced Motion remain unchanged.
Story and browser checks cover both appearances; no design-review gap is introduced.

Verification: all six Tabs Storybook interaction/accessibility tests passed.
Chromium and WebKit checks passed for actual hover/pressed/rest, disabled state,
keyboard navigation, S/M/L theme inheritance, narrow accessible labels and the
complete public source view. Docs validation, typechecking and story lint passed.

## Optional leading icon API — 2026-10-07

READY for the explicitly confirmed optional Tabs.Tab icon prop, reusing Core's
public ButtonIcon value contract and existing geometry/state selectors. The
specification defines leading/decorative ownership, Classic/Brands/custom styles,
consumer child compatibility, native/ref/event contracts and test acceptance.
The existing Bodywork reference, tokens, accessible label and Reduced Motion are
unchanged. AttachedWithIcons/UnderlineWithIcons provide evidence. No new public
Icon component or unresolved design-review point exists.

## Hidden scrollbar — 2026-12-10

READY for hiding the scrollbar in both appearances while keeping existing horizontal
scrolling and keyboard navigation. The user explicitly requested the visual
correction; the checked reference and existing geometry, tokens, states and Reduced
Motion remain otherwise unchanged. Storybook `ScrollableWithoutScrollbar` covers
overflow and keyboard access in both appearances. No design-review point remains
for this bounded change.

## Optional reordering — 2026-12-10

NOT READY. The specification records the confirmed ownership and input decisions,
but the user-approved PopupList extension differs from its existing click-trigger
contract and needs its own specification and readiness assessment.
At that time the remaining interaction and accessibility details required
clarification and review; see the later implementation scope below.

## Reordering clarifications — 2026-12-11

The specification now records callback acceptance, error reporting, supersession,
focus, announcement, event cancellation, gesture interruption and the user's
explicit existing-PopupList visual reference. The subsequent implementation scope
below records the completed assessment.

## Reordering implementation scope — 2026-12-11

READY for the bounded reorder implementation contract and its contextual PopupList
dependency documented in the respective specifications. The user explicitly
authorized technical decisions within that scope and the existing PopupList visuals.
The checked references, states, token mapping, Reduced Motion and required new
Storybook evidence are recorded there. No unresolved design-review item remains
within this scope. READY authorizes implementation, not a release claim; browser,
keyboard, screenreader and visual verification remain mandatory.

## Overflow scroll actions — 2026-12-14

READY for the bounded scroll-action contract in the specification. The user
confirmed the interaction, localization API, focus fallback, overflow controls
and `Tabs.Add` visual reference. Its existing tokens, target size,
icon states, focus ring and Reduced Motion treatment are mapped in the
specification. Bodywork returned 404 on 2026-12-14; no design-review point remains
within this user-confirmed scope. Storybook `ScrollableWithoutScrollbar` exercises
both appearances and `Tabs.Add`; `ScrollableOversizedTab` covers oversized content
and resizing. Browser, keyboard, screenreader and visual
verification remain required before release.

The user clarified that a disappearing focused scroll button transfers focus to
the opposite visible scroll button, avoiding a jump back to an off-screen selected
tab. If no opposite button exists, the documented tab or tablist fallback applies.
The user subsequently requested releasing the space of hidden buttons; READY
includes this correction with the existing focus, sizing and scroll contracts.
Storybook `ScrollableSmallOverflow` covers small overflows and both boundaries.

## Fixed overflow viewport — 2026-12-28

READY for the user-approved overlaid scroll buttons and faded edges in
both appearances. This supersedes the earlier reserved-space rule in LAYOUT-068.
Use the same Add reference, target sizes, icons, focus, native scroll timing
and Reduced Motion behavior. Keep the list width constant and fade only behind
visible controls. The user approved the short Attached fade and the longer
Underline fade on 2026-12-28 after comparing both appearances, including
an active tile under a chevron. Evidence uses the three scrollable stories
and AppLayout's WorkspaceScrolled.

## Independent tab remove hover — 2026-12-15

READY for the user-confirmed remove-affordance visual correction: its own pointer
hover surface uses a 14% `--on-accent` mix on inactive tabs and 14% `--accent`
on active tabs. The square area is `--icon` plus `--k2` on each side, with 4px
rounded corners. It remains part of the native tab rather than becoming an
independent control or focus stop. `WorkspaceTabs` and `UnderlineEditable`
check both hover colors, the exact 1:1 geometry and corner radius.

## AppLayout attached panel corner — 2026-12-14

READY for the user-confirmed AppLayout-specific corner correction. The
specification records the supplied screenshot, existing `--k12` radius and
inactive-tab background, first-visible and empty-viewport states, scroll and
selection updates, unchanged motion and Reduced Motion, and Storybook
`Layout/AppLayout + Tabs:Workspace` and `WorkspaceScrolled` evidence. Bodywork returned 404 on
2026-12-14. No design-review point remains within this bounded correction;
browser visual checks remain necessary for release.

## Attached Tabs in a surface AppLayout — 2026-12-24

READY for the color mapping confirmed by the user on 2026-12-24 and recorded in the
specification. It reuses `--hover`, `--text-3` and `--accent`; no token, API, state or
interaction is added. Storybook evidence: `Layout/AppLayout + Tabs:SurfaceWorkspace`.

`DESIGN REVIEW` (visual check, 2026-12-24): in light mode `--hover` on `--page` makes
inactive tabs almost indistinguishable from the strip, and the panel border sits
directly beside the content border. The strip background, or another inactive-tab
surface, needs a user decision before release.
