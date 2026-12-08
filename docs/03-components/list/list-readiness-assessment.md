# List — Component Implementation Readiness Gate

## Gate Metadata

- Component Specification: `list-specification.md`
- Gate Result: READY
- Evidence: CORE-010–012, LIST-006–010 and Bodywork row treatment.

## Gate Checks

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 01–09 | Specification, purpose, APIs, anatomy and DOM/ref owners | PASS | `ul`, `li`, Action and all semantic placement parts are exact. |
| 10–15 | State, variants, Context and ownership | PASS | Only parent validation Context exists; native controls own interaction. |
| 16–19 | Tokens, density, colour and typography | PASS | Existing Bodywork list token mapping applies. |
| 20–23 | Accessibility, keyboard, focus and motion | PASS | Valid interactive sibling structure and native behaviour are defined. |
| 24–30 | Content, responsive layout, dependencies and overrides | PASS | Localised status label and native targets are explicit. |
| 31–37 | Tests, migration, AI use and open points | PASS | Breaking migration and parent-placement tests are defined. |

## Final Assessment

List is READY for only the linked compound contract.

## Three-line scope — 2026-12-08

**READY** for the three-line extension in the current specification. The user
confirmed the appearance API and sender/info/status slots, plus text-3 instead
of Bodywork muted for small secondary text. Source: current Bodywork index.html
“Dreizeilig” and tobit-ds.css list-item rules, including current, attachment,
status and plain examples. Token mapping, native owners, slots, clamping,
keyboard/focus and Reduced Motion are specified. Stories ThreeLine and
ThreeLineConstrained provide executed browser evidence for geometry, current
state, native keyboard focus, separate trailing controls, ellipsis, two-line
clamping and constrained 320px layout. Eight List unit cases cover native
contracts, callbacks, slots/ref forwarding, appearance values and invalid
placement. Type checks cover the enum and literal API; package build and
documentation checks pass. These automated checks do not replace manual
screenreader, density, Light/Dark and zoom acceptance. The compact API and
visual contract remain unchanged. No unresolved DESIGN REVIEW item remains
within this confirmed scope.

## Bodywork review, 2026-12-03

Checked #karten .row-anim; row hover uses the micro duration and enter curve. The component stories listed in the specification are the runtime examples. The [December audit](../bodywork-audit-2026-12-03.md) distinguishes property comparisons from manual acceptance.
