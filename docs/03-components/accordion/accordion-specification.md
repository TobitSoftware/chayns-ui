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
  "checkedOn": "2026-10-07",
  "stories": [
    "Core/Accordion:Standalone",
    "Core/Accordion:WithSearch",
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
- hover (pointer devices): `--hover` header background.
- focus-visible: softened-accent `box-shadow` ring on the header (`--focus-ring-size`, `rgba(var(--focus-ring-rgb), var(--focus-ring-alpha-strong))`), matching the Button focus contract.
- disabled: native `disabled` header, muted chevron and title (`--muted`), no hover/toggle.

## State Priority and Combination Matrix — Conditional

`disabled` suppresses hover and toggling. `focus-visible` may coexist with hover and with open/closed. In a group, opening one item closes the previously open item (exclusive). Collapsed panels are removed from tab order and the accessibility tree via the inner wrapper's delayed `visibility: hidden`.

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

Accordion composes `Accordion.Head` and `Accordion.Content`. The `list` appearance uses the Bodywork two-line row geometry: `k12/k16` header padding, a `k38` leading area, `fs-meta` subtitle and a panel inset that remains fixed at the chevron/leading column regardless of the leading content. The subtitle uses `--text-3` rather than Bodywork's `--muted` value because the latter does not meet the confirmed WCAG 2.2 AA threshold at this size. Nesting is achieved by rendering another Accordion directly under the outer Accordion, beside any ordinary `Accordion.Content`; the inner Accordion reads an incremented nesting depth from context and renders Wrapped. AccordionGroup composes Accordion children and shares exclusive open state via context.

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

Standalone accordions do not own external spacing between siblings — the container owns stacking spacing. Grouped items are joined by the group's shared surface and internal separators. Wrapped accordions are composed directly in the containing panel, without an extra content-padding wrapper (user correction, 2026-10-07).

## Loading and Async Contract — Required

Not supported. Consumers render whatever content they have inside the panel.

## Error Contract — Conditional

Not applicable; Accordion owns no validation or error presentation.

## Performance Characteristics — Conditional

Accordion animates a single grid row through the Web Animations API and observes its natural content only to retarget an active opening. Accordions and groups tree-shake independently.

## Dependencies — Required

React peer only; token/Core CSS for `chayns-accordion`. Host-supplied FontAwesome Classic for the chevron glyph. No runtime dependencies, no bundled icon runtime.

## Non-Goals — Required

No `isWrapped` prop, no separate WrappedAccordion component, no multi-open group mode toggle in Milestone 1 (group is exclusive), no header-level actions, no animation of non-permitted layout properties, no controlled focus movement on toggle.

## Escape Hatches and Overrides — Required

Consumers may add `className` and `id`. They must not defeat the disclosure accessibility contract (for example by forcing panel visibility while `aria-expanded` is false) and must not replace native header semantics.

## Examples — Recommended

- Standalone Accordion (open by default).
- AccordionGroup of exclusive FAQ items.
- Wrapped: an Accordion nested inside another Accordion's content.
- Disabled Accordion.

## Do / Don't — Recommended

- Do nest an Accordion in content to get Wrapped automatically.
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

None blocking. Multi-open group mode and header actions are explicitly out of Milestone 1 scope.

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

## Explicit content spacing — 2026-10-07

Confirmed user scope: the named “ListItem” means `AccordionAppearances.List`, not
the independent `List.Item` row. Ordinary content MUST use one explicit direct
`Accordion.Content`; it provides the existing appearance-/density-specific content
padding and typography. Direct children without Content retain the labelled,
collapsible panel but receive no implicit content padding. This replaces the old
automatic padding of arbitrary `children`; consumers add Content around ordinary
text/controls to keep their existing appearance. No new public props or parts.

The default placement for a nested Accordion, AccordionGroup or List is directly
beside Content. ACC-014 also allows a group to use the Content inset. In mixed content, use the
single Content for ordinary text/controls and place nested structures beside it.
The panel includes both; siblings must never be silently dropped. Header parts
are excluded from panel content. In the reverse composition, Accordions/Groups
belong directly below `List.Item`, outside `List.Item.Action`/Body: interactive
disclosure controls are not nested inside another button/link or a text span.

Accordion.Content keeps its existing native panel props/ref target, region ID,
label and collapse/focus semantics. There is still exactly one region per Accordion.
Only the explicit Content's own children get the private padded wrapper; sibling
structures share the same panel and depth/group reset, without extra padding.
Automatic Wrapped recognition, independent nested groups, keyboard/disabled states
and Reduced Motion stay unchanged. One explicit Content owns the panel's props;
multiple sibling Content owners are outside the documented contract.

Bodywork disclosure and list appearances, spacing tokens and Wrapped state were
rechecked 2026-10-07. Bodywork's example wraps nested structures in the parent inset;
the explicit user exception supersedes that placement for chayns UI. Existing
`--k*`, type, radius, focus and motion tokens are retained; no geometry is invented.
Stories: Standalone, DefaultOpen, Grouped, Wrapped, List, NestedGroup. Acceptance:
ordinary Content has its confirmed inset; direct nested structures do not receive
it; mixed siblings survive; a compound Head never appears in the panel; native
Content refs/props and single-region ARIA ownership remain valid.


## Optional nested-group inset · ACC-014 · 2026-12-17

A direct nested group retains the flush composition. Put a group inside
the existing Accordion.Content to align its outer frame with ordinary
content. Lists and other content may appear before, between, or after
these groups. Each panel uses only its own existing content inset, including
the Leading slot where applicable. Groups keep independent exclusive state.
Verify both compositions through three levels, including keyboard navigation.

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
