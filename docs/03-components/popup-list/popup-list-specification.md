---
{
  "name": "PopupList",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Bundle several secondary icon/text actions behind an existing trigger; this supplies the Bodywork Dropdown use case."
  ],
  "doNotUseWhen": [
    "Do not use for data selection (ComboBox), important information hidden in a tooltip, or a modal decision."
  ],
  "alternatives": [
    "ComboBox",
    "Popup"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/",
    "../popup/popup-specification.md"
  ],
  "checkedOn": "2026-10-06",
  "stories": [
    "Core/Popup:ActionList",
    "Core/Popup:KeyboardNavigation",
    "Core/Popup:BaseComposition",
    "Core/Popup:LongLocalizedItems",
    "Core/Popup:Contextual"
  ],
  "combinations": [
    "SplitButton",
    "List"
  ]
}
---
# PopupList — Component Specification

## Selection guide

Use when: Bundle several secondary icon/text actions behind an existing trigger; this supplies the Bodywork Dropdown use case.

Do not use when: Do not use for data selection (ComboBox), important information hidden in a tooltip, or a modal decision.

Alternatives: ComboBox, Popup.

This component shares its confirmed API, native/ref, token, accessibility and acceptance
contract with [popup specification](../popup/popup-specification.md).
Read that normative specification before implementation.

## Global icon rule follow-up — 2026-10-06

Owned action glyphs follow ICON-001–003: Regular at rest/disabled and Solid on
enabled hover/active; informational markers stay Regular. The existing internal
renderers use wrappers to remain stable under Font Awesome SVG replacement. Public
props, token geometry, native events and focus ownership remain unchanged. The
[icon rule review](../icon-rule-review-2026-10-06.md) records owner-specific findings
and consumer-content boundaries.

## Contextual opening draft — 2026-12-10

For Tabs reordering, the user selected PopupList instead of extending ContextMenu.
The existing focusable tab remains the anchor and retains normal click/selection;
secondary click, Context Menu key and Shift+F10 open the menu instead. Optional
touch long-press opens after 500ms and is cancelled after more than 5px movement.
Escape and actions restore focus to the target; outside pointer and Tab must not
override intentional focus movement. The previous click-trigger contract remains
unchanged for existing consumers. The user approved `contextual` and separate
`longPress` options; consumer native secondary-click and keyboard handlers run
first and can cancel opening with `preventDefault()`.
For Tabs, the native target retains its existing `aria-controls` panel relationship;
the menu is indicated by `aria-haspopup` and `aria-expanded`.

### Clarifications — 2026-12-11

In contextual mode the existing native trigger and ref are retained, including its
consumer events and `aria-controls`. The trigger is a single native button or a
component forwarding compatible button props and ref. A localized `menuLabel` is
required as the menu's accessible name. `longPress` is effective only in contextual
mode. Long press is cancelled by release before 500ms, movement
over 5px, pointer cancellation or a second finger. After a successful long press,
the subsequent selection click and browser context menu from that gesture are
suppressed. The user approved the existing PopupList implementation, styles and
states as the menu's visual reference while Bodywork is unavailable.
The implementer may decide and document purely technical details such as ref
composition and event cleanup within the confirmed contract and project patterns;
this is not permission to invent visual or accessibility behavior.

The initial draft left the detailed API, event and accessibility contract open.
The bounded contract and readiness assessment below supersede that draft.

## Contextual opening contract — 2026-12-11

The user-authorized extension adds `contextual?: boolean`, `longPress?: boolean`
and `menuLabel?: string` to PopupList; `menuLabel` is required when contextual is
true and `longPress` is allowed only in that mode. The trigger must be one button
element or a component forwarding its button props and ref. Its existing ref and
compatible props remain attached to that button. PopupList owns `aria-haspopup`
and `aria-expanded` in this mode but preserves an existing `aria-controls`; if
absent it identifies the menu. The menu owns `menuLabel`, menu roles, item focus
and keyboard navigation. Non-contextual behavior and public Popup remain unchanged.

Contextual mode preserves the target's normal click. Its own context-menu,
keyboard and pointer handlers run first; `preventDefault()` prevents PopupList's
corresponding operation. Secondary click, ContextMenu and Shift+F10 open the menu.
Long press, when enabled, begins only with a primary touch pointer and is cancelled
on release, pointer cancellation, a second touch, movement greater than 5px,
unmount or a prevented relevant pointer event. After 500ms it opens the menu and
suppresses the gesture's subsequent click and native context menu. Opening an
already open menu does not toggle it closed. Empty items or a disabled trigger
cannot open it. Escape and action activation close and restore target focus;
outside pointer and Tab close without restoring focus. Consumer action handlers
and existing PopupList menu keyboard behavior remain unchanged.

The Bodywork URL checked on 2026-12-10 returned 404. The user expressly selected
the current PopupList styles and states as the design reference: existing Popup
surface and PopupList item tokens, geometry, icon mapping and reduced-motion
behavior remain unchanged. No contextual gesture animation is introduced. Existing
`Core/Popup:ActionList` and `KeyboardNavigation` demonstrate the shared visual
and menu contracts; `Core/Popup:Contextual` demonstrates contextual keyboard
opening and dismissal. No unresolved design-review item remains for this bounded
extension. Release evidence must include browser touch and keyboard testing,
screenreader semantics, focus restoration, native handler cancellation, ref
forwarding, zoom/reflow, contrast and unchanged existing PopupList behavior.
