---
{
  "name": "SegmentedControl",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Switch immediately between a few equivalent representations of the same content, such as list, cards and calendar, or closely related settings; Bodywork recommends two to four as selection guidance, not a runtime limit."
  ],
  "doNotUseWhen": [
    "Do not use for multiple-selection filters or five or more options; use a suitable selection control. Separate peer tab panels use Tabs, and form choices use RadioGroup."
  ],
  "alternatives": [
    "Tabs",
    "RadioGroup",
    "ComboBox"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-21",
  "stories": ["Core/SegmentedControl:Counts",
    "Core/SegmentedControl:Default",
    "Core/SegmentedControl:Selected",
    "Core/SegmentedControl:SelectionWithEnlargedText",
    "Core/SegmentedControl:AutomaticSelection",
    "Core/SegmentedControl:ActiveLabelOnly",
    "Core/SegmentedControl:ActiveLabelOnlyViews",
    "Core/SegmentedControl:ActiveLabelOnlyConstrained"
  ],
  "combinations": [
    "List",
    "Card"
  ]
}
---
# SegmentedControl — Component Specification

## Selection guide

Use when: Switch immediately between a few equivalent representations of the same content, such as list, cards and calendar, or closely related settings; Bodywork recommends two to four as selection guidance, not a runtime limit.

Do not use when: Do not use for multiple-selection filters or five or more options; use a suitable selection control. Separate peer tab panels use Tabs, and form choices use RadioGroup.

Alternatives: Tabs, RadioGroup, ComboBox.

## Metadata

- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Design Reference: Bodywork Design System `sticky-seg`, retrieved 2026-09-17
- Relevant Decisions: CORE-010–012, SEGMENT-001–003, A11Y-001–007

## Purpose and boundary

SegmentedControl is a compact, immediate single selection among two to four closely related views or settings. It is not navigation Tabs, a form RadioGroup or a menu. `SegmentedControl.Segment` is only valid below `SegmentedControl` and may combine one leading icon with its visible label.

## Public API and native-prop ownership

```ts
type ControlledSelection = { value: string; onValueChange: (value: string) => void; defaultValue?: never };
type UncontrolledSelection = { defaultValue?: string; value?: never; onValueChange?: (value: string) => void };

type SegmentedControlProps = Omit<React.ComponentPropsWithRef<'div'>, 'children' | 'role' | 'aria-labelledby'> &
  (ControlledSelection | UncontrolledSelection) & {
    label: Exclude<React.ReactNode, boolean | null | undefined>;
    children: React.ReactNode;
  };

interface SegmentProps extends Omit<React.ComponentPropsWithRef<'button'>,
  'children' | 'type' | 'role' | 'aria-checked' | 'tabIndex' | 'onClick' | 'onKeyDown'> {
  value: string;
  children: Exclude<React.ReactNode, boolean | null | undefined>;
}
```

| Public surface | Rendered element / ref | Ownership |
| --- | --- | --- |
| Standard div props including `id`, `className`, `data-*` and compatible `aria-*` | `<div role="radiogroup">` / `HTMLDivElement` | forwarded unchanged except role |
| `label` | labelled group text | required visible label and group accessible name |
| `value`/`defaultValue`/`onValueChange` | Context | required selected-value relationship |
| Standard button props including `disabled`, `id`, `data-*` and compatible `aria-*` | `<button>` / `HTMLButtonElement` | forwarded unchanged except semantic/interaction collisions |
| Segment `value`, `children` | Context identity and visible button label | required |
| `type`, `role`, `aria-checked`, `tabIndex`, `onClick`, `onKeyDown` | button | omitted; component owns radio semantics, roving focus and selection events |

The root ref targets the radiogroup div; each Segment ref targets its native button. Segment click and keyboard collisions are intentionally omitted to keep a single selection/focus owner; `onValueChange` observes completed selection.

## DOM, state and interaction contract

The root renders a visible label and a `role="radiogroup"` div labelled by it. Segments render `type="button" role="radio" aria-checked`, with exactly the selected segment at `tabIndex=0`; other enabled segments are `-1`. The Context records mounted segments in DOM order, provides selection and moves focus. Controlled mode uses `value`; uncontrolled mode accepts optional `defaultValue` and otherwise adopts the first enabled DOM-order entry. A child outside its parent throws a clear development error.

Arrow Left/Up selects and focuses the previous enabled segment; Arrow Right/Down the next; both wrap. Home selects/focuses the first, End the last. Space and Enter activate the focused native button. Disabled segments are skipped. Selection updates immediately and calls `onValueChange`; a controlled parent then supplies the value. Bodywork supplies `--toggle-bg`, `--k4` interior gap/padding, 12px group radius, 8px selected surface radius and `--shadow-card`. The selection surface is its own decorative element: it has the active button’s width and glides to it with Bodywork’s `transform var(--dur-spring) var(--spring-default)`; the button labels stay in an equal-column inline grid above it. There is no local size prop or external margin.

