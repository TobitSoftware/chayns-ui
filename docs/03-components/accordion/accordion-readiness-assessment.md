# Accordion and AccordionGroup — Component Implementation Readiness Gate

## Gate Metadata

- Component Name: Accordion and AccordionGroup
- Component Category: Core
- Component Specification: `accordion-specification.md`
- Specification Status: READY FOR IMPLEMENTATION
- Relevant Decision IDs: CORE-001–007, CORE-015–017, ACC-002–011, MOTION-001–010, A11Y-001–007, DENSITY-001–006, DIST-014–016
- Foundation Dependencies: token transfer for `--surface`, `--border`, `--accent`, `--text`, `--text-3`, `--muted`, `--hover`, `--fs-body`, `--fs-caption`, `--icon`, `--k10`–`--k16`, focus-ring tokens; motion contract permitting `grid-template-rows`
- Related Components: Card, List
- Review Context: Design System corrected Wrapped description/examples and disclosure markup transferred from `tobit-ds.css` and inline examples; user confirmed automatic Wrapped detection with no `isWrapped` prop and authorized Milestone-1 implementation
- Gate Date: 2026-08-21
- Gate Result: READY

## Gate Checks

| # | Check | Result | Evidence / Reason |
|---|---|---|---|
| 01 | Specification Exists | PASS | Normative Accordion/AccordionGroup specification exists in this directory. |
| 02 | Specification Status | PASS | READY FOR IMPLEMENTATION with zero blockers. |
| 03 | Source Decisions | PASS | Design System disclosure markup and repository decisions cited. |
| 04 | Component Category and Boundary | PASS | Generic disclosure UI is Core; no business/chayns API behavior. |
| 05 | Purpose and Selection Boundary | PASS | Accordion vs Tabs vs always-visible content is explicit. |
| 06 | Anatomy and Composition | PASS | Root/header/panel structure and group wrapper fixed; presentations defined. |
| 07 | Semantic Contract | PASS | Native button header, labelled region panel, decorative chevron, native disabled. |
| 08 | Public API Contract | PASS | `AccordionProps`/`AccordionGroupProps`, controlled/uncontrolled, native root props/refs, no `isWrapped`. |
| 09 | DOM Contract | PASS | One root div owns native props/ref, one header button, one region panel; group wrapper div owns native props/ref. |
| 10 | Variants | PASS | Presentation derived from context; no invented color variants. |
| 11 | Local Size Variants vs Density | PASS | No local S/M/L; spacing/text resolve via density tokens. |
| 12 | State Model | PASS | collapsed/expanded/hover/focus-visible/disabled complete. |
| 13 | State Combinations | PASS | ACC-020 limits hover to enabled, collapsed headers. Browser coverage uses the standalone, wrapped, search and disabled stories. Group exclusivity and collapsed panel accessibility are defined. |
| 14 | State Ownership | PASS | Accordion or group owns open state; controlled/uncontrolled defined. |
| 15 | Context Dependencies | PASS | Internal depth and group contexts documented as non-public. |
| 16 | Token Availability | PASS | All consumed variables exist in generated baseline CSS. |
| 17 | Density | PASS | Header/content padding, gaps and text sizes resolve through `--sf` tokens. |
| 18 | Color and Theme | PASS | Only resolved variables; state not conveyed by color alone. |
| 19 | Typography | PASS | Title `--fs-body`/weight 600 open; content `--fs-body`/1.55/`--text-3`; wrapped chevron `--fs-caption`. |
| 20 | Accessibility | PASS | `aria-expanded`/`aria-controls`/labelled region; collapsed content removed from AT/tab; visible focus. |
| 21 | Keyboard | PASS | Native Tab/Enter/Space toggle; collapsed panel not tab-reachable; disabled skipped. |
| 22 | Focus | PASS | `:focus-visible` softened-accent `box-shadow` ring; no focus stealing on toggle. |
| 23 | Motion | PASS | ACC-013 uses a measured grid row with the existing motion tokens, immediate inert on close and reduced-motion bypass. |
| 24 | Internationalization and Content | PASS | Consumer-resolved localizable title/content; no fragments; no local font shrinking. |
| 25 | Responsive and Layout | PASS | Fills inline size; title shrinks, chevron keeps size; content reflows. |
| 26 | Container Interaction | PASS | Container owns standalone stacking; group joins items; wrapped sits in content padding. |
| 27 | Loading and Async | N/A | Not supported; consumer renders panel content. |
| 28 | Error / Invalid | N/A | Accordion owns no validation/error state. |
| 29 | Dependencies | PASS | React peer only; explicit token/Core CSS; host FontAwesome chevron; no runtime deps. |
| 30 | Escape Hatches and Overrides | PASS | className/id allowed; disclosure a11y contract and native header semantics protected. |
| 31 | Test Contract | PASS | Wiring, toggle, controlled, auto-wrapped, disabled, group exclusivity/controlled and SSR cases implemented. |
| 32 | Visual Verification Contract | PASS | Presentations across states and light/dark defined. |
| 33 | AI Usage Contract | PASS | Selection, context and forbidden assumptions (no isWrapped) are explicit. |
| 34 | Open Decisions | PASS | No blocking OPENs; multi-open group and built-in sorting out of scope. |
| 35 | Repository Preconditions | PASS | Workspace, tokens, Core build, tests and Storybook are green. |
| 36 | Required Reviews / Approvals | PASS | User confirmed auto-Wrapped (no isWrapped) and authorized implementation. |
| 37 | Implementation Plan Is Decision-Free | PASS | Tasks map directly to the complete specification. |

