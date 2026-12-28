---
{
  "name": "Tabs",
  "package": "@chayns-ui/layout",
  "category": "Layout",
  "status": "implemented",
  "useWhen": [
    "Switch among a few peer views on one page; Bodywork recommends up to five as selection guidance, not a runtime maximum. Attached joins an active tab to its panel surface; underline switches views on a shared surface."
  ],
  "doNotUseWhen": [
    "Do not use for ordered workflow steps, routes, independent actions or simultaneous panels. More than five views generally belong in application navigation."
  ],
  "alternatives": [
    "native anchor",
    "SegmentedControl",
    "Accordion"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-10-07",
  "stories": [
    "Layout/Tabs:WorkspaceTabs",
    "Layout/Tabs:Underline",
    "Layout/Tabs:UnderlineWithEnlargedText",
    "Layout/Tabs:ScrollableWithoutScrollbar",
    "Layout/Tabs:ScrollableOversizedTab",
    "Layout/Tabs:ScrollableSmallOverflow",
    "Layout/Tabs:Reorderable",
    "Layout/Tabs:UnderlineReorderable",
    "Layout/Tabs:UnderlineEditable",
    "Layout/Tabs:AutomaticSelection",
    "Layout/Tabs:AttachedWithIcons",
    "Layout/Tabs:UnderlineWithIcons"
  ],
  "combinations": [
    "AppLayout",
    "Card"
  ]
}
---
# Tabs — Component Specification

## Selection guide

Use when: Switch among a few peer views on one page; Bodywork recommends up to five as selection guidance, not a runtime maximum. Attached joins an active tab to its panel surface; underline switches views on a shared surface.

Do not use when: Do not use for ordered workflow steps, routes, independent actions or simultaneous panels. More than five views generally belong in application navigation.

Alternatives: native anchor, SegmentedControl, Accordion.

- Component Category: Layout
- Specification Status: READY FOR IMPLEMENTATION
- Relevant Decisions: CORE-010–012, LAYOUT-031–033, LAYOUT-036

Tabs is a value-paired compound control: `Tabs.List` owns `tablist` div props, `Tabs.Tab value` owns native button props, `Tabs.Panel value` owns panel div props and `Tabs.Add` owns native button props. Root owns `value`, `defaultValue` and `onValueChange`; stable values create tab/panel IDs. Children outside Tabs fail in development.

Tabs use ARIA tab roles, roving focus, automatic cyclic Arrow activation and Home/End. `Tab` invokes an optional `onRemove` on Delete/Backspace; `Add` is an independent native button. Consumer handlers run before selection and may cancel it. The active panel is labelled by its Tab and is the only accessible/interactive panel. During the confirmed crossfade, at most one outgoing panel remains visually mounted for 120ms. Native attributes target their matching parts and component-owned role/relationship attributes are omitted.

The visual contract is a top-attached tab strip: the list itself is
transparent and inherits its surrounding shell surface, while tabs are
rounded only at their top corners. The list is `--k42` high, the first tab is
flush with its start edge, and tabs may show a leading icon and a close icon.
The active tab joins the surface of the panel below it. The panel has its own
border and surface background and starts below the strip, so its background
cannot bleed into the tab area. The tab top radius and the AppLayout content
corner both use `--k12`; lower tab corners remain square.

## Appearance and selection rules (confirmed 2026-10-06)

`TabsAppearances.Attached` and `TabsAppearances.Underline` expose the configuration as
a TypeScript enum. `TABS_APPEARANCES = ['attached', 'underline'] as const` and the
`TabsAppearance` literal type remain compatible. Import the enum from `@chayns-ui/layout`
and use `<Tabs appearance={TabsAppearances.Underline}>`; existing literal props remain valid.
Root accepts `appearance`, default `attached`, with no change to existing props.
Use attached for a top strip whose active tab joins its panel surface. Use underline
for peer content views on a shared surface. Neither appearance is route navigation,
a settings value selector (SegmentedControl), or disclosure (Accordion).

The user-provided screenshot and dashboard SCSS are the confirmed reference for
underline, checked 2026-10-06. List gap is 30 density units; inline padding is `--k6`,
tab gap `--k7`, vertical padding `--k12`, icon size `--k16`. The active underline is
2px, at `--k6` from the bottom, extends `--k6` on each side,
as superseded by the user on 2026-10-07. List inline padding is correspondingly
`--k6` so the underline and expanded keyboard focus area are not clipped. The sample icon baseline correction of 1.1px has no demonstrated
need for native inline icon composition; no wrapper-specific offset is applied.
Below 900px inline tab padding is `--k2`; list overflow is horizontal and labels stay
visible. Active uses accent in light mode and text in dark mode; idle, hover and
disabled use text, text-2 and disabled-fg instead of application hardcoded colours. Minimum targets and focus ring remain.
Colour transition is the reference 0.2s ease, removed with reduced motion. Outside
margins and white application background belong to the consumer. Panel keeps existing
content padding and loses its attached border/surface for underline. Add/remove remain
available with unchanged semantics. Keyboard order follows DOM order and skips disabled
tabs. Storybook evidence: WorkspaceTabs and Underline, including click interaction.

## Native contract and audit boundaries — 2026-10-06

The existing compound API remains: Tabs owns selection and IDs, List owns tablist,
Tab owns the native button/selected state, Panel owns its matching region, Add owns
a separate native button. Refs target those native elements. Tab invokes consumer
click/key handlers first; preventDefault cancels selection and removal. onRemove
receives the removed string value; existing zero-argument callbacks remain assignable.
Stable registration preserves callback-ref cleanup and reflects current DOM order.

The appearance addition and automatic selection contract below are READY. Controlled
selection remains consumer-owned; invalid-value proposals do not override it. Manual
accessibility and visual checks are still required for a release claim.

## Automatic initial selection — confirmed 2026-10-06

The first enabled DOM-order entry is proposed when the value is missing, invalid,
removed or disabled. Uncontrolled adopts it; controlled calls onValueChange once
per invalid value/candidate pair and waits for parent confirmation. Valid selection
resets that guard. While waiting, only the first enabled entry is a Tab stop and no
invalid entry is semantically selected. With no enabled entries there is no selection.
Selection alone never moves focus; keyboard navigation keeps its documented behavior.
Root/child props, event cancellation, density, geometry and reduced motion stay intact.
READY extends to this confirmed state handling. Acceptance checks cover disabled
first entries, DOM reorder, removal, controlled refusal/acceptance, no enabled entries
and StrictMode callback de-duplication.

## Optional tab actions — confirmed 2026-10-06

Both appearances support fixed and editable collections through the existing compound
API. Omit `onRemove` on an individual `Tabs.Tab` to omit its close affordance and
Delete/Backspace removal; passing the callback enables removal for that item only.
The middle mouse button (`auxclick` with `button === 1`) also removes an item with
`onRemove`, matching browser-tab behavior. `onAuxClick` runs first and may prevent
the removal; fixed tabs keep their normal native auxiliary-click behavior.
Omit `Tabs.Add` entirely when adding is unavailable. When allowed, compose `Tabs.Add`
with a localized `aria-label` and native `onClick`; the application owns its entries.
The user chose to retain this explicit Add composition instead of introducing List
`onAdd`, additional visibility booleans or an automatically rendered button.
No new public API, geometry, token or focus behavior is introduced. Controlled and
uncontrolled selection remain available; callbacks do not mutate consumer entries.

The inline `onRemove` affordance has an independent pointer-hover surface using
`color-mix(in srgb, var(--on-accent) 14%, transparent)` on inactive tabs and
`color-mix(in srgb, var(--accent) 14%, transparent)` on the active tab. Its
square area is `calc(var(--icon) + 2 * var(--k2))` on each side, with 4px corner
rounding; the hover does not create another focus stop or alter tab removal
semantics.

Storybook `Underline` shows a fixed collection. `UnderlineEditable` shows optional
per-item removal (Inbox stays fixed), working addition/removal and replacement
selection after removal. Existing consumer event cancellation remains in force.

## Global icon rule follow-up — 2026-10-06

Owned action glyphs follow ICON-001–003: Regular at rest/disabled and Solid on
enabled hover/active; informational markers stay Regular. The existing internal
renderers use wrappers to remain stable under Font Awesome SVG replacement. Public
props, token geometry, native events and focus ownership remain unchanged. The
[icon rule review](../icon-rule-review-2026-10-06.md) records owner-specific findings
and consumer-content boundaries.

## Underline width and alignment — 2026-12-15

The user requests a full-width Underline tab bar above a narrower panel.
The bar spans the Tabs root. The tabs are centered when they fit in the
scrolling area, with the existing space for scroll and Add controls.
When they overflow, alignment starts at the inline edge so the first tab
remains reachable. Panels share the existing grid cell and are centered
at up to 48rem, reusing the previous Storybook example width as the panel
limit. At narrower widths the panels shrink to the available space.
The root's parent defines the available width.

## Underline focus and dark contrast correction — 2026-10-07

Confirmed user reference: the supplied pseudo-element CSS replaces the original
2026-10-06 underline geometry. The underline uses absolute positioning,
`inset-block-end: var(--k6)`, `inset-inline: calc(-1 * var(--k6))`,
`block-size: 2px`, empty content and `background: currentColor`. The keyboard
focus indicator encloses the entire tab including that inline extension, using
a non-interactive before pseudo-element and the existing inset focus-ring tokens.
The list reserves `--k6` at both inline edges; desktop/mobile tab padding, gaps
and native hit/keyboard ownership otherwise remain unchanged.

In explicitly dark themes and auto mode resolving to dark, the active underline
tab uses existing `--text` instead of `--accent`. Text, icons and underline inherit
that semantic near-white foreground, including high-contrast/color-deficiency
modes. Explicit light mode retains `--accent`. Attached appearance is unchanged.
This is the user-confirmed component state mapping, not a new palette or token.

Acceptance: keyboard focus spans both ends of the 2px underline, including first
and last tabs and the mobile layout; no clipping in the horizontal scroll list.
Light/dark/auto and S/M/L retain the semantic token mapping. Disabled and optional
remove/add actions keep their existing contracts. Storybook evidence: Underline
and UnderlineEditable; browser checks cover actual focus and computed geometry.
Bodywork Motion/global icon reference checked 2026-10-07; the supplied user CSS
is authoritative for this component-specific visual correction.

## Panel crossfade and moving underline — 2026-10-07

Confirmed by structured user answers: both appearances crossfade; underline also
uses a shared moving indicator. Public props, native part/ref owners and selection
callbacks stay unchanged. Bodywork Motion was rechecked live on 2026-10-07: short
200–240ms transitions, faster exit than entry, entry curve
`cubic-bezier(.22,.61,.36,1)` and exit curve `cubic-bezier(.4,0,.7,.2)`.
On 2026-12-15 the user confirmed a staggered fade for both appearances.
It replaces the simultaneous start and keeps the existing curves and 220ms total.

Selection, roving focus and selected-tab ARIA update immediately. The new panel
is selected immediately. Its first keyframe holds opacity 0 (or the interrupted
opacity on reactivation) for 60ms before a 160ms fade to the consumer opacity.
The previous panel starts fading out immediately and reaches zero after 120ms.
This leaves 60ms of overlap, with both panels near half opacity at 92ms for
an uninterrupted switch between opaque panels. The outgoing panel immediately
becomes inert, aria-hidden and untabbable, then becomes hidden on completion. The
content of every panel is wrapped in React `Activity`: inactive panel content uses
hidden mode, remains mounted and retains its local React state. The native panel
remains mounted so it retains its existing ref and exit-animation ownership. At most
one outgoing panel exists; a further selection discards an older exit and starts
from the latest view. Interrupted transitions retain their current opacity; removed
entries and root unmount cancel owned animations. Only opacity is animated.
The initial valid panel appears immediately. This requires React 19 or later.

Root owns a shared two-row grid: List in the first row and the documented sibling
Panels sharing the second cell. During the brief crossfade this cell reserves the
larger content height; after exit it follows the active panel. Height is not animated.
No public wrapper, keep-mounted prop, per-frame React state or new dependency exists.
Only active and outgoing content remain mounted; persistent application state still
belongs outside Panels. Consumers place content wrappers inside their Panels.

Underline List owns one private aria-hidden, non-interactive indicator. It uses the
confirmed 2px height, `--k6` bottom offset and 6-unit extension on both sides.
Position and width follow the selected native button, including horizontal scrolling,
resize, density, changed labels and dynamic/reordered/disabled entries. Its only
animated property is transform (translation and scale), 220ms with the entry curve.
The indicator has the measured target width in CSS layout. Transform interpolates
from the previous rendered bounds to that width during a selection change.
Storybook `UnderlineWithEnlargedText` checks both edges with enlarged text,
fractional zoom and keyboard selection in a horizontally scrollable list.
Geometry is measured on selection and relevant layout changes, not on animation
frames. Initial placement and layout corrections are immediate. Tab-local after
pseudo-elements provide the same static underline until a shared indicator is ready.

Reduced Motion immediately switches/unmounts panels and places the indicator,
including changes to the preference during a running transition. Without animation
API support the same immediate fallback applies. The outgoing panel contributes no
focus target or announced content. Consumer native events/ref targets are retained.
Tests cover rapid selection, exit completion/cancellation, reduced motion, unmount,
selection accessibility and dynamic entries; Chromium/WebKit evidence covers
opacity-only fades, translated/scaled line, focus bounds, dark/auto colours, scrolling,
resize and density. Stories: WorkspaceTabs, Underline and UnderlineEditable.

When selection becomes invalid, obsolete panel/indicator motion ends immediately;
no invalid initial content is faded out during automatic selection reconciliation.
With no enabled entry, observer callbacks do not create a self-scheduling frame loop.
Story interaction tests await actual panel completion before final-state contrast
checks; they do not disable accessibility auditing or introduce fixed sleeps.

## Centered focus and stable exit endpoint — 2026-10-07

The user confirmed the underline focus width and requested a shorter, centered
height ending at the underline. The before pseudo-element uses symmetric
`inset-block: var(--k6)`: its bottom coincides with the underline's bottom edge,
and its center remains the native tab's center. Inline extension, inset ring,
native hit target and keyboard behavior stay unchanged. No new token is required.

A browser reproduction in Chromium and WebKit showed the exiting panel returning
to its underlying opacity between animation completion and React unmount. The
exit must retain opacity 0 until unmount, including live Reduced Motion changes.
Reactivation continues from the currently rendered opacity, including a finished
exit awaiting removal. Entry restores the consumer opacity normally; cleanup
releases owned animations. No duration, curve, public API or per-frame work changes.

Acceptance: real browser animation completion leaves the still-mounted exit at
opacity 0; forward/backward and interrupted switches do not restore outgoing
opacity. S/M/L and mobile focus remains centered and ends at the underline.
Storybook evidence: WorkspaceTabs and Underline; regression checks finish the
native exit and inspect its computed opacity before the completion callback runs.
The existing Bodywork reference, token mapping, accessibility and Reduced Motion
contracts above remain authoritative. No unresolved design-review point exists.

## Attached dark foreground correction — 2026-10-07

The user confirmed that the existing dark/auto-dark `--text` active foreground
mapping also applies to Attached. Active text, inherited icon content and any
currentColor underline use the semantic near-white foreground in both appearances.
Light mode retains `--accent`; geometry, surfaces, disabled state, keyboard and
motion remain unchanged. No additional line or variant is introduced in Attached.
The checked Bodywork reference above remains unchanged; this user correction is
explicitly authoritative. WorkspaceTabs and Underline cover the state mapping;
browser acceptance compares light/dark/auto in both appearances and S/M/L.

## Public icon composition story evidence — 2026-10-07

AttachedWithIcons and UnderlineWithIcons demonstrate existing native child
composition using the existing paired Regular/Solid glyph markup and state
selectors. No private React icon renderer is imported; source view shows the
complete exported Tabs composition. Decorative icon wrappers are aria-hidden;
visible labels remain the accessible tab names, including compact layouts.
Disabled glyphs remain Regular and keyboard navigation skips their tabs.

The existing checked Bodywork/icon reference, size/token mapping and Reduced
Motion contract remain unchanged. Story interaction evidence covers
selection, disabled state and keyboard navigation in both appearances. Browser
evidence checks enabled hover, held pointer state, return to rest, disabled hover
and source visibility.
No new icon prop, compound part, public variant, CSS rule or package API is added.

## Optional owned leading icon — confirmed 2026-10-07

The user confirmed an additive `Tabs.Tab icon` convenience prop for the existing
leading glyph position, matching Button/SegmentedControl. `icon?: ButtonIcon`
reuses the public Core type: Classic `fa-*` names use paired Regular/Solid;
`fab fa-*` Brands and `ts-*` glyphs retain their single style. It is decorative,
aria-hidden, before children, inherits text/state colour and uses the existing
Attached/Underline geometry. Empty/omitted icons render no leading wrapper.
Applications keep responsibility for loading their Font Awesome/custom glyphs.

The private TabsIcon renderer owns this optional glyph and the existing close
symbol. Enabled hover/pressed uses Solid; rest, focus alone and disabled use
Regular. Wrappers survive Font Awesome SVG replacement. Visible/localized children
still provide the accessible label; no icon-only API, extra accessible name,
trailing-icon slot, runtime icon library or new token is introduced.

Existing arbitrary child composition, native button props/ref, remove placement,
event cancellation, keyboard selection, controlled state and Reduced Motion remain
unchanged. Existing child icons remain consumer-owned and are not reinterpreted.
The earlier native composition icon stories now demonstrate this convenience API.
AttachedWithIcons/UnderlineWithIcons and runtime/type regressions cover leading
placement, decorative naming, absence, removal coexistence, Brands/custom prefixes,
hover/pressed/disabled/focus, density/theme and source visibility.

The checked Bodywork reference and token mapping above remain unchanged; the user
confirmed this API mapping, not a visual deviation. No design-review gap remains.

## Scrollbar visibility — user correction 2026-12-10

Both appearances hide the horizontal scrollbar while retaining horizontal overflow,
scrolling and keyboard access to off-screen tabs. This changes neither geometry
nor the existing selection, motion and Reduced Motion contracts. The correction
is the user's explicit override of the checked reference above; it introduces no
new tokens. Storybook `ScrollableWithoutScrollbar` exercises both appearances,
overflow and keyboard access. No design-review point remains for this correction.

## Optional reordering draft — 2026-12-10

The user requested optional reordering of individual tabs. The application owns the
order and opts in through `onReorder(tabValue, newIndex)` on Tabs, receiving the
tab value and its new zero-based index in the complete tab order. The callback
returns a Promise indicating acceptance or rejection. With reordering enabled,
`reorderLabels` requires localized `menu`, `moveLeft`, `moveRight`, `instructions`
and `announcement` values from the application.
The announcement function receives the tab value, zero-based index and total
number of tabs.
Enabled tabs are movable across disabled
tabs, which cannot themselves be moved. Mouse dragging, Alt+Shift+Left/Right,
and a menu opened by secondary click, long press on touch, Context Menu key or
Shift+F10 are requested. Touch uses the menu rather than dragging. The application
provides localized menu text, position announcements and Screenreader instructions,
as well as visible instructions outside Tabs. Only after the application accepts
the proposed order, including a delayed update, is the position announced. For
drag and keyboard requests, the moved tab is focused after acceptance unless the
user has since intentionally moved focus elsewhere; menu actions return focus
immediately as described below. Selection remains unchanged. A newer reorder
request replaces an outstanding proposal; the application must not apply
superseded results. During drag a 2px-wide
vertical insertion line spans the list height; the order changes only on drop.
The dragged tab is also shown as the native browser drag preview following the
pointer. Drag initiation follows the browser's threshold rather than a fixed 5px.
Dragging within 24px of either list edge
scrolls horizontally at a constant 240px per second. Escape or release outside
the list cancels the drag. Touch long press opens the menu after 500ms, unless
movement exceeds 5px. The menu is anchored to the tab and omits actions that
cannot move it farther at either end. Its two movement actions use left and right
arrow icons, respectively. With only one tab, no reorder menu or action is offered.
The application owns error notification and any retry when a reorder is rejected
or the callback fails.

### Clarifications — 2026-12-11

`onReorder` returns `Promise<boolean>`: `true` means the application has decided
to apply the proposed index; Tabs also waits until the rendered order actually
places the tab at that index before announcing it. `false` produces no position
announcement; the application owns notification. The required
`onReorderError(error, tabValue, newIndex)` reports Promise failures, including
failures of superseded requests. The application decides whether to display them.
A newer request supersedes a pending one; removal, disabling or unmount also
invalidates pending confirmation. The application discards superseded results.
Accepted moves are announced in a polite live region, with the localized
`announcement(tabValue, index, total)`. Existing `aria-describedby` references
are preserved and the localized reorder instructions appended.

Consumer drag and pointer handlers run first; `preventDefault()` cancels the
corresponding internal action. Escape or native drag cancellation removes the
marker without calling `onReorder`. A drag cannot start on the remove affordance,
which retains its existing click behavior. A drop at the original position does
not invoke the callback or announce a position. The insertion marker moves without
animation, including under Reduced Motion, and uses `Highlight` in forced colors.
Its foreground is `--on-accent` for Attached and `--accent` for Underline.
When reorder is enabled Tabs owns the native `draggable` attribute; disabled tabs
offer no reorder menu or action. Adding, removing or externally reordering tabs
during a drag cancels it without calling `onReorder`.
Focus and selection may differ after drag: the accepted tab may receive focus
without changing selection, including if focus was outside Tabs when drag started,
unless focus has since been intentionally moved. Opening a menu for an unselected
tab does not change selection. Keyboard moves preserve focus unless the user has
since moved it elsewhere. The existing PopupList implementation and its states are
the user-approved visual reference for the menu while Bodywork is unavailable.
The user authorized the implementer to decide and document purely technical
details, such as ref composition, internal request identity and event cleanup,
within these confirmed contracts and existing project patterns. This does not
authorize inventing visual, interaction or accessibility behavior.

The user subsequently selected Core PopupList instead of ContextMenu, and approved
extending it to open without toggling on the tab's normal click. Long-press support
is opt-in. This is not an implementation contract yet: the current PopupList always
toggles on trigger click. Its extension needs its own specification and readiness
assessment. Menu ownership, gesture interruption, edge-scroll boundaries and
event composition remain open. Closing the menu returns focus to the originating
tab except after outside pointer or Tab intentionally moves focus elsewhere. After
a menu action, focus returns immediately, even while acceptance is pending, and is
not moved again when the update is confirmed.
The tab retains its panel `aria-controls` relationship; the menu is additionally
indicated by `aria-haspopup` and `aria-expanded`.
Keyboard and assistive-technology behavior, focus after consumer acceptance or
rejection and announcement timing need a complete accessible contract and review.
The subsequent implementation contract and readiness assessment supersede this
initial draft.

## Reorder implementation contract — 2026-12-11

This addendum resolves the earlier NOT READY draft to the extent specified here.
Tabs accepts either no reorder props or all of `onReorder(value, index):
Promise<boolean>`, `onReorderError(error, value, index)` and `reorderLabels:
{ menu, moveLeft, moveRight, instructions, announcement(value, index, total) }`.
The application renders the order and is responsible for serializing or discarding
superseded asynchronous results. Tab values must be unique and stable. The index
counts every tab, including disabled ones; only enabled tabs may initiate a move.
Boundary moves and unchanged drops do nothing. Add and remove remain independent.

Root owns request identities, the polite live region and instructions. Requests
are superseded by newer requests and invalidated by target removal, disabling or
unmount. A successful latest request is announced exactly once when both its
Promise resolves true and the committed DOM order has its target at the requested
index, regardless of which happens first. False clears that request. Promise
rejections invoke the supplied error callback even for superseded requests. The
application reports failure and applies no stale result. Focus is never reclaimed
after an intervening intentional focus change. A menu action restores its target
immediately; accepted keyboard moves retain focus; accepted mouse drags focus
their target unless focus has intentionally moved in the meantime.

The native Tab button owns its `draggable` state only when reordering is enabled,
retains its native ref and selection semantics, and appends the instruction ID to
consumer `aria-describedby`. PopupList contextual mode supplies the menu using
the existing button and preserves its panel `aria-controls`. Consumer event handlers
run before corresponding component handling and can prevent it. Alt+Shift+Left
or Right proposes one physical position; unmodified arrows retain selection
navigation. Contextual menu actions propose one position, omit unavailable
directions, use left/right arrow icons and return focus immediately. Disabled tabs
and a single-tab list expose no menu actions. PopupList owns menu semantics.

Mouse native drag uses the browser preview and threshold; only the list containing
the dragged tab accepts the drop. The target slot is determined by the pointer
relative to tab midpoints; remove the dragged tab from the calculation before
deriving the final index. The marker spans the list height and is 2px wide, using
`--on-accent` for Attached, `--accent` for Underline and `Highlight` in forced
colors; it is noninteractive and never animated. Within 24px of either list edge
the list scrolls at 240px/s, clamped to its scroll range. On drop, escape, native
drag cancellation, unmount or a change to the list's tab order, clean up drag,
marker and scrolling. Only an in-list changed drop invokes the callback. A drag
cannot originate on the removal affordance. Native touch scrolling remains possible;
touch long press follows the PopupList contract.

The existing checked Tabs states and token mapping above and the user-approved
existing PopupList design are the reference; Bodywork returned 404 on 2026-12-10.
No new motion or density token is introduced. Existing stories `WorkspaceTabs`,
`UnderlineEditable` and `ScrollableWithoutScrollbar` cover the unchanged states;
`Reorderable` and `UnderlineReorderable` demonstrate both appearances,
consumer-owned ordering, keyboard and menu. Automated tests must cover requests,
rejections, supersession, target disappearance, handler cancellation and regressions.
Browser verification must cover pointer/touch cancellation, scrolling, forced
colors, contrast, zoom/reflow and reduced motion. Keyboard and screenreader checks
are required before release; automated checks alone are insufficient.

## Overflow scroll actions — requested 2026-12-14

The user requests small tab-like controls with left and right chevrons for
scrolling an overflowing tab strip. A button is shown only when tab content is
clipped in its direction, including a partially visible oversized tab; activation
scrolls to the next tab that is not fully visible. Both Attached and Underline
are in scope (user clarifications
2026-12-14). Applications must provide both localized accessible names via
required `scrollLeftLabel` and `scrollRightLabel` string props on `Tabs.List`;
both names must be nonempty and invalid names throw. This requires updating
existing usages. If a focused scroll button disappears, focus moves to the other
scroll button when visible, preserving the scroll position at either boundary.
Otherwise focus moves to the selected enabled tab, or the enabled keyboard-entry
tab if no selected enabled tab exists; if neither exists, focus moves to the
tablist (user clarification 2026-12-14). Scrolling uses the browser's native smooth-scroll timing and curve,
or is immediate with Reduced Motion. Repeated clicks advance to successive tabs;
the animation continues from the current position. The existing small `Tabs.Add` button in
each appearance is the chosen visual reference for the chevrons. When `Tabs.Add`
is present, the right scroll button sits between the tabs and Add. Scroll controls
overlay the scrolling tab area without changing the viewport. Underline
calculations include the existing `--k6` focus/indicator extension so that it
is not clipped. When a button appears or disappears, the list keeps its origin and
width. Only the edge with a visible button fades into the underlying surface
(user correction 2026-12-28). Keep the chevrons, Add and focus rings clear.
The mask stays transparent through `--k28`. Attached reaches full opacity at
`--k44` and Underline at `--k48` plus `--k6`. At the 20rem breakpoint these
become `--k36` and `--k36` plus `--k6`, respectively. Cap both at half the
viewport. Use 15% and 85% opacity at one and three quarters of the fade.
Scroll only as far as necessary to reveal the target tab.
An oversized tab is traversed by
one visible strip width per click, or the remaining distance at its end. At narrow
widths the scroll buttons retain their minimum size and the remaining tab area may
become very narrow. If the necessary controls themselves no longer fit, hide the
scroll buttons while retaining native scrolling and keyboard navigation.

The controls are independent native buttons outside the `tablist`, accessible
through Tab and activated with Enter or Space. They do not select a tab. Hidden
buttons are excluded from focus and the accessibility tree. When focus falls
back to the tablist it must be programmatically focusable without adding a normal
Tab stop. The list retains its native props, event owners and forwarded ref.

The user-selected `Tabs.Add` reference maps to `--k32` inline size, `--k42`
block size, `--sp-2` inline padding, `--k12` top radii, transparent background,
`--on-accent` in Attached and `--text` in Underline. The existing focus-ring
tokens and Regular/Solid hover and active icon behavior apply. Each control
retains the Add target dimensions at all densities; in forced colors, focus uses
the Core Button `ButtonText` outline and `--focus-ring-size`. No additional transition is
introduced; native smooth scrolling is disabled by Reduced Motion.

Acceptance covers both appearances, no overflow, both boundaries, oversized tabs,
dynamic content and container resizing, repeated clicks, pointer, touch, keyboard,
focus fallback, `Tabs.Add`, native list props/ref, reordering and underline,
reduced motion, zoom, forced colors and narrow containers. `ScrollableWithoutScrollbar`
is the Storybook evidence for both appearances and exercises the buttons and
`Tabs.Add`; `ScrollableOversizedTab` covers oversized content and resizing.
`ScrollableSmallOverflow` exercises boundary visibility when only a few pixels
overflow, including stable geometry when the controls switch sides.
Keyboard, screenreader, visual and contrast checks remain required for release.

The user authorized the implementer to decide and document purely technical
details such as measurement, observers and ref composition within the confirmed
contract on 2026-12-14; this does not authorize new interaction or design decisions.

Bodywork returned 404 when checked on 2026-12-14. The user chose the existing
`Tabs.Add` button as the visual reference for this extension.

## AppLayout attached panel corner — 2026-12-14

For Attached Tabs inside `AppLayout.Content`, the first tab intersecting the
visible list viewport determines the panel's upper inline-start corner, including
a partially visible tab. If that tab is selected, the corner is square; otherwise
the panel has the existing `--k12` radius. If no tab is visible, the corner is
rounded. The inactive tab's existing `color-mix(in srgb, var(--on-accent) 10%,
transparent)` background extends behind the rounded corner on the AppLayout accent
surface. This follows the screenshot and user clarifications on 2026-12-14 and
supersedes the square-corner contract above for this composition only. Underline
and Attached Tabs outside AppLayout are unchanged.

Recompute for selection, scrolling, resizing, reorder and tab additions/removals;
no focus, selection, native-prop, panel lifecycle or motion behavior changes.
The existing crossfade and Reduced Motion contracts remain. Storybook
`Layout/AppLayout + Tabs:Workspace` exercises both selected states;
`WorkspaceScrolled` exercises scrolling and the first-visible state. Visual
checks include dark mode, S/M/L,
scroll controls, zoom and forced colors. Bodywork returned 404 when checked
2026-12-14; the supplied screenshot and existing component tokens are the
authorized reference for this correction.

## Attached Tabs in a surface AppLayout — 2026-12-24

Inside `AppLayout` with `appearance="surface"`, inactive Attached tabs and the area
behind the rounded panel corner use `--hover`; inactive tabs, `Tabs.Add` and the
scroll controls use `--text-3`. The reorder line uses `--accent`, and the remove
hover on inactive tabs uses the active tab's existing 14% `--accent` mix. The former
`--on-accent` colors would be unreadable on `--page`. Active, disabled, focus, corner
geometry and motion contracts are unchanged, as are Underline Tabs and Tabs elsewhere.
Confirmed by the user on 2026-12-24 (LAYOUT-074). Storybook evidence:
`Layout/AppLayout + Tabs:SurfaceWorkspace`.

`DESIGN REVIEW` (visual check, 2026-12-24): in light mode `--hover` on `--page` makes
inactive tabs almost indistinguishable from the strip, and the panel border sits
directly beside the content border. The strip background, or another inactive-tab
surface, needs a user decision before release.
