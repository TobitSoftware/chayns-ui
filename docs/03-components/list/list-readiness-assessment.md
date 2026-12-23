# List — Component Implementation Readiness Gate

## Gate Metadata

- Component Specification: `list-specification.md`
- Gate Result: READY
- Evidence: CORE-010–012, LIST-006–011 and Bodywork row treatment.

## Gate Checks

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 01–09 | Specification, purpose, APIs, anatomy and DOM/ref owners | PASS | `ul`, `li`, Action and all semantic placement parts are exact. |
| 10–15 | State, variants, Context and ownership | PASS | Only parent validation Context exists; native controls own interaction. |
| 16–19 | Tokens, density, colour and typography | PASS | Existing Bodywork list token mapping applies. |
| 20–23 | Accessibility, keyboard, focus and motion | PASS | Valid interactive sibling structure and native behaviour are defined. |
| 24–30 | Content, responsive layout, dependencies and overrides | PASS | Localised status label and native targets are explicit. |
| 31–37 | Tests, migration, AI use and open points | PASS | Breaking migration and parent-placement tests are defined. |

## Final Assessment

List is READY for only the linked compound contract.

## Active background — 2026-12-09

READY within LIST-014 for optional boolean `List.Item.active`, accent-201 row
background with precedence over hover/current, and inherited hover-action
background. The user explicitly supplied the state, token and precedence.
The specification preserves native semantics, keyboard, focus and existing
inactive behavior; Core/List:Active supplies the corresponding story.
This is authorization, not a claim of executed browser or manual acceptance.

## Hover-action scope — 2026-12-08

READY for the user-confirmed Item hoverActions extension in the specification:
MessageBubble-shaped actions, first-row overlay, shared icon/Tooltip behavior,
native sibling buttons, pointer/focus reveal and Reduced Motion. The user
explicitly permits covering metadata and sender. The specification defines
native ownership, keyboard discovery and narrow-width overflow. The supplied
screenshot defines placement; existing confirmed tokens and MessageBubble
define styling and motion, not screenshot-derived measurements.

Executed evidence: `Core/List:ThreeLineHoverActions` covers first-line overlay
geometry at 320px, clipped offscreen translation, keyboard reveal/activation,
independent action callbacks, transparent caption-size buttons and separate
native control ownership. All four List stories and twelve List unit cases
pass, as do the package build, type, lint and documentation checks. A live
Chromium/Storybook pointer check confirms pointer-only reveal, transparent
stationary icons, Regular/Solid switching and accent on icon hover. Emulated
Reduced Motion confirms a 0s transition. Manual screenreader, theme and zoom
acceptance remain release requirements.

## Three-line scope — 2026-12-08

**READY** for the three-line extension in the current specification. The user
confirmed the appearance API and sender/info/status slots, plus text-3 instead
of Bodywork muted for small secondary text. Source: current Bodywork index.html
“Dreizeilig” and tobit-ds.css list-item rules, including current, attachment,
status and plain examples. Token mapping, native owners, slots, clamping,
keyboard/focus and Reduced Motion are specified. Stories ThreeLine and
ThreeLineConstrained provide executed browser evidence for geometry, current
state, native keyboard focus, separate trailing controls, ellipsis, two-line
clamping and constrained 320px layout. List unit cases cover native
contracts, callbacks, slots/ref forwarding, appearance values and invalid
placement. Type checks cover the enum and literal API; package build and
documentation checks pass. These automated checks do not replace manual
screenreader, density, Light/Dark and zoom acceptance. The compact API and
visual contract remain unchanged. No unresolved DESIGN REVIEW item remains
within this confirmed scope.

## Bodywork review, 2026-12-03

Checked #karten .row-anim; row hover uses the micro duration and enter curve. The component stories listed in the specification are the runtime examples. The [December audit](../bodywork-audit-2026-12-03.md) distinguishes property comparisons from manual acceptance.
# Hover-action popups — 2026-12-08

READY for the shared popup-action scope defined in List and MessageBubble
specifications, explicitly confirmed by the user. This scope includes native
sibling trigger ownership, visible actions during portal interaction and the
nonmodal content focus/dismissal contract. Existing List geometry is unchanged.

Executed evidence: `Core/List:PopupActions` covers selection-list, inline
DateTimePicker and custom form content, keyboard entry/traversal/exit, Escape,
outside dismissal and row visibility while focus is in the body portal.
Shared popup unit cases verify independent callbacks, cancellation, focus
restoration and unmount cleanup for both List and MessageBubble. Package build,
type, lint and documentation checks pass; manual screenreader/theme/zoom
acceptance remains required.
# Dynamic hover-action background — 2026-12-08

READY for the user-confirmed inheritance of Item's current background color
through the clipping viewport to the action row. No separate overlay state
colors or public API are introduced. The viewport remains visually transparent
while inactive without removing action buttons from keyboard navigation.


### LIST-015 · READY · 2026-12-22

List.Item erhält appearance responsive für statische Einträge. Bis 320 px Zeilenbreite wechseln Aktionen rechtsbündig in die nächste Zeile.

[Bodywork reference](https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo) checked on 2026-12-22 for package and usage states. Apply the existing component tokens and the confirmed settings decision for states outside that reference. Storybook evidence: ResponsiveActions, NarrowActions. No unresolved design review for this scope.


## LIST-022 · READY · 2026-12-22

Core/List NarrowTitles. Responsive only. Keep k16 margins and k12 spacing. At up to 320px allow Leading its own line when text needs room. Prefer language-based hyphenation, anywhere as final fallback including amounts. Test 255px rows, zoom and localized content.

User-confirmed extension to the existing Bodywork mapping. DesignSystem returned HTTP 404. No pending design review, new motion or change to other native prop/ref contracts.

## LIST-023 · READY

Der Nutzerauftrag definiert Dicke und Farbe der Trennlinie zwischen
List.Items. Das CSS nutzt den vorhandenen Theme-Token. Die Linie berührt
weder Semantik noch Fokus, Aktionen oder Zeilenmaße. Die Story
Core/List Default zeigt die Linie zwischen zwei Einträgen.