## Blocking Items

No blocking items.

## N/A Justifications

- Checks 27, 28: Accordion is a disclosure surface with no async loading or validation/error behavior of its own.

## Final Assessment

- Total PASS: 35
- Total N/A: 2
- Total BLOCK: 0
- Gate Result: READY

This READY result authorizes implementation only for the Accordion and AccordionGroup contracts in the referenced specification.

## Nested groups — confirmed 2026-10-06

The user confirmed AUDIT-003: a group inside Accordion.Content retains one shared
12px frame and separator lines, with the existing Wrapped compact header/content
spacing and inherited content indentation. Grouped items have no individual frame
or radius. Nesting and group state are independent. Accordion.Content clears the
enclosing group context; a group inside it creates its own exclusive state, while
standalone nested disclosures remain independent. Native keyboard, focus, labels,
inert regions, controlled/uncontrolled props and reduced-motion contracts stay unchanged.
Bodywork standalone/grouped/wrapped states and token mapping were checked 2026-10-06;
this combined geometry is an explicit user-approved reference extension.
READY covers this nested combination. Acceptance: switching nested items closes
only the prior nested item, never its enclosing item; an ungrouped nested item
does not join an ancestor group. Storybook evidence: Core/Accordion:NestedGroup.

## Global icon rule follow-up — 2026-10-06

READY remains the existing component contract with ICON-001–003 consistently
applied to owned action/information glyphs. Existing internal wrappers and native
owners determine Regular/Solid; API, token mapping, focus, events and geometry stay
unchanged. Bodywork/global source checked 2026-10-06; states and findings are in the
[icon rule review](../icon-rule-review-2026-10-06.md). No new design-review gap.

## Wrapped content alignment · READY · 2026-12-18

ACC-017 confirms the parent content inset checked in Bodywork on 2026-10-07
for every Wrapped Accordion and nested group. The specification covers
canonical composition in one Content, compatible direct nesting, token
mapping including Leading, and one inset per level. Acceptance covers
Wrapped, NestedGroup and InsetGroupWithFields. The native panel region/ref,
group exclusivity, keyboard contract and Reduced Motion carry through.

## Controlled search scope — READY, 2026-12-03

