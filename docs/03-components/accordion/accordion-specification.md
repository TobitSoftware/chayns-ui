---
{
  "name": "Accordion",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Use independent disclosures for sections that may open separately; use the list appearance for a two-line message-like entry that expands rather than navigates."
  ],
  "doNotUseWhen": [
    "Do not group logically exclusive entries without AccordionGroup, hide information everyone must see, nest equivalent content unnecessarily, or build a sequential workflow with disclosures."
  ],
  "alternatives": [
    "Tabs",
    "Card",
    "List"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-21",
  "stories": [
    "Core/Accordion:Standalone",
    "Core/Accordion:NestedForm",
    "Core/Accordion:AddLocation",
    "Core/Accordion:AddLocationCompound",
    "Core/Accordion:HeaderActions",
    "Core/Accordion:AlignedBadges",
    "Core/Accordion:HeaderActionFocus",
    "Core/Accordion:WithSearch",
    "Core/Accordion:ResponsiveActions",
    "Core/Accordion:SearchHeaderHover",
    "Core/Accordion:DefaultOpen",
    "Core/Accordion:Grouped",
    "Core/Accordion:Wrapped",
    "Core/Accordion:Disabled",
    "Core/Accordion:List",
    "Core/Accordion:NestedGroup",
    "Core/Accordion:DirectFormFields",
    "Core/Accordion:ChangingContent",
    "Core/Accordion:ChangingContentDark",
    "Core/Accordion:InsetGroupWithFields"
  ],
  "combinations": [
    "AccordionGroup",
    "TextField",
    "List",
    "Button"
  ]
}
---
# Accordion and AccordionGroup — Component Specification

## Selection guide

Use when: Use independent disclosures for sections that may open separately; use the list appearance for a two-line message-like entry that expands rather than navigates.

Do not use when: Do not group logically exclusive entries without AccordionGroup, hide information everyone must see, nest equivalent content unnecessarily, or build a sequential workflow with disclosures.

Alternatives: Tabs, Card, List.

## Metadata — Required

- Component Name: Accordion and AccordionGroup
- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Owner / Responsible Area: chayns UI Core
- Design Reference: chayns Design System Accordions (corrected Wrapped description and examples), inline example markup and `tobit-ds.css` (`.row-anim`, `grid-template-rows` disclosure, surface/border tokens), inspected 2026-08-21
- Relevant Decision IDs: CORE-001–007, ACCORDION-001–006, MOTION-001–003, A11Y-001–007, DENSITY-001–005, DIST-012–013
- Foundation Dependencies: token catalogue transfer (`--surface`, `--border`, `--accent`, `--text`, `--text-3`, `--muted`, `--hover`, `--fs-body`, `--fs-caption`, `--icon`, `--k10`–`--k16`, focus-ring tokens), density matrix, motion contract, generated `@chayns-ui/tokens` subset
- Related Components: Card (surface language), List
- Last Reviewed: 2026-08-21

## Purpose — Required

Accordion is a single disclosure: a header button that expands and collapses an associated content region. AccordionGroup coordinates several Accordions so that at most one is open at a time and renders them as one joined surface. The components own presentation, disclosure interaction and generic accessibility only — no data fetching or business logic.

## Use When — Required

Use a standalone Accordion for an independent expandable section. Use AccordionGroup for a set of mutually exclusive sections (for example an FAQ). Nest an Accordion inside another Accordion's content to get the automatically detected Wrapped presentation.

## Do Not Use When — Required

Do not use Accordion for primary navigation, for tab-like switching between peer views (that is Tabs), or for always-visible content. Do not create a separate "WrappedAccordion" component — wrapping is detected automatically from nesting.

## Related Components and Selection Boundaries — Conditional

Three presentations exist, all from one Accordion component:

- Standalone: independent; own surface with border and radius `12px`.
- Grouped: inside an `AccordionGroup`; one shared surface (radius `12px`), items separated by top borders, mutually exclusive open state.
- Wrapped: an Accordion rendered inside another Accordion's content; indented, radius `10px`, more compact spacing.

