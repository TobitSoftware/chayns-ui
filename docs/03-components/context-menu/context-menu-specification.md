---
{
  "name": "ContextMenu",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Offer up to six secondary commands on an object."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/#/komponenten/feedback",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-18",
  "stories": ["Core/ContextMenu:ScopedContent",
    "Core/ContextMenu:SecondaryActions", "Core/ContextMenu:Alignment"
  ]
}
---
# ContextMenu

B8 confirms a native visible icon trigger plus optional secondary click
on the supplied target. Both open the same anchored menu. Escape and activated
actions close and restore focus to the trigger. Tab and outside pointer close
without overriding native focus. The existing Popup and PopupList keyboard
behavior is reused, including cyclic Up/Down, Home and End. The trigger ref
and compatible native props target the button. The owner supplies its
accessible name and command names, effects and any displayed shortcut.
Right-click may be prevented by child event handlers. Native trigger handlers
run before the internal toggle. An action can decline closure by preventing
default. Destructive commands come last, separated by the Bodywork rule.
At most six items per action group.

Bodywork #feedback Context Menu checked 2026-12-03. 248px nominal width
clamped to viewport, surface, border, radius 12, shadow-pop, k6 inset,
k9/k12 padding, k12 gap, row radius 8, 16px icon column and fs-body text.
Shortcut text uses the Mono role at fs-micro. Danger role for destructive
commands and a 1px separator with 6px/4px margins. The focus background
and border remain readable with forced colors. There is no separate gesture
animation. Core/ContextMenu SecondaryActions covers visible, focus and
ordered destructive states.


### Administration · READY · 2026-12-16

contentProps except children and dangerouslySetInnerHTML targets Popup.Content with merged class and its own ref. Inner menu retains focus, name and keyboard ownership. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: ScopedContent.

## Scroll and focus · POPUP-014 · 2026-12-18

ContextMenu uses the trigger, theme and modal boundaries, 4px gap and
conditional manual popover from POPUP-012. After placement, focus the first
command without scrolling. On Escape or activation restore trigger focus
without scrolling. Preserve native Tab, outside press, cancellation,
contentProps and menu semantics. Never add a dialog role. The same menu
must remain hittable after its scroll container is transformed. Without
native popover support the existing fixed-position clipping limitation
applies. No additional motion or public options.

## Opening direction · POPUP-015 · 2026-12-18

The optional `alignment` accepts `ContextMenuAlignment` literals or
`ContextMenuAlignments` members (see `CONTEXT_MENU_ALIGNMENTS`). As in
chayns-components ContextMenuContent, left and right describe the direction
the menu extends from the trigger. Both gestures anchor at the icon button.

| Prefer above | Prefer below | Horizontal anchor |
| --- | --- | --- |
| top-left | bottom-left | Match the right edges |
| top-center | bottom-center | Match the centers |
| top-right | bottom-right | Match the left edges |

Without a preference keep POPUP-014. Keep the 4px gap, flip vertically if
only the opposite side fits and clamp both axes to the viewport. Recompute
when the preference, scroll position or geometry changes, without refocusing.
This is a menu prop only. Never forward it to the native button. Preserve the
existing menu semantics, top layer, dismissal, reduced motion and focus rules.


## MENU-022 · READY · 2026-12-22

Core/ContextMenu DestructiveOnly. Retain the checked B8 mapping. Render a separator only between populated ordinary and destructive groups. Test both homogeneous cases, single delete and mixed order.

User-confirmed extension to the existing Bodywork mapping. DesignSystem returned HTTP 404. No pending design review, new motion or change to other native prop/ref contracts.
