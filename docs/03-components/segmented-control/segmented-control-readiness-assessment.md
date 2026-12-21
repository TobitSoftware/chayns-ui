# SegmentedControl — Component Implementation Readiness Gate

## Gate Metadata

- Component Specification: `segmented-control-specification.md`
- Gate Result: READY
- Evidence: CORE-010–012, SEGMENT-001–003 and Bodywork `sticky-seg`.

## Gate Checks

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 01–09 | Specification, boundary, anatomy, semantics, API and DOM/ref | PASS | Root, label and button contracts are explicit. |
| 10–15 | Variants, state, ownership and Context | PASS | Required selection and roving-focus owner are defined. |
| 16–19 | Tokens, density, color and typography | PASS | Bodywork toggle token and generated foundation mapping exist. |
| 20–23 | Accessibility, keyboard, focus and motion | PASS | Radiogroup contract and all supported keys are fixed. |
| 24–30 | Content, layout, error/async, dependencies and overrides | PASS | Two-to-four usage scope and explicit omissions are documented. |
| 31–37 | Tests, visual verification, AI use, open points and implementation plan | PASS | Outside-child and disabled-key matrix is defined. |

## Final Assessment

SegmentedControl is READY for only the linked contract.

## Automatic selection extension — 2026-10-06

READY includes the confirmed automatic initial/replacement proposal contract in the
specification. Uncontrolled defaultValue is optional; controlled ownership remains.
Unit evidence covers missing/disabled/removal cases and StrictMode proposal de-duplication.
Native keyboard, focus, tokens, localization and reduced-motion contracts are unchanged.

## Global icon rule follow-up — 2026-10-06

READY remains the existing component contract with ICON-001–003 consistently
applied to owned action/information glyphs. Existing internal wrappers and native
owners determine Regular/Solid; API, token mapping, focus, events and geometry stay
unchanged. Bodywork/global source checked 2026-10-06; states and findings are in the
[icon rule review](../icon-rule-review-2026-10-06.md). No new design-review gap.


## Bodywork review, 2026-12-03

Checked #buttons segmented indicator; spring translation between selected options. The component stories listed in the specification are the runtime examples. The [December audit](../bodywork-audit-2026-12-03.md) distinguishes property comparisons from manual acceptance.

## Active-label-only proposal — 2026-12-07

The user confirmed SEGMENT-004 and SEGMENT-006–007, including a deliberate deviation from Bodywork's reduced inactive-button geometry. SEGMENT-005 is superseded: disabled buttons remain native and are skipped by keyboard navigation. Bodywork `#buttons`, `seg-reduced`, `seg-item` and `seg-label` in the live HTML and `tobit-ds.css` were checked on 2026-12-07; the user-provided screenshot illustrates the intended composition. Existing `--toggle-bg`, segment padding/radius and `--dur-spring` / `--spring-default` remain the agreed token basis. `Core/SegmentedControl:Default` documents only the existing all-labels variant; the new variant has no Storybook evidence yet.

**READY:** SEGMENT-009 resolves the accessibility blocker with the existing accessible Tooltip interaction, without duplicating the segment name as a description. The specification defines indirect composition, text/icon validation, responsive truncation and overflow, spring opacity/transform motion, interruption and Reduced Motion. `Core/SegmentedControl:ActiveLabelOnly` is the required Storybook evidence; no design-review point remains open. Browser and accessibility acceptance remain required before release.


### Administration · READY · 2026-12-16

Use a small neutral Badge without hover after the label. Include count in accessible name, inactive text and width measurement. Keyboard interaction remains on the radio alone. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: Counts.

### Intrinsic width · READY · 2026-12-21

SEGMENT-010 replaces the width reservation and scrolling behavior of Core 0.31.2. Bodywork `#buttons` uses equal columns for the standard strip and intrinsic sizing for `.seg.seg-reduced`. Normal Bodywork buttons use 8px by 18px padding, meta text, a 16px icon and 7px icon margin at default density. Core keeps inherited text, a 1em icon, the existing token gap and the sticky indicator border and shadow. The reduced reference uses `--k30` inactive squares and `--k12` active padding. SEGMENT-004 explicitly retains Core’s existing geometry where space permits. Keep `--toggle-bg`, `--k4` insets, `--k6` icon gap and the existing spring. No new API or tokens. Evidence in Core/SegmentedControl Default, ActiveLabelOnly, ActiveLabelOnlyConstrained and ActiveLabelOnlyViews. No open design review for sizing.

Live Bodywork HTML and tobit-ds.css retrieved on 2026-12-21 after retries. SEGMENT-011 is READY for the reduced label slot only. Use grid-template-columns and opacity with the existing spring, transform for the indicator and immediate layout with Reduced Motion. Test intermediate frames and reversal in both browser engines.

SEGMENT-012 is READY for the existing reduced label slot. The user confirmed the clipped reveal for the transition and settled ellipsis. Use the existing motion tokens and verify intermediate frames and final truncation in ActiveLabelOnlyViews in Chromium and WebKit.
