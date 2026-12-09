# SplitButton — Component Implementation Readiness Gate

- Component Specification: `split-button-specification.md`
- Gate Result: READY

READY correction 2026-12-09, BUTTON-024: every variant matches Ghost height
and width through shared Button padding and Outline border compensation.
Joined geometry, native owners, focus and popup behavior remain unchanged.
MatchingControlHeights defines cross-variant dimension checks at S/M/L;
no new Bodywork measurements or executed evidence are claimed.

READY correction 2026-12-09, BUTTON-023: both Ghost halves exclude hover lift
and decorative shadows while preserving focus rings, press scaling, icons
and popup behavior. The shared Button assessment records the user-confirmed
reference, failed live Bodywork retrieval and unchanged tokens/Reduced Motion.
GhostWithoutElevation defines browser coverage without claiming execution.

READY sizing correction 2026-12-09 under BUTTON-022: remove the trigger's
vertical padding so the text half determines the shared height. Existing
horizontal geometry, native semantics, popup and motion stay unchanged.
MatchingControlHeights supplies regression cases, not claimed executed evidence.
- Evidence: Button contract, Popup compound contract and existing Bodywork join geometry.

The native owners, PopupList delegation, keyboard/focus model, disabled behaviour, visual token mapping and verification matrix are explicit. SplitButton is READY for only this contract.

## Global icon rule follow-up — 2026-10-06

READY remains the existing component contract with ICON-001–003 consistently
applied to owned action/information glyphs. Existing internal wrappers and native
owners determine Regular/Solid; API, token mapping, focus, events and geometry stay
unchanged. Bodywork/global source checked 2026-10-06; states and findings are in the
[icon rule review](../icon-rule-review-2026-10-06.md). No new design-review gap.

## Bodywork motion correction — 2026-10-06

READY includes reuse of BUTTON-017 on both native halves, as confirmed by the
live Bodywork Split-Button example's shared Button classes. The specification
records source/date, timing, token mapping, hover/press precedence, Reduced Motion
and existing Primary/AllVariants/Disabled Storybook evidence. Joined geometry,
public API and PopupList ownership remain intact; no open design review applies.
# Optional hover lift — 2026-12-08

READY for user-confirmed disableHoverLift on both SplitButton native controls.
The shared Button specification defines the bounded motion override; no popup,
keyboard, chevron or active-press behavior changes.
Executed evidence: NoHoverLift renders both controls with the consumed prop;
live Chromium hover/press checks pass for both controls in all four variants.
Unit, existing Storybook, build, type, lint and documentation checks pass.