Grouping (exclusivity) and Wrapped (nesting) are independent mechanisms. Wrapped is not an explicit prop.

## Anatomy — Conditional

- Accordion root: `<div class="chayns-accordion chayns-accordion--{standalone|grouped|wrapped}">`, plus `--open` and `--disabled` modifiers. Compatible native `div` props and the public ref target this root.
- Header: public `Accordion.Head` rendering one native `<button class="chayns-accordion__header">` with a decorative chevron and the compound parts `Accordion.Head.Leading`, `Accordion.Head.Content` and `Accordion.Head.Trailing`.
- `Accordion.Head.Content` owns the `title` and optional `subtitle` text rows. Leading and trailing parts are non-interactive layout slots; independent actions are not placed inside the native header button.
- Panel: public `Accordion.Content` rendering `<div class="chayns-accordion__panel" role="region">` with an inner overflow wrapper. Explicit Content children use the padded `chayns-accordion__content` wrapper; all panel children receive the next nesting depth.
- AccordionGroup root: `<div class="chayns-accordion-group">` wrapping grouped Accordions. Compatible native `div` props and the public ref target this root.

## Semantic Contract — Conditional

The header is a native `<button aria-expanded aria-controls>`; the panel is a `role="region"` with `aria-labelledby` pointing at the header. The chevron is decorative (`aria-hidden`). The header's visible title is its accessible name. Disabled uses native `disabled` on the header button.

## Variants — Required

The default and list appearances are the confirmed Bodywork presentations; standalone, grouped and wrapped surface behavior remains derived from context. There are no color/emphasis variants.

## Local Size Variants — Conditional

None. No S/M/L prop. Global density controls spacing and text size through resolved tokens.

## States — Conditional

- collapsed (default): panel height 0, content hidden from AT and tab order.
- expanded (`--open`): panel height auto, chevron rotated 90°, title emphasized (weight 600), content visible.
- hover (pointer devices, collapsed and enabled only): `--hover` header background. It clears immediately when the item opens, including headers with search (ACC-020).
- focus-visible: softened-accent `box-shadow` ring on the header (`--focus-ring-size`, `rgba(var(--focus-ring-rgb), var(--focus-ring-alpha-strong))`), matching the Button focus contract.
- disabled: native `disabled` header, muted chevron and title (`--muted`), no hover/toggle.

## State Priority and Combination Matrix — Conditional

`disabled` suppresses hover and toggling. `focus-visible` applies in both disclosure states and may coexist with hover while collapsed. In a group, opening one item closes the previously open item (exclusive). Collapsed panels are removed from tab order and the accessibility tree via the inner wrapper's delayed `visibility: hidden`.

## Public API Contract — Required

```ts
interface AccordionProps {
  title: React.ReactNode;
  children?: React.ReactNode;
  open?: boolean;            // controlled; ignored inside a group
  defaultOpen?: boolean;     // uncontrolled; ignored inside a group
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  id?: string;               // wires header/panel and identifies the item in a group
  className?: string;
}

interface AccordionGroupProps {
  children?: React.ReactNode;
  openId?: string | null;        // controlled open item id
  defaultOpenId?: string | null; // uncontrolled initial open item id
  onOpenChange?: (openId: string | null) => void;
  className?: string;
}
```

Outside a group, an Accordion is controlled (`open`/`onOpenChange`) or uncontrolled (`defaultOpen`). Inside a group, the group owns the open state and identifies the item by its `id` (falling back to a generated id). There is no `isWrapped` prop; Wrapped is detected via nesting context.

## Native Props and DOM Contract — Conditional

Each Accordion renders one root `div`, one native header `button`, and one panel `div[role=region]`. Compatible native `div` props and refs belong to the root; disclosure props remain component-owned. The header/panel are wired via generated or provided ids (`{id}-header`, `{id}-panel`). AccordionGroup follows the same root `div` contract.

## Composition — Required

