# ComboBox — Component Implementation Readiness Gate

- Specification: `combo-box-specification.md`
- Gate Result: READY
- Checked: 2026-09-29; user-provided ComboBox screenshot checked 2026-09-29; Bodywork `#picker` and `tobit-ds.css` previously inspected 2026-09-21

The former editable-input contract is superseded by confirmed Button/Listbox decisions COMBO-001 and COMBO-006–012. The native Button-prop/ref mapping, accessible-name requirement, body-portal popup with trigger alignment during scrolling and resizing, popup and focus behavior, disabled-option contract, selected-option visibility, single-line trigger-value ellipsis, screenshot-based trigger/popup evidence, and verification matrix are explicit.

## Global icon rule follow-up — 2026-10-06

READY remains the existing component contract with ICON-001–003 consistently
applied to owned action/information glyphs. Existing internal wrappers and native
owners determine Regular/Solid; API, token mapping, focus, events and geometry stay
unchanged. Bodywork/global source checked 2026-10-06; states and findings are in the
[icon rule review](../icon-rule-review-2026-10-06.md). No new design-review gap.


## Motion recheck, 2026-12-03

Bodywork `#inputs`, `.dialog-in` and `.dialog-out` define the entry,
exit and reduced-motion states for the popup. COMBO-011 confirms the updated
motion and existing portal geometry. Core/ComboBox SingleSelect and MultiSelect
cover opening, selection, dismissal and focus.


### Administration · READY · 2026-12-16

Optional icon ReactNode is decorative, noninteractive and never part of option text. Reuse k8 spacing and repeat only for single selection. Preserve option keyboard behavior and text search. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: IconOptions.

## COMBO-013 — READY, 2026-12-21

User clarification of the existing Bodywork field and screenshot contract.
Use the existing trigger and floating label tokens. No new API or motion.
Core/ComboBox:EmptySelection covers both states. Check single selection,
multi-select reset, accessible naming and unchanged geometry.

## Settings review · 2026-12-22

[Bodywork mapping and confirmed decisions](../../02-design-system/settings-review.md). AsyncMultiple covers immediate changes and controlled updates. Existing motion and reduced-motion behavior remain unchanged.

### Settings · READY · 2026-12-22

COMBO-008. On Tab or Shift+Tab from an option, briefly focus the trigger with preventScroll and allow native traversal. Escape returns focus, outside pointer follows its target. Verify TabOrder and AsyncMultiple. ADMIN-014 uses existing controls in the Settings story without a new public component or token. Confirmed user decision supplementing [Bodywork Settings](https://tappqa.tobit.com/Bodywork/Designsystem/#/leitfaeden/settings). No pending design review for this scope.


### COMBO-014 · READY · 2026-12-22

Der Trigger verbindet Text, Zahlen und verschachtelte Textgruppen in JSX-Reihenfolge. Der ausgewählte Text ergänzt die zugängliche Beschreibung.

[Bodywork reference](https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo) checked on 2026-12-22 for package and usage states. Apply the existing component tokens and the confirmed settings decision for states outside that reference. Storybook evidence: ComposedSingle, ComposedMultiple. No unresolved design review for this scope.
