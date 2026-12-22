# Switch — Component Implementation Readiness Gate

## Gate Metadata

- Component Specification: `switch-specification.md`
- Gate Result: READY
- Evidence: CORE-010–012, INPUT-007, Bodywork Switch, generated token baseline.

## Gate Checks

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 01–09 | Specification, boundary, anatomy, semantics, API and DOM/ref | PASS | Native input target, required label and fixed type are specified. |
| 10–15 | Variants, state, ownership and Context | PASS | Native checkbox owns state; no variants or Context exist. |
| 16–19 | Tokens, density, color and typography | PASS | Exact Bodywork track/knob geometry and token mapping are documented. |
| 20–23 | Accessibility, keyboard, focus and motion | PASS | Native behaviour and transform-only knob motion are complete. |
| 24–30 | Content, layout, error/async, dependencies and overrides | PASS | Immediate-setting boundary, localization and exclusions are explicit. |
| 31–37 | Tests, visual verification, AI use, open points and implementation plan | PASS | Full verification matrix is defined; no blocking ambiguity remains. |

## Final Assessment

Switch is READY for only the linked contract.


## Bodywork review, 2026-12-03

Checked #picker switches; 42 × 24 CSS-pixel track, k3 inset, white k18 knob, 18px travel and spring translation. The component stories listed in the specification are the runtime examples. The [December audit](../bodywork-audit-2026-12-03.md) distinguishes property comparisons from manual acceptance.


### Administration · READY · 2026-12-16

Exception for named table actions. hideLabel clips the content including optional description using the native checkbox hiding pattern. Keep required text, label association, focus and Space. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: HiddenLabel.

## Settings review · 2026-12-22

[Bodywork mapping and confirmed decisions](../../02-design-system/settings-review.md). Multiline, Disabled and HiddenLabel cover --fs-body at weight 400 and native labels. Existing motion and reduced-motion behavior remain unchanged. No new public API approved.
