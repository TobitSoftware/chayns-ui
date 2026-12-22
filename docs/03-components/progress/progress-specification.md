---
{
  "name": "Progress",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show determinate completion or the breakdown of a known total with a visible label."
  ],
  "doNotUseWhen": [
    "Do not use for unknown duration or placeholder content."
  ],
  "alternatives": [
    "Spinner",
    "Skeleton"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo",
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-10-06",
  "stories": [
    "Core/Progress:Consumption",
    "Core/Progress:NarrowPercentage",
    "Core/Progress:Default",
    "Core/Progress:Complete"
  ],
  "combinations": [
    "Card",
    "Banner"
  ]
}
---
# Progress - Component Specification

## Selection guide

Use when: Show determinate completion or the breakdown of a known total with a visible label.

Do not use when: Do not use for unknown duration or placeholder content.

Alternatives: Spinner, Skeleton.

## Metadata

- Component Name: Progress
- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Owner / Responsible Area: chayns UI Core
- Design Reference: Bodywork Design System `Fortschritt`, checked 2026-09-24
- Related Components: Spinner, Skeleton
- Last Reviewed: 2026-09-24

## Purpose

Progress communicates known completion as a visible whole-number percentage.
It owns its visible label, percent, progressbar semantics, and value
normalization.

## Use When

Use Progress for a known percentage or usage against a known maximum.

## Do Not Use When

Do not use Progress for unknown duration; use Spinner instead. Do not use it
for known-layout placeholders; use Skeleton instead.

## Anatomy and Composition

- Root: one layout `div` that fills available width.
- Label row: a visible `label` text and visible percentage.
- Control: a native `div` with `role="progressbar"`, containing its fill.
- No children, compound parts, internal state, or context.

## Public API Contract

```ts
import type { ComponentPropsWithRef } from 'react';

type ProgressbarAriaProps =
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-valuemax'
  | 'aria-valuemin'
  | 'aria-valuenow'
  | 'aria-valuetext';

export interface ProgressSegment {
  label: string;
  value: number;
  /** A CSS color, preferably a semantic token reference. */
  color: string;
  /** Localized reading of this segment's value. */
  valueText: string;
}

interface ProgressBaseProps extends Omit<
  ComponentPropsWithRef<'div'>,
  ProgressbarAriaProps | 'children' | 'role' | 'tabIndex'
> {
  label: string;
  rootProps?: Omit<ComponentPropsWithRef<'div'>, 'children'> & Record<`data-${string}`, unknown>;
  value: number;
  children?: never;
  role?: never;
  tabIndex?: never;
  'aria-label'?: never;
  'aria-labelledby'?: never;
  'aria-valuemax'?: never;
  'aria-valuemin'?: never;
  'aria-valuenow'?: never;
  'aria-valuetext'?: never;
}

interface SimpleProgress {
  segments?: never;
  max?: never;
  valueText?: never;
  remainingLabel?: never;
  remainingValueText?: never;
}

type SegmentedProgress = {
  segments: readonly ProgressSegment[];
  max: number;
  /** Localized consumption and maximum. */
  valueText: string;
} & (
  | { remainingLabel: string; remainingValueText: string }
  | { remainingLabel?: never; remainingValueText?: never }
);

export type ProgressProps = ProgressBaseProps & (SimpleProgress | SegmentedProgress);
```

Without segments, `value` accepts a percentage. Finite decimal values are rounded to the nearest
integer and then clamped to 0 through 100. `NaN` becomes 0; positive and
negative infinity become 100 and 0 respectively.

### Prop Ownership Map

| Surface | Native target / ref | Forwarded | Owned / excluded |
|---|---|---|---|
| `Progress` | `div[role="progressbar"]` / `HTMLDivElement` | Compatible native `div` props, including `className`, `style`, events, `data-*`, and remaining compatible `aria-*` attributes | `label`, `rootProps`, `value`, `children`, `role`, `tabIndex`, accessible-name ARIA props, and ARIA value props are excluded. |
| `rootProps` | Layout root `div` | Compatible native `div` props except `children`, including its own `ref`, `className`, `style`, events, `data-*`, and `aria-*` attributes | `children` is excluded. |

The component writes its semantic ARIA attributes after forwarded control props.
It has no internal event handling; forwarded handlers retain normal native
behavior. Consumers must not make the progressbar control interactive.

## Semantic and Accessibility Contract

The simple control has `role="progressbar"`, `aria-valuemin="0"`,
`aria-valuemax="100"`, and normalized `aria-valuenow`. It obtains its
accessible name from the visible label through internal `aria-labelledby`.
`aria-valuetext` mirrors the visible `"<value> %"` text. It creates no focus
target, keyboard behavior, or live region.

## Styling and Motion Contract

The root and track fill available width. The label row uses:

```css
display: flex;
justify-content: space-between;
font-size: var(--fs-meta);
color: var(--text-3);
margin-bottom: 7px;
```

The simple track is 8px high, fully rounded, and uses `--surface-alt`. The fill uses
`--accent`, is fully rounded, and occupies the normalized percentage width.
Value changes have no transition, so reduced motion needs no separate style.
It has no disabled, error, density, localization, RTL, or theme-specific
state.

## Test and Visual Verification Contract

Tests cover visible label and percent, normalized finite and non-finite values,
role and owned ARIA values, direct-control and root prop/ref forwarding, lack
of a focus target, and server rendering. Type tests reject children, role,
tabIndex, consumer-owned accessible-name/value ARIA props, and missing label or
value.

Visual verification covers 100% width, label-row layout, 7px gap, 8px rounded
track, fill widths at 0/64/100, Light/Dark token resolution, and no value
transition.

## Open Decisions

No blocking open decisions remain.

## Foundation audit — 2026-10-06

Labels and percentage text use `--text-3` rather than `--muted`. The original
light-mode muted value produced a 4.0:1 contrast on white, below WCAG 2.2 AA.
The existing foreground token preserves secondary emphasis with sufficient contrast.


### PROG-007 · READY · 2026-12-22

Keep percentage normalization for simple progress. With segments, value is the consumed total, max is finite and positive, valueText is the formatted total including maximum. Each segment provides label, value, color and localized valueText. Require finite nonnegative parts summing to value within floating-point tolerance and value in [0,max]. Invalid data raises RangeError. Display remainingLabel and remainingValueText together for max minus value, or omit both. Consumer supplies token colors and localized text. Map cr-dist to k10 track on input-border, k2 gaps, k8 legend dots and k4/k16 wrapping legend. Keep the rounded percent together. Use accent on light surfaces and text on dark surfaces because the default dark accent reaches only 4.01:1 against surface. Stack the heading up to 743px. Direct props and ref remain on the named progressbar with absolute ARIA values. Link the visible text legend outside the bar as a description. No focus, keyboard interaction, animation or live region.

[Bodywork reference](https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo) checked on 2026-12-22 for package and usage states. See the component specification for token mapping. Storybook evidence: Consumption, NarrowPercentage. No unresolved design review for this scope.
