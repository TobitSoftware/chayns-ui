---
{
  "name": "ToastQueue",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Announce supplemental notifications in a visible queue."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/komponenten/feedback",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/ToastQueue:Queue"
  ]
}
---
# ToastQueue

B8 confirms an application-controlled ordered queue and expiration.
The first three records are visible. A native labelled section/root ref
owns a polite additions-only live region. A dismiss control is a named
native button. Optional actions remain visible until explicitly dismissed.
Informational records auto-dismiss after 3500ms, restarting after hover,
focus within, inactive window or hidden tab as in Bodywork. No record
steals focus on arrival. A focused dismiss action moves focus to the next
visible dismiss control or the consumer-supplied fallback when present.
Closing is interruptible only by the owner replacing its record id.
The app removes the record in response to onDismiss after the exit.

Bodywork .toast-stack, .toast-in and .toast-out, checked 2026-12-03.
Fixed end and bottom k24, z-toast, k10 vertical gap, oldest nearest the
edge. Row min width 288px clamped to viewport, gap k12, k13/k15 padding,
surface, 1px border, 4px accent state rule, radius 10 and the reference
shadow. Text fs-body/500 and fs-caption. Heading and body carry meaning
independent of color. Entry uses dur-medium opacity and spring transform.
Exit uses dur-medium-out/ease-exit. Reduced motion retains opacity only.
Keyboard focus, finite queue, expiry and persistent actions have Storybook evidence.
