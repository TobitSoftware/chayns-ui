---
{
  "name": "ComposerFrame",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Lay out a communication form with a heading, body and footer actions."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/#/muster/composer",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/ComposerFrame:Message"
  ]
}
---
# ComposerFrame

C2 and Bodywork #composer define the presentational card frame for editing
a message. The root is a native div with compatible props/ref. The caller
supplies a localized heading, optional saved status, body controls and footer
actions. Status is polite and does not take focus. All fields are native or
delivered by existing Core components. Bodywork uses 16px card radius, border,
k14/k20 header/footer padding, k18/k20 body padding, k12 field gaps,
k10 action gaps and surface-2 footer. The header has a decorative pen icon,
fs-body/600 heading, fs-caption status. The footer wraps on narrow layouts
and leaves one primary action to its owner. No frame motion.

## Address fields extension (2026-12-15)

`ComposerFrame` accepts an optional `fields` slot directly after the header.
`ComposerAddressFields` provides the documented Bodywork recipient and subject
rows for this slot. It composes controlled SearchBox controls with localized
visible labels and input placeholders, native Cc/Bcc pressed buttons, and a
native controlled subject input. Its compatible div props/ref address the root.
The owner supplies row values, suggestions, slots, accessibility labels,
toggle state and callbacks. The parent owns selection, display and draft state.
The component does not retrieve or interpret recipients.

The supplied Bodywork HTML/CSS (2026-12-15) maps rows to `--k8` gap,
`--k10`/`--k16` padding, 49 units minimum height, `--border-soft`, `--fs-meta`
and wrap; buttons use 28 units, `--k10`, pill radius, and `--surface-alt`/
`--accent` when pressed or hovered. The input is transparent. Explicit focus
rings and 24px minimum pointer targets supplement the reference for WCAG.
Labels and placeholders use `--text-3` instead of Bodywork's `--muted`, whose
light-theme contrast on `--surface` falls below 4.5:1.
Reduced motion removes the reference color/background transition. SearchBox
retains its native combobox and portal contract. Localized text, reflow, native
keyboard access and screenreader labels are required; manual accessibility,
forced-color and visual review remain release obligations.

### Compact rows and keyboard focus (2026-12-15)

The user requested more compact An/Cc/Bcc/subject rows and delegated the exact
spacing. Rows use `--k40` minimum border-box height and `--k4`/`--k12` padding;
content wraps without clipping and pointer targets retain their minimum size.
This intentionally replaces the Bodywork row spacing above. A keyboard-focused
input highlights its entire row with an inset focus outline; mouse focus does
not add this outline. Buttons keep their own keyboard focus indication. Browsers
without `:has()` retain the existing input focus outline as an accessible fallback.
Input modality is tracked from pointer presses and Tab navigation; no focus is
moved programmatically.

### Edge-to-edge content and footer (2026-12-15)

The user requested composed editor content to reach the ComposerFrame edges and
the footer to have no background. `edgeContent` is an optional edge-to-edge slot;
`beforeContent` appears before it and ordinary `children` after it, retaining
the normal body padding for those other elements. The slot has no padding of
its own. The footer is transparent and keeps its separator and action spacing.
This intentionally overrides the earlier Bodywork-derived footer surface for
all ComposerFrame uses. Core/ComposerFrame and Business/MultiChannelComposer
stories provide layout evidence; keyboard and visual release checks still apply.
