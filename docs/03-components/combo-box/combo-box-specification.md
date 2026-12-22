---
{
  "name": "ComboBox",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Select known options compactly; multiple selection with four or more options avoids an overly long checkbox list."
  ],
  "doNotUseWhen": [
    "Do not hide two or three independent choices when visible Checkbox controls suffice; do not use for free text or identity selection that requires avatar/channel business context."
  ],
  "alternatives": [
    "RadioGroup",
    "Checkbox",
    "TextField"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-10-06",
  "stories": [
    "Core/ComboBox:ComposedSingle",
    "Core/ComboBox:ComposedMultiple",
    "Core/ComboBox:IconOptions",
    "Core/ComboBox:SingleSelect",
    "Core/ComboBox:AsyncMultiple",
    "Core/ComboBox:TabOrder",
    "Core/ComboBox:Settings",
    "Core/ComboBox:EmptySelection",
    "Core/ComboBox:MultiSelect"
  ],
  "combinations": [
    "TextField",
    "Button",
    "Card"
  ]
}
---
# ComboBox — Component Specification

## Selection guide

Use when: Select known options compactly; multiple selection with four or more options avoids an overly long checkbox list.

Do not use when: Do not hide two or three independent choices when visible Checkbox controls suffice; do not use for free text or identity selection that requires avatar/channel business context.

Alternatives: RadioGroup, Checkbox, TextField.

## Metadata

- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Design Reference: user-provided ComboBox screenshot, checked 2026-09-29; Bodywork Design System `#picker`, checked 2026-09-21
- Relevant Decisions: COMBO-001–002, COMBO-005–012, DESIGN-011

## Confirmed contract

ComboBox is a non-editable native button that opens a popup listbox of `ComboBox.Option` children. The parent owns the selected value, option identity, popup state and keyboard interaction through React Context. `Option` is valid only under `ComboBox`, owns its native option row and uses a unique string `value` with visible `children` as its label. The open listbox is portalled to `document.body`, aligned to the trigger's lower edge with `--k4` spacing and given its border-box inline size; it tracks the trigger during scrolling and resizing so container overflow, including Accordion disclosure clipping, cannot cut it off.

The `multiple` prop selects the mode. Without `multiple`, `value`/`defaultValue` and `onValueChange` use a single string. With `multiple`, the value is the selected `ComboBox.Option` element collection and `onValueChange` returns that collection. The trigger displays the selected label in single-select and selected labels as a comma-separated list in multi-select; it displays the placeholder when no option is selected. This trigger value is a single line and truncates with an ellipsis when space is insufficient. Options remain visible when the popup opens, including selected options. The trigger has a pointer cursor. Enter, Space, Alt+ArrowDown, ArrowDown and ArrowUp open the popup. Opening focuses the first selected option, or the first option if none is selected. Options use the Listbox pattern with `role="option"`, roving `tabIndex` and `aria-selected`. Only single selection closes the popup.

Escape closes the popup and restores focus to the trigger. An outside click closes it and follows normal pointer focus. Tab and Shift+Tab close the popup and resume native traversal from the trigger. Single selection closes the popup and restores focus to the trigger. ArrowUp and ArrowDown navigate cyclically through focusable options; Home and End focus the first and last focusable options. Disabled options remain visible but are neither focusable nor selectable. When no visible placeholder is provided, `aria-label` or `aria-labelledby` is required.

Compatible native Button props and the ref target the trigger; `type` is always `button`. Consumer `onClick` and `onKeyDown` run before internal behavior, and `preventDefault()` suppresses that behavior. The user-provided screenshot, checked 2026-09-29, is the design reference for the revised trigger, selected single option and popup. Verification covers controlled and uncontrolled values, selected-option visibility, single- and multi-select closing behavior, keyboard navigation, disabled options, focus restoration, native Button props/ref, SSR, long localized content and reduced motion.

## Bodywork evidence