ACC-012 confirms the consumer-controlled input and retains the native
disclosure. The Bodywork search example fixes placement, 44% width, spacing,
pill, colors and entrance tokens. The specification covers the compatible
native input props and ref, naming, focus, closed state and reduced motion.
Core/Accordion WithSearch exercises this contract. No unresolved design item
blocks this bounded update.


## Dynamic disclosure and nested alignment · READY · 2026-12-17

ACC-013 authorizes correcting the old Bodywork motion, including removing
its pinned close state and header offsets. Keep native button, region,
inert, controlled-state and reduced-motion behavior. Use the existing
grid-row exception and existing motion tokens. Accordion.Content provides
its existing inset and Leading geometry. ACC-017 defines nested placement.
Bodywork live DesignSystem returned HTTP 404 on 2026-12-17. Use the previously
checked Bodywork geometry and tokens, with the explicit motion and nested
composition corrections in the specification. Verify dynamic content,
rapid reversal, independent groups, scroll, field labels, focus, and reflow
in the Accordion browser stories.

Chromium reproduced a 3,434 CSS-pixel displacement of the next header when
the loading view was replaced during opening. After switching to grid-row
motion, the light and dark browser stories passed the insertion, reversal,
bottom-of-scroll and independent-group checks. The narrow composition story
verified the selected ComboBox label, alignment of the three-level
inset and keyboard traversal through both fields and the nested headers.
The static browser checks verified immediate open and closed geometry with
native Reduced Motion in Chromium and WebKit.

## Motion continuity · READY · 2026-12-17

ACC-015 and ACC-016 authorize late-content transitions, continuous group
switches at the bottom of a scroll container, nested motion coordination
and shared timing for the chevron and the disclosure. They use the existing
grid-row exception, duration and easing tokens. The previously checked
Bodywork geometry, accessibility, and layout contracts remain applicable.

Measured on the Core build at 360 CSS px in Chromium 151 and WebKit 26.5.
For a 3,128 px increase in content height after opening, the largest
single-frame header displacement fell from 3,128 px to 513 px in
Chromium and 496 px in WebKit. When switching groups from a scroll position
of 749 px, the largest single-frame scroll displacement fell from 749 px
to 129 px and 130 px, respectively. The following header moved at most
22 px and 23 px per sampled frame in that scroll scenario, compared with
599 px and 596 px previously. An overlapping nested open started one
parent animation per browser, compared with 18 before. Reduced Motion
applied the final geometry immediately without panel or chevron animations.

The Motion Frames story and static Storybook browser checks cover both
motion preferences. They sample the next header and scroll position via
`requestAnimationFrame` for late insertion, insertion during opening,
a group switch at the bottom, nested opening, and reversal.

## Composition spacing · READY · 2026-12-18

ACC-018 covers the checked Bodywork Accordion and Settings layouts, the search
inset and correct open emphasis per item. See both specifications for token
mapping. Verify ChangingContent (light and dark), MotionFrames, Wrapped,
InsetGroupWithFields, WithSearch and the independent accordions in Popup's
AccountPanel. Check heading and frame gaps, content edges and search rows.
No API or motion change. No open design review for these corrections.

The 2026-12-18 recheck loaded the live reference after retrying a 404.

## Leading alignment · READY · 2026-12-18

ACC-019 corrects the extra slot width and gap previously added for non-list
headers. Bodywork's optional avatar example and both content padding rules
were checked on 2026-12-18. See the specification for token mapping. This
changes only inline placement. API, motion, keyboard and focus stay intact.
InsetGroupWithFields exercises Leading at two levels and keyboard traversal.
Compare the fields and nested frames with the actual slot edges and the
outer frame. Checking only siblings missed a 48px horizontal scroll at
320px in Chromium. Check overflow at 320px with density L in Chromium and
WebKit. No unresolved design review for these insets.

## ACC-021 — READY, 2026-12-21

