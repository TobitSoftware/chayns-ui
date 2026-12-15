# SplitButton — Component Implementation Readiness Gate

- Component Specification: `split-button-specification.md`
- Gate Result: READY

READY extension 2026-12-15: the user authorized the controlled `collapsed`
mode documented in the specification for AppLayout's navigation. It requires an
icon, retains the primary native action and accessible label, closes the popup,
and transfers focus only from the disappearing secondary trigger or menu. Existing
SplitButton/IconButton geometry and styles and AppLayout's spring are the
user-confirmed reference after Bodywork returned HTTP 404. Reduced Motion switches
immediately. `Layout/AppLayout:NavigationSplitButton` is the required Storybook
evidence; focus transfer and disabled behavior are covered by unit tests. Manual
keyboard, screenreader and visual accessibility checks remain required before
release. No design-review point remains open.

The user additionally confirmed that simultaneous collapse and disabling moves
focus from the disappearing secondary control or menu to an available enabled
AppLayout CollapseToggle. The optional `onCollapseFocusFallback` callback
provides this behavior without coupling Core to Layout; without a fallback,
no replacement focus is set.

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
