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
  "checkedOn": "2026-12-29",
  "stories": [
    "Core/Progress:CompactPopup",
    "Core/Progress:CompactPopupDark",
    "Core/Progress:CompactOverage",
    "Core/Progress:CompactLongLabel",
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

Progress communicates known completion or consumption against a limit.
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

export enum ProgressVariants {
  Compact = 'compact',
}

export type ProgressVariant = 'compact';

interface PercentageProgress {
  segments?: never;
  max?: never;
  remainingLabel?: never;
  remainingValueText?: never;
}

interface SimpleProgress extends PercentageProgress {
  variant?: never;
  valueText?: never;
  percentageText?: never;
}

interface CompactProgress extends PercentageProgress {
  variant: ProgressVariant;
  valueText: string;
  percentageText: string;
}

type SegmentedProgress = {
  variant?: never;
  percentageText?: never;
  segments: readonly ProgressSegment[];
  max: number;
  /** Localized consumption and maximum. */
  valueText: string;
} & (
  | { remainingLabel: string; remainingValueText: string }
  | { remainingLabel?: never; remainingValueText?: never }
);

export type ProgressProps = ProgressBaseProps & (SimpleProgress | CompactProgress | SegmentedProgress);
```

Without segments or a variant, `value` accepts a percentage. Finite decimal values are rounded to the nearest
integer and then clamped to 0 through 100. `NaN` becomes 0; positive and
negative infinity become 100 and 0 respectively.

### Prop Ownership Map

| Surface | Native target / ref | Forwarded | Owned / excluded |
|---|---|---|---|
| `Progress` | `div[role="progressbar"]` / `HTMLDivElement` | Compatible native `div` props, including `className`, `style`, events, `data-*`, and remaining compatible `aria-*` attributes | `label`, `rootProps`, `variant`, `valueText`, `percentageText`, `segments`, `max`, `remainingLabel`, `remainingValueText`, `value`, `children`, `role`, `tabIndex`, accessible-name ARIA props, and ARIA value props are excluded. |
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

## PROG-008 · READY · 2026-12-29

[Bodywork user menu](https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo) checked on 2026-12-29 at desktop width and 390 × 844.
Use compact progress for a single known consumption and limit. The requested
QA labels Persönlich and Workspace and the existing 8 px simple track take
precedence over the prototype copy and track height. The application supplies
the actual percentage as `value`, the localized pair as `valueText` and the
complete localized percentage including its sign as `percentageText`.
Preserve fractions and clamp only the fill and aria-valuenow to 0–100
(nonfinite inputs follow simple progress). Keep the visible label as the name,
hide the redundant visual numbers from assistive technology and expose both
strings once in aria-valuetext, separated by a middle dot. No legend, extra
line, interaction, live region or motion. Forward props and refs as before.

Align on the baseline. Use body/text for the label, caption/text-3 for the
pair and bold (700) meta/accent for the end-aligned percentage (minimum
`--k48` to fit 130,5 % alongside two-digit readings). Use tabular figures, `--sp-2` horizontal and `--sp-1` vertical
gaps. Keep both QA examples on one line at 262 px. Wrap long labels and
move the numbers together below the label when needed. Keep the pair
together, allowing the percentage its own line if the group exceeds the row.
Verify LTR/RTL, large fonts, light/dark, 0, fractional, 100 and excess usage
in Core/Progress CompactPopup, CompactPopupDark, CompactOverage and
CompactLongLabel. No open design review in this scope.
