---
{
  "name": "SplitButton",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Pair a principal action with related variants, such as send, send later and save draft."
  ],
  "doNotUseWhen": [
    "Do not use when alternatives are equivalent without a principal action; choose separate outline Buttons. A primary SplitButton counts toward the one-primary-per-scope limit."
  ],
  "alternatives": [
    "Button",
    "PopupList"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/"
  ],
  "checkedOn": "2026-10-06",
  "stories": [
    "Core/SplitButton:MatchingControlHeights",
    "Core/SplitButton:NoHoverLift",
    "Core/SplitButton:Primary",
    "Core/SplitButton:AllVariants",
    "Core/SplitButton:Disabled",
    "Core/SplitButton:LongLocalizedLabel"
  ],
  "combinations": [
    "Button",
    "PopupList",
    "Card"
  ]
}
---
# SplitButton — Component Specification

## Collapsed mode — 2026-12-15

The optional controlled `collapsed` boolean defaults to false. When true, `icon`
is required and only the primary action is visually shown as the round existing
IconButton style. Its label remains the accessible name, its native button,
handler and disabled state remain unchanged, and the secondary action is
unavailable. The popup closes on collapse. If focus was on its trigger or in its
menu, focus moves to the primary action; otherwise focus is not moved. On
expansion the regular SplitButton returns. AppLayout controls this mode in its
navigation slot; the parent owns width motion. With Reduced Motion it changes
immediately. Bodywork returned HTTP 404 on 2026-12-15; the user confirmed existing
SplitButton and IconButton visuals as the reference. Storybook evidence:
`Layout/AppLayout:NavigationSplitButton`.

When the same update disables the primary action, it cannot receive focus. In
this case the optional `onCollapseFocusFallback` callback runs only if the
removed trigger or menu had focus; without a callback no replacement focus is
set. AppLayout uses this callback to focus its enabled CollapseToggle.

READY correction, BUTTON-024 (2026-12-09): all variants match Ghost outer
height and width for identical content/density. The text half uses the shared
Ghost padding; Outline paints the border inside both halves without affecting layout.
The trigger retains k14 outer inline spacing and stretches to the text half.
MatchingControlHeights compares both halves and wrapper against Ghost.

READY correction, BUTTON-023 (2026-12-09): both Ghost halves have no hover lift
or decorative shadows, regardless of `disableHoverLift`. Color/icon feedback,
press scaling, focus ring and popup behavior remain unchanged. The shared
Button Ghost elevation contract and GhostWithoutElevation story apply.

READY sizing correction, BUTTON-022 (2026-12-09): the unchanged text Button
determines the overall height. The menu trigger has zero vertical padding
and stretches to that height, including when the label wraps. Horizontal
k14 padding, borders, popup behavior and focus ownership remain unchanged.
Core/SplitButton:MatchingControlHeights compares Button, IconButton and both
SplitButton halves across variants, densities and disabled states.

READY user-confirmed extension (2026-12-08): optional `disableHoverLift`, default
false, applies the shared Button contract to both primary and popup trigger.
It is consumed on the container and forwarded only as component configuration,
never a native attribute. Hover colors/icons/shadows remain; active press
scaling, chevron rotation and popup behavior are unchanged. See the shared
Button specification's “Optional hover lift” section.

## Selection guide

Use when: Pair a principal action with related variants, such as send, send later and save draft.

Do not use when: Do not use when alternatives are equivalent without a principal action; choose separate outline Buttons. A primary SplitButton counts toward the one-primary-per-scope limit.

Alternatives: Button, PopupList.

- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Relevant Decisions: CORE-010–012, POPUP-005–008, SPLIT-001–004

SplitButton composes one native primary Button and the public PopupList trigger for related alternatives. The wrapper owns compatible div props and ref; primary Button props are the documented `variant`, `children`, `icon`, `onClick` and `disabled` contract. The secondary trigger is owned by PopupList, including its expanded state, dismissal and menu focus. Both controls remain sibling native buttons in DOM order.

All four Button variants are supported. Disabled disables both buttons. The primary action and alternatives use their native handlers; alternative activation closes the PopupList through its public composition and restores trigger focus. SplitButton owns no overlay state, ARIA menu attributes or private portal. The primary label provides the secondary trigger name through `aria-labelledby` while the chevron remains decorative.

Bodywork joined geometry applies: the primary end radius is removed, a 1px gap separates both actions, and both native halves reuse the confirmed Button hover/press motion (BUTTON-017). Tests cover independent primary/secondary activation, disabled state, visible trigger name and PopupList integration.

## Global icon rule follow-up — 2026-10-06

Owned action glyphs follow ICON-001–003: Regular at rest/disabled and Solid on
enabled hover/active; informational markers stay Regular. The existing internal
renderers use wrappers to remain stable under Font Awesome SVG replacement. Public
props, token geometry, native events and focus ownership remain unchanged. The
[icon rule review](../icon-rule-review-2026-10-06.md) records owner-specific findings
and consumer-content boundaries.

## Bodywork motion correction — 2026-10-06

The live Bodywork Split-Button example renders both halves with the Button classes
(checked 2026-10-06). The secondary native trigger therefore reuses the existing
Button class and renderer rather than duplicating divergent state styling. The October reference was superseded by BUTTON-019 on 2026-12-03. Both
halves previously followed BUTTON-017: hover lift -1px, brightness 1.06, press resets translation
and scales .97, transform 140ms ease and shadow/filter 180ms ease. Reduced Motion
disables transforms/transitions and keyboard focus retains its ring on hover.
The established joined geometry and native PopupList relationship stay unchanged.
Storybook evidence: `Core/SplitButton:Primary`, `AllVariants`, `Disabled`. Checked
states: rest, hover, press, disabled, keyboard focus and Reduced Motion. No new API,
variant, token or unresolved design review is introduced.


## Current source review, 2026-12-03

Bodywork #buttons gives the trigger vertical btn-py and horizontal k14 padding.
Its font uses the same body role, weight and line-height as the primary half.
The chevron rotates 180 degrees for the expanded menu using the spring token.
Reduced Motion changes its orientation immediately. The native trigger and menu
relationship are unchanged. Compare Core/SplitButton:Primary.