Accordion composes `Accordion.Head` and `Accordion.Content`. The `list` appearance uses the Bodywork two-line row geometry: `k12/k16` header padding, a `k38` leading area, `fs-meta` subtitle and a panel inset that remains fixed at the chevron/leading column regardless of the leading content. The subtitle uses `--text-3` rather than Bodywork's `--muted` value because the latter does not meet the confirmed WCAG 2.2 AA threshold at this size. Nest Accordions inside the parent's `Accordion.Content` alongside ordinary content. The inner Accordion reads an incremented depth from context, renders Wrapped and aligns with the parent content inset. AccordionGroup composes Accordion children and shares exclusive open state via context.

## Context Dependencies — Required

Two internal React Contexts:

- Nesting depth context (default 0): each open panel provides depth+1 to its content; depth > 0 renders Wrapped. Not consumed by application code.
- Group context (present only inside AccordionGroup): provides `isOpen(id)` and `toggle(id)` so member Accordions share the group's exclusive open state.

These contexts are internal implementation details, not a public API.

## State Ownership — Required

Standalone/nested Accordion owns its open state (controlled or uncontrolled). Inside a group, AccordionGroup owns the single open-item id (controlled via `openId` or uncontrolled via `defaultOpenId`). `onOpenChange` reports intended changes; controlled consumers must apply the change to re-render.

## Design Tokens — Conditional

Surface `--surface`, border `--border`, accent `--accent` (chevron), text `--text` (title), `--text-3` (content), `--muted` (disabled), hover `--hover`. Type `--fs-body` (title/content), `--fs-caption` (wrapped chevron). Icon box `--icon`. Spacing `--k10`/`--k12`/`--k14`/`--k15`/`--k16`. Radius `12px` (standalone/group) and `10px` (wrapped) are confirmed Design System evidence. Focus tokens as in the Button contract.

## Density Contract — Conditional

Header/content padding, gaps and text sizes resolve through global `--sf` at S/M/L via the referenced `--k*`/`--fs-*`/`--icon` tokens. Radius, colors and focus are density-independent.

## Color and Theme Contract — Conditional

Only resolved variables are consumed; they resolve per theme (light, dark, high contrast, color deficiency). The open/closed state is not conveyed by color alone — it is also conveyed by chevron rotation, title weight and `aria-expanded`.

## Typography Contract — Conditional

Title uses `--fs-body` and `--text`; open title uses weight 600. Content uses `--fs-body`, line-height 1.55 and `--text-3`. Wrapped chevron uses `--fs-caption`.

## Accessibility Contract — Required

Header is a native button with `aria-expanded` and `aria-controls`; the panel is a labelled `role="region"`. Collapsed content is removed from the accessibility tree and tab order (delayed `visibility: hidden`) so hidden interactive content is not reachable. State is conveyed by `aria-expanded`, chevron rotation and title weight (not color alone). Focus is visible on the header; disabled headers are removed from activation. No positive tabindex, no focus trap, no programmatic focus stealing.

## Keyboard Contract — Conditional

Native button semantics: Tab/Shift+Tab move to/from the header; Enter and Space toggle the header. When collapsed, interactive content inside the panel is not tab-reachable. Disabled headers are skipped.

## Focus Contract — Conditional

Header uses `:focus-visible` with the softened-accent `box-shadow` ring. No programmatic focus management; toggling does not move focus.

## Independent header actions (ACC-021)

