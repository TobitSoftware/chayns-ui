# TextField — Component Implementation Readiness Gate

## Gate Metadata

- Component Specification: `text-field-specification.md`
- Gate Result: READY
- Evidence: CORE-012; INPUT-005–010; Bodywork `.ff`, `.input-anim`, `.ff-help` and `tobit-ds.css` inspected 2026-09-17; generated token baseline.

## Gate Checks

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 01–09 | Specification, boundary, anatomy, semantics, API and DOM/ref | PASS | One input target, visible label, generated IDs and exact omitted props are fixed. |
| 10–15 | Variants, state, state owner and Context | PASS | INPUT-014 sizes, no Context; native input owns value and standard states. |
| 16–19 | Tokens, density, color and typography | PASS | Token dependencies and exact Bodywork geometry are recorded. |
| 20–23 | Accessibility, keyboard, focus and motion | PASS | Native input contract, linked descriptions and transform-only motion are specified. |
| 24–30 | Content, layout, async/error, dependencies and overrides | PASS | Localization, full-width layout, error ownership and exclusions are explicit. |
| 31–33 | Tests, visual verification and AI usage | PASS | Runtime/type/story/manual matrix and selection rule are defined. |
| 34–37 | Open decisions, repository, approval and implementation plan | PASS | CORE-012 resolves native defaults; no component-relevant ambiguity remains. |

## Final Assessment

TextField is READY for only the linked contract.


## Bodywork review, 2026-12-03

Checked #inputs .ff; input-pt/pb, label inset and spring float, micro focus transition and split label background. The component stories listed in the specification are the runtime examples. The [December audit](../bodywork-audit-2026-12-03.md) distinguishes property comparisons from manual acceptance.

## Unit and pending verification — READY, 2026-12-03

B1 and Bodywork #inputs resolve the suffix and pending status variants.
The TextField specification fixes token placement, native input ownership,
localized name/description, announcement priority, reduced motion and
the Storybook acceptance cases. No dependency or new component is needed.


### Administration · READY · 2026-12-16

Controlled search opts in via type search, clearLabel, string value and onValueChange. Native onChange and onKeyDown first, preventDefault cancels. Clear button and Escape emit empty string and focus the field. Read-only and disabled fields never clear. Leave empty Escape to parent. ACC-012 surface, k8 gap, k12 inline padding and focus ring, k24 minimum clear target. The outer search border box matches the standard field border box in S, M and L, excluding floating-label space and help text. It uses the standard body line height, input block padding and border width. No extra motion. Supply an accessible name. Native placeholder replaces floating label only in this mode. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: ListSearch.

## Compact fields and long units · READY · 2026-12-30

INPUT-014 confirms both sizes, native prop compatibility, value priority,
ellipsis and focus on unit activation. The Bodywork `#eingabe` €/% examples
checked on 2026-12-30 still specify k36. Reloading tobit-ds.css confirmed the
.ff and .ff-suffix default rules. ADMIN-015 supplies the mapping for k32,
fs-meta and k8 in compact fields. The specification covers native focus,
descriptions, empty and filled fields, validation, disabled and read-only
states, scaling, direction and motion. Storybook covers Core/TextField
CreditLimits (280/160px), WithUnit, ListSearch and Core/ColorPicker Alpha,
alongside runtime and type tests. No open design review or new dependency.

Chromium and WebKit checks on 2026-12-30 covered S/M/L, light/dark,
LTR/RTL, normal and doubled text, touch emulation, focus and error placement.
At M the compact border box measured 32px. Both sizes showed the entire
credit unit at 280px and truncated it at 160px at normal scale. Browser
accessibility snapshots kept the visible symbols out of the input name.
Manual screen reader and physical device checks remain release checks.
