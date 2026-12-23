---
{
  "name": "TextField",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Enter free single-line text with a floating label and optional help/error/counter."
  ],
  "doNotUseWhen": [
    "Do not use for known finite choices, multiline text or date selection."
  ],
  "alternatives": [
    "ComboBox",
    "TextArea",
    "DateTimePicker"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-03",
  "stories": ["Core/TextField:ListSearch",
    "Core/TextField:WithUnit",
    "Core/TextField:Validating",
    "Core/TextField:ErrorOverridesValidation",
    "Core/TextField:Default",
    "Core/TextField:ReadOnly",
    "Core/TextField:HelpAndCounter",
    "Core/TextField:Error",
    "Core/TextField:Disabled",
    "Core/TextField:Password"
  ],
  "combinations": [
    "Checkbox",
    "RadioGroup",
    "Button"
  ]
}
---
# TextField — Component Specification

## Selection guide

Use when: Enter free single-line text with a floating label and optional help/error/counter.

Do not use when: Do not use for known finite choices, multiline text or date selection.

Alternatives: ComboBox, TextArea, DateTimePicker.

## Metadata

- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Design Reference: Bodywork Design System `.ff`, `.input-anim` and `.ff-help`, retrieved 2026-09-17
- Relevant Decisions: CORE-012, INPUT-006, INPUT-009–012, A11Y-001–007, DENSITY-001–005

## Purpose and boundary

TextField is a labelled, single-line native text input with optional help, error and counter content. Use it for one editable value, including password values through the native `type="password"` contract. It is not a select, combobox, date picker or a substitute for TextArea.

## Public API and native-prop ownership

```ts
interface TextFieldProps extends Omit<
  React.ComponentPropsWithRef<'input'>,
  'aria-describedby' | 'aria-invalid' | 'children'
> {
  helpText?: React.ReactNode;
  error?: React.ReactNode;
  counter?: React.ReactNode;
}
```

| Public surface | Rendered element / ref | Ownership |
| --- | --- | --- |
| Standard input props including `type`, `max`, `maxLength`, `inputMode`, `required`, `value`, `defaultValue`, `onChange`, `data-*` and compatible `aria-*` | native `<input>` / `HTMLInputElement` | forwarded unchanged |
| `placeholder` | associated native `<label>` and internal input placeholder | component owns Bodywork floating placement; the input receives a single space solely for `:placeholder-shown` |
| `helpText`, `error`, `counter` | help row below the input | component owns generated IDs and placement |
| `aria-describedby` | input | omitted; component owns its generated description IDs |
| `aria-invalid` | input | omitted; `true` exactly when `error` is present |
| `children` | n/a | forbidden; a native input has no children |

The ref targets the input. A consumer `id` is preserved; otherwise React generates a stable ID. `placeholder` is the visible, associated Bodywork floating label rather than a literal input placeholder; it is the explicit native-prop collision. Generated `aria-describedby` contains help and error IDs in that order. Counter is intentionally visible but not described. No event handler is wrapped: consumer handlers retain React/native order and cancellation.

## DOM, composition and state

The non-semantic root `<div class="chayns-text-field">` is not a public prop target. It contains the input, the associated floating label when `placeholder` is present, and optional help row. There is no separate component `label` prop, children, public part or Context. The input retains its normal controlled/uncontrolled contract; the component stores no value state. Empty, filled, focus, hover, disabled and readonly states come from the native input and Bodywork CSS.

## Visual, density and motion contract

Bodywork defines `--input-py`, `--input-px`, a `1.5px` border, `10px` radius, `--input-border`, `--surface`, `--text`, `--muted`, `--accent`, `--danger`, `--disabled-*`, `--surface-2` and focus-ring tokens. Its label is positioned at `top: 0`, `left: calc(var(--input-px) + 1.5px - var(--k5))`, moves with Bodywork’s exact transform on native `:placeholder-shown` and `:focus`, and uses the documented transform/color transitions. The resting label uses `--text-3` instead of Bodywork’s `--muted`, because `--muted` is 4.0:1 on `--surface` and fails the confirmed WCAG 2.2 AA requirement. The help row uses `--fs-caption`, `--k10` gap and documented `6px` top margin. The field fills its container and has no external margin. Reduced motion disables the decorative label transition.

## Accessibility, content and verification

The native input supplies editing, form and keyboard semantics. When present, the associated floating label supplies its accessible name; compatible `aria-label` or `aria-labelledby` remain available for the documented native control. Help and error remain visible together and are linked; error sets `aria-invalid="true"`. No live region is added. Native Tab, editing, selection, clipboard and input-mode behaviour apply without custom handlers.

Runtime tests cover label/description wiring, error ownership, native props/ref, controlled/uncontrolled values, disabled/readonly behaviour and SSR. Type tests accept native, data and ARIA props and reject `children`, `aria-describedby` and `aria-invalid`. Stories and manual checks cover placeholder, help/error/counter, input modes, long localized content, keyboard editing, zoom/reflow, forced colors, S/M/L density and light/dark modes.

## AI usage contract

Use TextField only for a labelled one-line native input. Put native input attributes on TextField and supply its visible floating label through `placeholder`. Do not import internal markup, add children, add a separate label prop, or invent slots and variants.

## Numeric unit and pending verification

B1 confirms the optional `unit` pair `{ symbol, label }` and a localized
`validationPending` string on TextField. The visual symbol is decorative
and the spoken unit joins the input's generated description. The input
retains its native value/type/inputMode/ref. A pending message replaces help
and sets aria-busy while there is no error. When both are supplied, error and
normal help win and no busy state is exposed. The counter occupies its
existing slot. A status region announces the pending text politely while
leaving focus on the input. Supply a short symbol and an expanded localized
unit label. The layout uses the Bodywork k36 trailing reservation, 14px inset
and value-baseline position. The suffix never intercepts the pointer.
Bodywork #inputs and .ff-suffix were checked on 2026-12-03. Core/TextField
WithUnit, Validating and ErrorOverridesValidation cover density geometry,
description, pending and error precedence. The suffix itself has no motion.


### Administration · READY · 2026-12-16

Controlled search opts in via type search, clearLabel, string value and onValueChange. Native onChange and onKeyDown first, preventDefault cancels. Clear button and Escape emit empty string and focus the field. Read-only and disabled fields never clear. Leave empty Escape to parent. ACC-012 surface, k8 gap, k12 inline padding and focus ring, k24 minimum clear target. The outer search border box matches the standard field border box in S, M and L, excluding floating-label space and help text. It uses the standard body line height, input block padding and border width. No extra motion. Supply an accessible name. Native placeholder replaces floating label only in this mode. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: ListSearch.

### Space for the floating label

The field wrapper reserves half of the label's unscaled line height above the
input whenever a floating label is present. The reservation is stable for
empty, focused and filled fields and follows the body text role in the active
theme. The label and optional unit keep their existing position relative to
the input border. The search pill and fields without a visible label keep their
existing height. Evidence: Accordion / Direct Form Fields.
