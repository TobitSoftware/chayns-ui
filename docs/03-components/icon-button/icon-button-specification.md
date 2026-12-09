---
{
  "name": "IconButton",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Choose a compact icon-only action when its meaning is established and a localized accessible name is supplied."
  ],
  "doNotUseWhen": [
    "Do not squeeze an ordinary Primary button into an icon control or omit an accessible name; use Button when a visible label helps."
  ],
  "alternatives": [
    "Button"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/",
    "../button/button-specification.md"
  ],
  "checkedOn": "2026-10-06",
  "stories": [
    "Core/IconButton:NoHoverLift",
    "Core/IconButton:Attachment",
    "Core/IconButton:GhostToggle",
    "Core/IconButton:Highlighted",
    "Core/IconButton:Disabled",
    "Core/IconButton:Loading",
    "Core/IconButton:AllVariants"
  ],
  "combinations": [
    "List",
    "Card",
    "Tooltip"
  ]
}
---
# IconButton — Component Specification

BUTTON-024 (2026-12-09) supersedes the Outline size increment below: every
variant uses the Ghost square outer dimensions, with borders included.

BUTTON-023 (2026-12-09) excludes Ghost from hover lift and decorative shadows,
independent of `disableHoverLift`. Existing focus ring, colors/icons and press
scaling remain; see the shared Button specification's Ghost elevation contract.

The user-confirmed BUTTON-022 sizing correction (2026-12-09) replaces ctrl-h
with the matching single-line text Button height, including outline borders.
See the shared Button specification's “Equal control heights” section.

The user-confirmed `disableHoverLift` extension (2026-12-08) in the shared Button
specification applies: only hover translation is suppressed, not colors, icon
switching or active press scaling.

The controlled ghost-toggle extension confirmed 2026-12-08 in the shared Button
specification applies to IconButton too: optional isActive owns aria-pressed,
persists accent/Solid state and leaves toggling to the consumer onClick handler.

## Selection guide

Use when: Choose a compact icon-only action when its meaning is established and a localized accessible name is supplied.

Do not use when: Do not squeeze an ordinary Primary button into an icon control or omit an accessible name; use Button when a visible label helps.

Alternatives: Button.

This component shares its confirmed API, native/ref, token, accessibility and acceptance
contract with [button specification](../button/button-specification.md).
Read that normative specification before implementation.
