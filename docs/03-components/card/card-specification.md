---
{
  "name": "Card",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Group related content on a distinct surface."
  ],
  "doNotUseWhen": [
    "Do not use the card itself as an action or add intrinsic business logic."
  ],
  "alternatives": [
    "List",
    "Accordion"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/Card:Default",
    "Core/Card:Sections"
  ],
  "combinations": [
    "Avatar",
    "Badge",
    "Button",
    "TextField"
  ]
}
---
# Card — Component Specification

## Selection guide

Use when: Group related content on a distinct surface.

Do not use when: Do not use the card itself as an action or add intrinsic business logic.

Alternatives: List, Accordion.

## Metadata — Required

- Component Name: Card
- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Owner / Responsible Area: chayns UI Core
- Design Reference: chayns Design System `.card` surface (canonical `tobit-ds.css`, `.card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; }`), inspected 2026-08-21
- Relevant Decision IDs: CORE-001–007, CARD-001–004, CARD-006–008, A11Y-001–007, DENSITY-001–005, DIST-012–013
- Foundation Dependencies: token catalogue transfer (`--surface`, `--surface-alt`, `--border`, `--border-soft`, `--shadow-hover`, `--accent`, `--on-accent`), density matrix, generated `@chayns-ui/tokens` subset
- Related Components: List, Accordion (both compose on top of the card surface)
- Last Reviewed: 2026-12-07

## Purpose — Required

Card is a purely presentational surface primitive. It renders a padded, bordered, rounded container using the Design System surface tokens so that grouped content sits on a consistent background. It owns presentation only — no interaction, no business logic, no application state.

## Use When — Required

Use Card to visually group related content on a distinct surface, matching the Design System `.card` treatment. Compose any content inside it via `children`.

## Do Not Use When — Required

Do not use Card as a button, link or otherwise interactive element; it exposes no click or keyboard semantics. Interactive card patterns are composed by the consumer using a native interactive child. Card owns the Design System inner padding; the container owns external placement and spacing between cards.

## Related Components and Selection Boundaries — Conditional

List and Accordion reuse the same surface/border/radius language but add their own structure and interaction. Card has no rows or disclosure behavior.

## Anatomy — Conditional

- Root: one native `<div>` with class `chayns-card`.
- Optional `Card.Header`: a semantic native `<header>` with an optional leading icon and consumer content.
- Optional `Card.Content`: a native `<div>` with consumer content.
- Optional `Card.Footer`: a native `<footer>` with consumer content.
- Direct consumer content remains supported.

No media subcomponent exists.

## Semantic Contract — Conditional

Root is a non-semantic `<div>`. Card adds no ARIA role; consumers may pass `role`/`aria-*` for their specific composition. Card never sets an accessible name of its own.

## Variants — Required

Card has no public color, emphasis or elevation prop. On hover-capable devices the surface receives the Design System hover shadow automatically unless `disableHover` is set.

## Local Size Variants — Conditional

None. Card has no S/M/L prop. Radius and border are density-independent, matching the Design System.

## States — Conditional

Card has no focus, active or disabled state. Hover elevation is a visual state on hover-capable devices.

## State Priority and Combination Matrix — Conditional

Not applicable; Card has no states.

## Public API Contract — Required

```ts
interface CardProps extends React.ComponentPropsWithRef<'div'> {
  disableHover?: boolean;
  children?: React.ReactNode;
}

interface CardHeaderProps extends React.ComponentPropsWithRef<'header'> {
  icon?: ButtonIcon;
  children?: React.ReactNode;
}

type CardContentProps = React.ComponentPropsWithRef<'div'>;
type CardFooterProps = React.ComponentPropsWithRef<'footer'>;
```

All native props, `data-*`, `aria-*`, handlers, `className` and `ref` are forwarded to the respective root or part. `disableHover` is consumed by Card and suppresses only its decorative hover treatment; it is not forwarded to the DOM. No `as`, `asChild`, `padding`, `elevated`, `variant` or interactive escape prop exists.

## Native Props and DOM Contract — Conditional

The root is a native `<div>` and owns compatible `div` props and its ref. Header, Content and Footer own their respective native `<header>`, `<div>` and `<footer>` elements, props and refs. They add no roles, accessible names, keyboard or focus behavior.

## Composition — Required

Card composes arbitrary `children` and owns the surface and inner padding. Header, Content and Footer are optional and must be direct React children of Card, not hidden inside fragments or consumer components. Header owns its leading icon area. With no parts, Card retains its root padding and renders children directly. With any part, Card removes its root padding; each part receives the same `--k16` padding. Header has a bottom divider and Footer a top divider, each `1px solid var(--border-soft)`. Consecutive direct non-part children are wrapped together in a padded `div`, preserving their order and allowing existing Header-plus-direct-content usage; this changes their DOM parent. Parts own their own DOM and refs; the wrapper has no public props or ref.

## Context Dependencies — Required

No React Context or shared state is needed; Card recognizes its direct parts from its children. Resolved CSS custom properties arrive through normal CSS inheritance.

## State Ownership — Required

No React state. Card is stateless.

## Design Tokens — Conditional

`--surface` (background), `--border` (1px border color), `--border-soft` (section dividers), `--shadow-hover` (hover), `--surface-alt` / `--accent` (resting header icon area), `--accent` / `--on-accent` (hover icon area), `--k16` (root or section padding) and `--k32` (header icon area). Radius `16px` is confirmed Design System component evidence.