The user-provided screenshot defines the revised non-editable trigger, selected single-option checkmark, pointer cursor and popup state. The trigger retains the field geometry of `--input-py`, `--input-px`, a 1.5px border, 10px radius and the floating label pattern. The popup uses `--z-popover`, `--surface`, `--border`, 12px radius, `--shadow-pop` and compact option rows with `--k9`/`--k12` padding. It is fixed-positioned in its document-body portal with `--k4` spacing below the trigger and uses matching border-box width. The Bodywork `#inputs` select examples checked on 2026-12-03 use a top-left origin, a negative `--motion-shift-s` and `--motion-scale-in`. Entry uses `--dur-short`/`--ease-enter` for opacity and `--dur-spring`/`--spring-default` for transform. Exit uses `--dur-short-out`/`--ease-exit` for both. Reduced motion keeps the opacity transition. Trigger feedback uses `--dur-micro` and the chevron uses the same spring as the entry. Multi-Select uses checkbox option geometry and comma-separated trigger labels. The documented use case is four or more options; the component also exposes the confirmed single-select mode.

## Verification contract

The implementation covers controlled and uncontrolled values, opening with all options visible, single- and multi-option selection, Escape and outside-close behavior, cyclic keyboard navigation, disabled options, focus restoration, generated ARIA relationships, native Button props/ref, SSR, portal rendering and alignment inside an Accordion, and long localized trigger values/placeholders with ellipsis. Storybook includes the canonical compound example and interaction evidence. Reviewed states are default, focus, open, selected, multi-selected and reduced motion.

## Foundation audit — 2026-10-06

The listbox shares the trigger's resolved accessible name. Option IDs encode the
complete value so punctuation cannot collapse distinct values into one DOM ID.
Closing content unmounts after its computed transition duration, including a
zero-duration/reduced-motion fallback when no transitionend event is dispatched.
Composed refs preserve consumer cleanup. Regression tests exercise these cases.

## Global icon rule follow-up — 2026-10-06

Owned action glyphs follow ICON-001–003: Regular at rest/disabled and Solid on
enabled hover/active; informational markers stay Regular. The existing internal
renderers use wrappers to remain stable under Font Awesome SVG replacement. Public
props, token geometry, native events and focus ownership remain unchanged. The
[icon rule review](../icon-rule-review-2026-10-06.md) records owner-specific findings
and consumer-content boundaries.


### Administration · READY · 2026-12-16

Optional icon ReactNode is decorative, noninteractive and never part of option text. Reuse k8 spacing and repeat only for single selection. Preserve option keyboard behavior and text search. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: IconOptions.

## Empty selection (COMBO-013, 2026-12-21)

Render the placeholder exactly once inside the empty trigger, including while
focused or open. With a displayed value, show the value inside and float the
placeholder above it. Clearing the last value restores the empty state.
Keep the label space, ellipsis, trigger geometry and accessible name for the
button and listbox stable. Explicit accessible names retain precedence.

## Settings review · 2026-12-22

Multiple selection keeps the list mounted and focused on the toggled option across controlled updates. Use aria-busy during background writes. Native disabled blocks changes. Escape restores trigger focus. Single selection still closes. Confirmed by the Settings request within the existing READY scope. [Bodywork Settings](https://tappqa.tobit.com/Bodywork/Designsystem/#/leitfaeden/settings) defines row typography and immediate updates. Existing geometry, motion and tokens remain unchanged.

### Settings · READY · 2026-12-22

COMBO-008. On Tab or Shift+Tab from an option, briefly focus the trigger with preventScroll and allow native traversal. Escape returns focus, outside pointer follows its target. Verify TabOrder and AsyncMultiple. ADMIN-014 uses existing controls in the Settings story without a new public component or token. Confirmed user decision supplementing [Bodywork Settings](https://tappqa.tobit.com/Bodywork/Designsystem/#/leitfaeden/settings). No pending design review for this scope.


### COMBO-014 · READY · 2026-12-22

Keep the ReactNode children contract and the existing icon slot. Extract text from strings, numbers, arrays, fragments and nested static children without mounting, cloning or invoking components. Preserve punctuation and spacing. Ignore booleans, empty nodes and aria-hidden content. Custom components with no static text children cannot supply a label. Single and multiple selection use the same text and preserve the existing ellipsis, keyboard and focus contract. The trigger keeps its accessible name. Include the current selection alongside consumer description IDs.

[Bodywork reference](https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo) checked on 2026-12-22 for package and usage states. Apply the existing component tokens and the confirmed settings decision for states outside that reference. Storybook evidence: ComposedSingle, ComposedMultiple. No unresolved design review for this scope.