Bodywork [Accordions](https://tappqa.tobit.com/Bodywork/DesignSystem/#accordions)
and its hover and no-hover CSS confirm k28 menu, k16 grip and inset, k10 gap,
muted icons and the trailing shift. User confirmation extends these actions to
open, wrapped and search heads. The specification fixes native props, focus,
touch, reduced motion and ownership. Core/Accordion:HeaderActions must cover
independent disclosure, menu, keyboard and application-owned movement.
No blocking design review remains for these slots. Built-in sorting stays outside scope.

## ACC-022 — READY, 2026-12-21

At 320px viewport width the wrapped head in HeaderActions has about 210px.
Bodywork has no combined reference. The user confirmed a full second row
for the open search at limited width. Check the existing k16 insets and k10
bottom space in the touch test. Keep the wide 44% layout and focus order.

## Settings review · 2026-12-22

[Bodywork mapping and confirmed decisions](../../02-design-system/settings-review.md). NestedForm and HeaderActions cover closed titles at 400 and focus return. Existing motion and reduced-motion behavior remain unchanged.

### Settings · READY · 2026-12-22

ACC-023. Optional boolean add on Accordion (shorthand) or Accordion.Head (compound) replaces the decorative chevron with a static fa-plus in both states. Keep the existing k16 or wrapped k14 slot, panel animation, reduced motion, disabled state, native button, ARIA, grouping and focus. No additional leading symbol is needed. Verify AddLocation and AddLocationCompound, including keyboard toggles and alignment. Confirmed user decision supplementing [Bodywork Settings](https://tappqa.tobit.com/Bodywork/Designsystem/#/leitfaeden/settings). No pending design review for this scope.


## ACC-022 · READY · 2026-12-22

Core/Accordion NestedReorder. ACC-021 remains the default. Group reorder provides the grip instead of dragHandle for stable id children. ACC-026 supersedes the unconditional action row up to 320px. Retain hover, focus and coarse pointer visibility and search placement. Preserve k10/k16 spacing and visible focus. Use lang hyphenation. See AccordionGroup for interaction.

User-confirmed extension to the existing Bodywork mapping. DesignSystem returned HTTP 404. No pending design review, new motion or change to other native prop/ref contracts.

## ACC-024 · READY

Die Nutzerkorrektur vereinheitlicht die Listenhöhe auf Basis der bestehenden
Bodywork-Listenreferenz (`k38` Leading und vorhandenes Kopf-Padding).
Der Textbereich reserviert `k38` mit dem Zeilenabstand der List. Die Story
Core/Accordion List vergleicht Bild und Titel mit Bild, Titel und Untertitel,
auch nach einem Wechsel des geöffneten Eintrags. Keine neue API oder Motion.

## ACC-025 · READY · 2026-12-28

Jannik confirmed the trailing edge at both depths using the existing Bodywork
insets from ACC-019 and the action states reviewed for ACC-021. Compare badge
edges in Core/Accordion:AlignedBadges at rest (`--k16`, wrapped `--k12`) with
inline and stacked controls. Check clearance on hover and focus, including
reduced motion. No open design review.

## ACC-026 · READY · 2026-12-28

Jannik confirmed the 180 px threshold for the combined state absent from
Bodywork. Keep the ACC-021 control sizes, `--k10` separation, `--k16` action
inset and ACC-022 search row. Verify Core/Accordion:ResponsiveActions at 207,
286, 320 and 321 px and around the measured boundary for menu and grip.
Check long German labels, subtitle, avatar, search, overflow, focus, touch,
density and reduced motion alongside HeaderActions and NestedReorder.
No open design review.

## ACC-027 · READY · 2026-12-28

Jannik confirmed the single IconButton uses the menu geometry from the
Bodywork Accordions review of 2026-12-21 (ACC-021). Reuse `--k28`, 8 px
radius and `--fs-body` without changing variant colors, grip or motion.
Check DeleteAction and DeleteActionDark against the menu and plain header,
including keyboard, hover, touch targets, disabled and loading states.
ResponsiveActions covers the nested grip, density changes and ACC-026 reflow.
No new API or open design review.