Bodywork [Accordions](https://tappqa.tobit.com/Bodywork/DesignSystem/#accordions),
checked 2026-12-21. Optional `Accordion.Head` props in tab order after the
disclosure and any active search field:

- `actions?: ReactNode` accepts independently labelled controls such as ContextMenu or buttons.
  Each owns its events, focus and accessible state. ContextMenu retains Escape and focus return.
- `dragHandle?: AccordionHeadDragHandleProps` forwards native button props, events and ref
  to a separate type=button with a required localized aria-label. Core owns type,
  children and icon. The application owns moving the whole Accordion, stable keys,
  keyboard operation, focus retention, announcements and a single-pointer alternative.

Neither slot activates the disclosure. Disabled Accordions omit both. All presentations,
including wrapped and search, reveal actions on header hover or focus within, keep
them visible for an expanded menu and show them continuously on touch. Expanded
headers stay transparent. Keep the title wrappable and actions clear of search at zoom.
Use k16 end inset, k10 gap, k28 square muted menu (8px radius, fs-body),
muted fa-grip-dots-vertical at icon size in k16 with ≥24px hit area and grab cursor.
Use visible button focus rings. On the first level, move trailing information by the controls width plus
k10 (64px for both at M). See ACC-025 for the wrapped inset. Opacity and transform use dur-micro and ease-enter,
immediate with reduced motion. Verify in Core/Accordion:HeaderActions.

ACC-022 (2026-12-21) extends only heads combining search and actions.
At the 320 CSS pixel reflow size or narrower, measured on the Accordion
itself, the open search spans a second row with the existing k16 inline and
k10 bottom insets. Keep native controls and tab order stable across resize.

## Controlled header search

ACC-012 confirms the Bodywork search example. The optional
`Accordion.Head.search` prop accepts explicitly labelled native input props
with a string `value` and an `onChange` handler. It targets the input, including
its ref and native keyboard events. The component fixes `type="search"` and
owns its disabled state while the panel is closed. Consumers may also disable
the input. The consumer provides the localized name, owns the value and
filtering, and can render matching results in the panel. Collapsing the panel
does not write or clear the value or fire a change event. The field is a sibling
of the native disclosure button and cannot toggle it by click or keyboard.
When visible, the field follows the trigger in tab order and shows a focus ring.
Closing while the input has focus restores focus to the trigger. Otherwise it
does not move focus. The decorative search icon stays out of the accessible name.

Bodywork `#accordions`, search example, checked 2026-12-03. Reference: 44%
field width, k10/k16 header insets, k12 header gap, k6/k12 search insets, k8
search gap, 1.5px input-border, pill and fs-meta. The fixed percentage lets
the title wrap and the input shrink at zoom or in a narrow layout. Opacity
uses dur-short/ease-enter. The k8 exit translation uses the disclosure spring.
Reduced motion snaps the search to its final state. The closed field is inert
and hidden from assistive technology even while it fades. Storybook
`Core/Accordion:WithSearch` verifies keyboard and pointer isolation, hiding,
and value retention.

## Motion Contract — Required

ACC-013 supersedes the pinned transform-based disclosure documented for
Bodywork `#accordions` and `TDSMotion.disclose` on 2026-12-03. The panel
animates its actual grid row from the current visible block size to its
intrinsic size or zero. Subsequent headers move with normal layout.
Opening and reversing use the current size, and an intrinsic resize
during opening retargets from the current row. Closing follows the
current row to zero without reserving the previous expanded size.
Use existing `--dur-medium` and `--ease-enter` for the disclosure.
The chevron shares the row timing for disclosure and reversal. Clip while
the row moves or is closed. Fully open panels match their measured content
height and allow the fields' visible focus indicators. Closed content is inert and hidden
from assistive technology immediately. Reduced motion and initial renders
use the final geometry immediately.

## Internationalization and Content Contract — Conditional

`title` and `children` are consumer-resolved localizable content; the component makes no locale/direction assumptions and composes no sentences from fragments. Longer/localized titles are not shrunk by local font resizing.

## Responsive and Layout Behavior — Conditional

Accordion fills its container's inline size. The title flexes and can shrink (`min-inline-size: 0`); the chevron keeps its intrinsic size. Content wraps and reflows; open height is driven by content.

## Container Interaction — Conditional

Standalone accordions do not own external spacing between siblings — the container owns stacking spacing. Grouped items are joined by the group's shared surface and internal separators. A Wrapped accordion or nested group shares the parent panel's inline content inset. Each subsequent level uses its own parent's inset (ACC-017).

## Loading and Async Contract — Required

Not supported. Consumers render whatever content they have inside the panel.

## Error Contract — Conditional

Not applicable; Accordion owns no validation or error presentation.

## Performance Characteristics — Conditional

Accordion animates a single grid row through the Web Animations API and observes its natural content only to retarget an active opening. Accordions and groups tree-shake independently.

## Dependencies — Required

React peer only; token/Core CSS for `chayns-accordion`. Host-supplied FontAwesome Classic for the chevron glyph. No runtime dependencies, no bundled icon runtime.

## Non-Goals — Required

No `isWrapped` prop, no separate WrappedAccordion component, no multi-open group mode toggle in Milestone 1 (group is exclusive), no animation of non-permitted layout properties, no controlled focus movement on toggle.

## Escape Hatches and Overrides — Required

Consumers may add `className` and `id`. They must not defeat the disclosure accessibility contract (for example by forcing panel visibility while `aria-expanded` is false) and must not replace native header semantics.

## Examples — Recommended

- Standalone Accordion (open by default).
- AccordionGroup of exclusive FAQ items.
- Wrapped: an Accordion nested inside another Accordion's content.
- Disabled Accordion.

## Do / Don't — Recommended

- Put nested Accordions and AccordionGroups inside the parent's single `Accordion.Content` with its ordinary content. The component applies the content inset at each level, including when Leading is present.
- Don't build a separate wrapped component or pass a wrapped flag.

## Test Contract — Required

- Header button wired to a labelled region panel via ids.
- Uncontrolled toggle updates `aria-expanded` and the `--open` class.
- Controlled `open` is respected and `onOpenChange` reports the intended next state.
- Standalone renders `--standalone`; nested renders `--wrapped` automatically.
- Disabled does not toggle.
- AccordionGroup keeps items mutually exclusive, renders `--grouped`, and supports controlled `openId`.
- Server-renders without error.

## Visual Verification Contract — Conditional

Standalone, grouped and wrapped presentations in collapsed/expanded/hover/focus/disabled across light and dark reference modes.

## AI Usage Contract — Required

### Use when
An expandable section (standalone), a set of exclusive sections (group) or a nested disclosure (wrapped) is needed.

### Do not use when
Peer-view switching (Tabs) or always-visible content is needed.

### Required context
Localized `title` and panel content; a stable `id` per item when using a group.

### Forbidden assumptions
No `isWrapped` prop, no separate wrapped component, no multi-open group, no color-only state.

### Related decisions
ACCORDION-001–006.

## Open Decisions — Required

None blocking. Multi-open group mode and built-in sorting are explicitly out of Milestone 1 scope.

## Readiness Assessment — Required

See `accordion-readiness-assessment.md`. Gate result: READY.

## Specification Change Rules — Required

Any new presentation, group mode, wrapped prop, header action or animated property requires a new decision and a specification update before implementation.

## Foundation audit — 2026-10-06

Public Head.Leading, Head.Content and Head.Trailing forward compatible span props
and native span refs. Head.Content owns its semantic title/children fields; these
collide with the native title attribute and are explicitly excluded. The leaf slots
retain their documented Parent and do not introduce new component anatomy.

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

Owned action glyphs follow ICON-001–003: Regular at rest/disabled and Solid on
enabled hover/active; informational markers stay Regular. The existing internal
renderers use wrappers to remain stable under Font Awesome SVG replacement. Public
props, token geometry, native events and focus ownership remain unchanged. The
[icon rule review](../icon-rule-review-2026-10-06.md) records owner-specific findings
and consumer-content boundaries.

## Content spacing and Wrapped placement · ACC-017 · 2026-12-18

Place ordinary content and any nested Accordion or AccordionGroup together in
the parent's single `Accordion.Content`. The outer edge of each Wrapped
Accordion or group frame always aligns with the ordinary content of the same
panel. Use the existing appearance- and density-specific inline content inset,
independent of the Leading slot. Apply the inset once per panel at
each level. Lists and text may appear between nested sections.

Existing directly nested accordions and groups receive the same horizontal
inset automatically, including inside neutral layout wrappers. A standalone
List placed directly in a panel retains its existing panel placement. In the
reverse composition, Accordion and AccordionGroup belong directly below
`List.Item`, outside its interactive Action and text Parts.

`Accordion.Content` owns the native panel props and ref, region ID, label and
collapse semantics. Sibling content remains in the same region and shares the
same depth and group reset. Header parts keep their separate header placement.
Grouping remains independent of nesting.

Bodywork's inspected example places nested structures in the parent inset.
ACC-017 restores this requirement for both standalone Wrapped items and group
frames. The Wrapped, NestedGroup and InsetGroupWithFields stories verify the
content edges through level three, including Leading and keyboard navigation.

## Motion continuity · ACC-015/016 · 2026-12-17

The panel keeps its last measured row until a new transition is installed.
This prevents the intermediate collapsed layout from clamping a scroll
container before the group transition starts. The actual row animates and
the browser clamps scroll to the current layout as it contracts. The
accordion does not assign application scroll positions.

An open panel animates discrete intrinsic height changes, including late
content after opening completes. Inline reflow resolves immediately.
An idle parent follows the geometry of an animating descendant. A moving
parent incorporates the descendant's height changes within its current
timeline. On reversal, the panel and chevron continue from their visible
positions. The remaining distance determines their shared duration using
the existing disclosure duration and easing.

Reduced Motion applies the final height and chevron immediately. Verify
header and scroll positions through discrete load, reversal, nested
opening and a group switch at the lower end of a scroll container.

## Composition spacing · ACC-018 · 2026-12-18

Checked [Bodywork](https://tappqa.tobit.com/Bodywork/Designsystem/) sections
`#accordions` and `#settings`, `tobit-ds.css` and `site.css`. The example
container owns the standalone stack (`.ds-stack`, k10). In a panel use
`.acc-sublist` spacing after preceding content (k12) and between adjacent
Wrapped frames (k8). A first child needs no introductory gap. Keep grouped
items joined. Only the expanded header receives open emphasis, including
when a closed item has an open ancestor. The existing ACC-007 radii and
documented open weights remain in force.

For the search example use the search panel bottom inset (k10), result rows
with k8 vertical padding, text-2 and a border-soft divider between results.
The application owns the result list. The header search and keyboard contract
remain unchanged. Preserve ACC-013/015/016 motion independently of Bodywork.

At narrow widths, constrain the panel grid to the available inline size.
Long labels and text may wrap within the remaining space. Keyboard traversal
must keep both content insets and the header chevron visible without scrolling
the frame horizontally. Leading icons inherit the header text color.

## Leading alignment · ACC-019 · 2026-12-18

The Bodywork `#accordions` examples and `tobit-ds.css` use a fixed start
edge after the chevron. The list example includes an optional avatar.
`.acc-content` uses k16 + k16 + k12 and `.acc-content--sub` uses
k12 + k14 + k10. The end insets are k16 and k12 respectively.
This applies to both `leading` and `Accordion.Head.Leading`, with or without
an image. Measure to the start of the slot, even if its glyph is centered.
The header text moves when Leading is present. The content, fields, nested
frames and subsequent levels retain their normal position.

## Settings review · 2026-12-22

Closed titles use body weight 400 even inside a bold ancestor. Only the expanded header owns the existing open weight. Actions remain visible during keyboard focus, menu expansion and focus return, including with prefixed CSS. Confirmed by the Settings request within the existing READY scope. [Bodywork Settings](https://tappqa.tobit.com/Bodywork/Designsystem/#/leitfaeden/settings) defines row typography and immediate updates. Existing geometry, motion and tokens remain unchanged.

### Settings · READY · 2026-12-22

ACC-023. Optional boolean add on Accordion (shorthand) or Accordion.Head (compound) replaces the decorative chevron with a static fa-plus in both states. Keep the existing k16 or wrapped k14 slot, panel animation, reduced motion, disabled state, native button, ARIA, grouping and focus. No additional leading symbol is needed. Verify AddLocation and AddLocationCompound, including keyboard toggles and alignment. Confirmed user decision supplementing [Bodywork Settings](https://tappqa.tobit.com/Bodywork/Designsystem/#/leitfaeden/settings). No pending design review for this scope.


## ACC-022 · READY · 2026-12-22

Core/Accordion NestedReorder. ACC-021 remains the default. Group reorder provides the grip instead of dragHandle for stable id children. ACC-026 supersedes the unconditional action row up to 320px. Retain hover, focus and coarse pointer visibility and search placement. Preserve k10/k16 spacing and visible focus. Use lang hyphenation. See AccordionGroup for interaction.

User-confirmed extension to the existing Bodywork mapping. DesignSystem returned HTTP 404. No pending design review, new motion or change to other native prop/ref contracts.

## ACC-024 · Einheitliche Höhe im Listenstil

Die einzeilige und die zweizeilige Darstellung nutzen in S, M und L
denselben regulären Kopfbereich. Der Textbereich reserviert `--k38`, passend
zum vorhandenen Leading-Bereich. Ein einzelner Titel sitzt mittig. Für Titel
und Untertitel gilt der Zeilenabstand 1.4 wie im List-Eintrag, damit beide
Zeilen in denselben Bereich passen. Das vorhandene Kopf-Padding kommt hinzu.
Längere Titel dürfen bei wenig Platz wie bisher umbrechen und den Kopf bei
Bedarf vergrößern. Der Untertitel behält seine vorhandene Ellipse.

## ACC-025 · Trailing alignment · 2026-12-28

With actions hidden, align the end of `Accordion.Head.Trailing` to the same edge
as a sibling without actions. Use the existing content end inset (`--k16` at
depth one, `--k12` when wrapped). For inline actions, move Trailing clear of
the controls on reveal using ACC-021 motion, immediately with reduced motion.
On a separate row actions take no horizontal space from the title. Keep
the action inset at `--k16` in both layouts. Verify Core/Accordion:AlignedBadges.

## ACC-026 · Action reflow · 2026-12-28

At up to 320 CSS px of Accordion content width, subtract the intrinsic action
strip width (including grip, gaps and end padding) and the existing `--k10`
separation. Keep controls inline if at least 180 CSS px remain for the
disclosure. Otherwise wrap actions onto their own end-aligned row with
`--k10` bottom padding. Hidden and visible controls occupy the same space.
At density M a menu needs 54 px including separation, a menu and grip 80 px.
Both fit at 286 and 320 px and wrap at 207 px. Keep the wide layout above 320 px.

Without CSS `sign()`, keep the separate action row through 320 px. Apply the
180 px calculation only when `@supports (order: sign(1px))` matches. Keep the
ACC-025 badge insets in both cases.

The action grid, search row and ACC-021 interaction states must also work
without CSS nesting or `:has()`. Determine the presence of actions during
render, including managed grips and disabled items. Hover and focus in the
panel must not reveal the parent actions.

Keep the open search on its own full row per ACC-022 and retain tab order,
language-aware hyphenation, SSR and ACC-021 visibility and motion. Resizing
the head or its controls must settle without alternating layouts. Verify
Core/Accordion:ResponsiveActions, NestedReorder and HeaderActions.

## ACC-027 · Single icon action · 2026-12-28

A direct `IconButton` in `Accordion.Head.actions` matches the ACC-021
Bodywork menu trigger in every density and depth. Use a `--k28` square,
8 px radius and `--fs-body` icon size. Keep the variant's foreground and
background, including hover, focus, disabled and loading states. Only the
menu trigger uses the muted action color. Leave other IconButtons and the
`--k16` grip with its extended target and `--k10` gap unchanged.

For equal content, inline actions must not change header height. Keep the
ACC-021 focus and touch behavior with a target of at least 24 × 24 CSS px,
ACC-025 counter alignment and ACC-026 reflow based on the measured width.
At M the inline thresholds are 234 px alone and 260 px with a grip.
Verify DeleteAction, DeleteActionDark and ResponsiveActions.

## Cursor (CORE-019)

Enabled Accordion.Head buttons show a pointer over the full trigger, including the title and chevron. Disabled headers retain the default cursor. The reorder handle keeps its grab cursor and the search input keeps its text cursor. General host button rules must not mask this feedback.

The entire highlighted surface of a collapsed search header belongs to the native disclosure button, including the insets and the space reserved for the hidden search field. The action strip remains separate. Opening restores the independent search target. Verify both edges and the bottom inset in SearchHeaderHover.