## Density Contract — Conditional

Card geometry (border width, radius) is density-independent, matching the Design System `.card`. Any density-sensitive spacing belongs to the composed content, not to Card.

## Color and Theme Contract — Conditional

Card consumes only resolved variables. `--surface` and `--border` resolve per theme (light, dark, high contrast, color deficiency). Card introduces no theme logic and no hard-coded colors.

## Typography Contract — Conditional

Not applicable; Card sets no typography. Content inherits typography from its context.

## Accessibility Contract — Required

Card is a non-interactive surface with no intrinsic accessible name, role or focus behavior. It introduces no contrast, keyboard or focus obligations of its own. Accessibility of the composed content is the consumer's responsibility. Card does not trap focus and does not alter tab order.

## Keyboard Contract — Conditional

Not applicable; Card is not interactive.

## Focus Contract — Conditional

Not applicable; Card is not focusable and manages no focus.

## Motion Contract — Required

Confirmed user correction 2026-10-06 (CARD-006), superseding CARD-005:
Bodywork `#motion`, `.lift` and `.card-icon` were checked against the live HTML
and `tobit-ds.css` on 2026-10-06. Hover-capable devices apply `translateY(-4px)`
and `--shadow-hover`; transform and box-shadow use `--dur-short / --ease-enter` (current source, 2026-12-03). Card has no press effect. `disableHover` suppresses
the Card lift, shadow and Header-icon hover feedback when an inline visual surface
is required; it does not add disabled or interactive semantics.

The existing Header icon area uses `--surface-alt` / `--accent` at rest. Hovering
anywhere on Card switches its paired glyph from Regular to Solid, scales that
area to `1.08` with the same short transition and changes its background
to `--accent` and foreground to `--on-accent` (both `--dur-short / --ease-enter`). Single-weight
icons retain their available style. Only the owned header glyph changes; nested
actions retain their own enabled/disabled state and consumers own arbitrary content.

These exact Bodywork shadow/background/color transitions are documented exceptions
to the general transform/opacity rule. Reduced Motion disables all these transitions,
the Card lift and icon scaling; shadow, color and Solid feedback remain immediate.
The confirmed CARD-004 geometry, native semantics, props and refs stay intact.
Storybook evidence: `Core/Card:Default`; verify real pointer hover, pointer down
(no press transform), pointer leave, SVG replacement and Reduced Motion in Chromium
and WebKit. No unresolved DESIGN REVIEW items apply to this correction.

## Internationalization and Content Contract — Conditional

Card renders consumer-provided content verbatim and makes no locale, direction or text assumptions. It applies no text truncation or fixed text container.

## Responsive and Layout Behavior — Conditional

Card is a block-level surface that fills its container's inline size by default. Placement, width constraints and external spacing are owned by the container.

## Container Interaction — Conditional

The container owns Card placement and external spacing. Card owns only its own surface, border and radius.

## Loading and Async Contract — Required

Not supported. Card renders whatever content it is given.

## Error Contract — Conditional

Not applicable; Card owns no validation or error presentation.

## Performance Characteristics — Conditional

Card inspects direct children to determine whether sections and compatibility wrappers are needed. It tree-shakes independently.

## Dependencies — Required

React peer only; token/Core CSS for `chayns-card`. No runtime dependencies, no icon runtime.

## Non-Goals — Required

No interactivity, no external margin API, no media subcomponents, no color variants and no public elevation prop.

## Escape Hatches and Overrides — Required

Consumers may extend via native props and `className`. They must not repurpose Card as an interactive control by attaching click handlers without providing correct native interactive semantics in the composed content.

## Examples — Recommended

- Flat surface grouping text content.
- Hover surface with the automatic raised treatment.

## Do / Don't — Recommended

- Do compose content inside the Card-owned inner padding.
- Don't rely on Card for click/keyboard behavior.

## Test Contract — Required

- Renders a `div.chayns-card` with forwarded `children`.
- `disableHover` adds the hover-suppression class without forwarding a custom DOM attribute.
- Renders `Card.Header` with native header props, ref and optional icon.
- Renders optional direct Content and Footer parts with native props and refs.
- With any part, removes root padding, pads each part and wraps consecutive direct non-part children with the same padding; without parts, preserves direct children and root padding.
- Header and Footer have full-width bottom and top dividers respectively.
- Forwards native props and merges `className`.
- Server-renders without error.

## Visual Verification Contract — Conditional

Flat, hover and `disableHover` surfaces across light and dark reference modes, including the optional header icon area. `Core/Card:Sections` covers the section geometry and dividers. Bodywork `#karten` was checked on 2026-12-07: its existing Card reference does not specify these section parts; CARD-008 explicitly defines the additional geometry and token mapping. Sections introduce no motion; the existing hover and Reduced Motion contract remains unchanged. No unresolved section design review remains.

## AI Usage Contract — Required

### Use when
Grouping related content on a Design System surface.

### Do not use when
An interactive control is needed — use Button/List/Accordion or a native interactive child.

### Required context
None beyond resolved theme tokens.

### Forbidden assumptions
No external padding prop, no interactivity, no additional variants.

### Related decisions
CARD-001–004, CARD-006–008.

## Open Decisions — Required

None blocking. Media remains out of scope.

## Readiness Assessment — Required

See `card-readiness-assessment.md`. Gate result: READY.

## Specification Change Rules — Required

Any new variant, slot, padding convention or interactive behavior requires a new decision and a specification update before implementation.
