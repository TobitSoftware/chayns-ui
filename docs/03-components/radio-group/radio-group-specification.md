---
{
  "name": "RadioGroup",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Select exactly one of two to five visible options."
  ],
  "doNotUseWhen": [
    "Do not use for multiple selection or a long option set; use ComboBox beyond five choices and Switch for a binary immediate setting."
  ],
  "alternatives": [
    "ComboBox",
    "Checkbox",
    "Switch"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo",
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/RadioGroup:ThreeCards",
    "Core/RadioGroup:FiveCards",
    "Core/RadioGroup:Default",
    "Core/RadioGroup:InAccordion",
    "Core/RadioGroup:Disabled"
  ],
  "combinations": [
    "TextField",
    "Button"
  ]
}
---
# RadioGroup — Component Specification

## Selection guide

Use when: Select exactly one of two to five visible options.

Do not use when: Do not use for multiple selection or a long option set; use ComboBox beyond five choices and Switch for a binary immediate setting.

Alternatives: ComboBox, Checkbox, Switch.

## Metadata

- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Design Reference: Bodywork Design System `radio`, retrieved 2026-09-17
- Relevant Decisions: CORE-010–012, INPUT-008, RADIO-001–005, A11Y-001–007

## Purpose and boundary

RadioGroup expresses one selection from a related set of labelled options. It is not an independently selectable Checkbox, an immediate-setting Switch or a compact SegmentedControl. `RadioGroup.Radio` is only valid below `RadioGroup`.

## Public API and native-prop ownership

```ts
interface RadioGroupProps
  extends Omit<React.ComponentPropsWithRef<'fieldset'>, 'children' | 'name'> {
  appearance?: RadioGroupAppearance;
  label?: Exclude<React.ReactNode, boolean | null | undefined>;
  name: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

interface RadioProps
  extends Omit<React.ComponentPropsWithRef<'input'>,
    'children' | 'type' | 'name' | 'checked' | 'defaultChecked' | 'onChange'> {
  value: string;
  children: Exclude<React.ReactNode, boolean | null | undefined>;
  description?: React.ReactNode;
  quota?: React.ReactNode;
  price?: React.ReactNode;
  period?: React.ReactNode;
  status?: React.ReactNode;
}
```

| Public surface | Rendered element / ref | Ownership |
| --- | --- | --- |
| Standard fieldset props including `disabled`, `className`, `data-*` and compatible `aria-*` | `<fieldset>` / `HTMLFieldSetElement` | forwarded unchanged |
| `label` | `<legend>` | optional visible group label, otherwise provide an accessible name |
| `name`, `value`, `defaultValue`, `onValueChange` | RadioGroup Context | owns native radio relationship and controlled/uncontrolled selection |
| Standard radio props including `required`, `disabled`, `id`, `data-*` and compatible `aria-*` | `<input type="radio">` / `HTMLInputElement` | forwarded unchanged |
| Radio `value` | native input value | required option identity |
| Radio `children` | associated visible `<label>` text | required visible option label |
| Radio `type`, `name`, `checked`, `defaultChecked`, `onChange` | input | omitted; group owns their semantics |

`RadioGroup` forwards its ref to the fieldset and `RadioGroup.Radio` forwards its ref to its native input. Native radio props target the input, never the visual span or label. The Radio `onChange` collision is intentionally omitted, because it conflicts with group state; consumers observe selection through `onValueChange`.

## DOM, state and visual contract

`RadioGroup` emits one fieldset with an optional legend and Context Provider. Without a visible `label`, the consumer supplies a programmatic name through native `aria-label` or `aria-labelledby`. Each Radio emits one label that contains a native radio input, decorative circular control and visible label. The shared `name` is assigned by Context. A `value` prop makes the group controlled; otherwise `defaultValue` initializes internal state. Selection invokes `onValueChange` after the native input change. A Radio outside its parent throws a clear development error.

Bodywork defines a `--k20` control with a 2px `--input-border` ring and centred `--accent` dot, a `--k12` label gap and body weight 500. Selected state uses accent; disabled state uses semantic disabled tokens. The dot uses only opacity/transform motion and disables it for reduced motion. No external margin or local density prop exists.

## Accessibility, keyboard and verification

The native fieldset/legend establishes the labelled group. Native radio inputs provide role, checked state, form submission, required/disabled semantics and Space/Arrow keyboard behaviour. No custom ARIA role, focus move or keyboard handler is needed. A disabled fieldset disables descendants according to native HTML rules. Long localized labels wrap.

Runtime tests cover native prop forwarding, refs, controlled and uncontrolled selection, shared name, keyboard selection, required/disabled form behaviour and invalid outside placement. Type tests reject group-owned radio props. Stories and browser checks cover default, selected, disabled, long content, zoom, forced colors and density.

## AI usage contract

Place `RadioGroup.Radio` only within `RadioGroup`. Put fieldset attributes on RadioGroup and option-native attributes on Radio. Do not add arbitrary slots, custom menu semantics, local sizes or a nested visual-only component tree.

## Settings review · 2026-12-22

Preserve the existing --k12 group gap between the optional legend and options. Native fieldset layout excludes legend from grid gap. Apply the same spacing directly to the legend. No spacing is reserved without it.


### RADIO-004 · READY · 2026-12-22

Use appearance default or cards, exported RadioGroupAppearances and RADIO_GROUP_APPEARANCES. Radio children supply the title. Optional, noninteractive ReactNode slots are description, quota, price, period and status. Supply fully localized values including period punctuation. Keep all visible text in the native label. Status is independent of selection. The fieldset owns grouping, value and disabled state. Input owns ref, focus, Space and native arrow navigation. No purchase event. Use three equal columns above 743px of fieldset width and one otherwise, including five options (3+2). Map cr-packs and cr-pack to k12 gap, k14/k16 padding, 1.5px input-border, 12px corners, k2 content gap, k15 title and k20/k10 radio. Use text instead of unavailable text-strong and text-3 for secondary text contrast. Hover uses text-3, checked uses accent at 5% and accent border. Preserve native disabled behavior and show the focus ring on the card. Disable decorative micro transitions for reduced motion.

[Bodywork reference](https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo) checked on 2026-12-22 for package and usage states. See the component specification for token mapping. Storybook evidence: ThreeCards, FiveCards. No unresolved design review for this scope.

### RADIO-005 · Host styles · 2026-12-28

For `default` and `cards`, keep fieldset padding, margin and border at zero
and the legend at `--text` even with unlayered host fieldset and legend rules.
In `Accordion.Content` align both legend and options with the content edge.
Keep the `--k12` legend gap and the existing Bodywork radio and card states.
Verify Core/RadioGroup:InAccordion with host styles confined to the browser test.
