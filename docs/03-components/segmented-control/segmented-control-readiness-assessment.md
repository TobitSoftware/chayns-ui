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

**READY:** SEGMENT-009 resolves the accessibility blocker with the existing accessible Tooltip interaction, without duplicating the segment name as a description. The specification defines indirect composition, text/icon validation, width reservation, responsive truncation and overflow, spring opacity/transform motion, interruption and Reduced Motion. `Core/SegmentedControl:ActiveLabelOnly` is the required Storybook evidence; no design-review point remains open. Browser and accessibility acceptance remain required before release.


### Administration · READY · 2026-12-16

Use a small neutral Badge without hover after the label. Include count in accessible name, inactive text and width measurement. Keyboard interaction remains on the radio alone. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: Counts.

### Active-label-only scroll area · READY · 2026-12-21

SEGMENT-004, SEGMENT-007 and SEGMENT-009 cover the correction. The Bodywork review of 2026-12-07 and the confirmed geometry remain applicable. The existing `--k4` insets, width reservation, spring motion, truncation, Tooltip and native scrolling contracts are unchanged. `Core/SegmentedControl:ActiveLabelOnlyViews` covers the two German view labels and a longer translation. No new API, token or design review is required.

The defect reproduces in the published Core 0.30.4 and the same component ships in 0.31.0. The Core patch changeset targets 0.31.1. After publication, recheck the Threads host at 1470 CSS pixels with the matching Core stylesheet and always-visible scrollbars. Confirm equal insets in both selections, zero horizontal overflow at full width and keyboard access at narrow widths. Host verification is pending.