## Accessibility and verification

The documented radiogroup/radio semantics express the custom button-based control. The visible label supplies the accessible group name. Focus remains on buttons; no focus is trapped or programmatically restored. Motion is limited to the selected surface transform/opacity and disabled under reduced motion. Runtime tests cover controlled/uncontrolled selection, all roving keys, disabled skipping, refs, native attributes and outside placement. Type tests reject component-owned semantic props. Browser stories cover selected state, long labels, zoom, forced colors and density.

## AI usage contract

Use Segment only below SegmentedControl. Put group-native attributes on the root and button-native attributes on Segment. Use Tabs when a selection changes panels, and RadioGroup for form choices. Do not create public indicator/label subcomponents or bypass Context.

## Foundation audit — 2026-10-06

Segment registration remains stable across selection/context updates. The indicator
uses the ordered segment count and index. For equal columns, observe the selected button width to preserve subpixel positioning under zoom. For reduced labels, CSS follows the available space and font size without frame-by-frame measurements. Ref
composition preserves native consumer callbacks and cleanup. DOM order, rather
than registration order, determines keyboard navigation.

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

## Global icon rule follow-up — 2026-10-06

Owned action glyphs follow ICON-001–003: Regular at rest/disabled and Solid on
enabled hover/active; informational markers stay Regular. The existing internal
renderers use wrappers to remain stable under Font Awesome SVG replacement. Public
props, token geometry, native events and focus ownership remain unchanged. The
[icon rule review](../icon-rule-review-2026-10-06.md) records owner-specific findings
and consumer-content boundaries.

## Active-label-only extension — READY

SEGMENT-010 (2026-12-21) supersedes the earlier constant width and scrolling rules of SEGMENT-004 and SEGMENT-007, including the temporary scroll lock. Both the radiogroup and its strip fit their contents up to the available inline size. The normal variant retains Bodywork’s equal columns. In reduced mode only the selected label and count contribute to the intrinsic width. Preserve the existing padding when space permits, shrink spacing and truncate text as needed, and keep icons and keyboard focus visible. Neither mode scrolls or reserves a scrollbar gutter. The indicator and buttons retain symmetric `--k4` insets.

SEGMENT-004 and SEGMENT-006–007 record the confirmed product decisions for an optional `activeLabelOnly` boolean on the root (default `false`, consumed and never forwarded). Every Segment must have an icon and a non-empty string child; invalid content produces a clear error. Consumer components may render Segments indirectly. Native disabled buttons remain excluded from roving focus. When constrained, the active label truncates with an ellipsis. SEGMENT-011 permits a local grid-template-columns transition from 0fr to 1fr on the label slot including its icon gap. The strip and adjacent content follow the actual layout. The indicator translates as the label fades. During the grid transition, SEGMENT-012 uses the slot to clip the unwrapped label at its leading alignment. Only the settled label uses an ellipsis when its final width is constrained. The outgoing label fades using dur-micro and ease-exit. These animations use the existing spring, continue from their currently visible position on rapid selection changes, and are disabled for reduced motion. The existing all-labels contract remains unchanged.

SEGMENT-009 supersedes the title-only request: enabled inactive segments and enabled active segments whose labels are truncated have an accessible visual Tooltip with the entire label. It follows the existing Tooltip's hover, focus, touch, Escape, pointer transfer and dismissal rules; the full label remains the segment's accessible name without duplicating it as an accessible description. Disabled segments do not receive a tooltip. Native button props and refs remain forwarded; consumer events precede component behavior and `preventDefault` cancels it. Text, font, segment membership and container size changes update the intrinsic width and truncation detection. Bodywork's reduced geometry was checked on 2026-12-07; the user explicitly retained the existing segment geometry instead. Acceptance requires browser checks of unequal labels, height stability, constrained width, font/label changes, rapid interaction, tooltip, keyboard and reduced motion. Storybook evidence: `Core/SegmentedControl:ActiveLabelOnly`.


### Browser acceptance

Check Default, ActiveLabelOnly, ActiveLabelOnlyViews and ActiveLabelOnlyConstrained in Chromium and WebKit. Compare strip and root widths, both outer insets, indicator alignment, scroll and client dimensions with classic scrollbars, long translations, rapid reversal, keyboard focus, tooltip and Reduced Motion.

### Administration · READY · 2026-12-16

Use a small neutral Badge without hover after the label. Include count in accessible name, inactive text and width measurement. Keyboard interaction remains on the radio alone. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: Counts.
