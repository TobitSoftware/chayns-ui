---
{
  "name": "SetupAssistant",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Present a fixed sequence of setup steps with controlled progress."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/komponenten/navigation",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/SetupAssistant:Setup"
  ]
}
---
# SetupAssistant

B6 confirms that completed steps can be reopened and future steps remain
unavailable. The consumer supplies ordered step ids, visible labels,
completion, localized navigation and the currently active content. The
consumer owns validation, progression and completion. A div forwards its
compatible native props and ref. The step sequence is an ordered list;
the current item has aria-current="step". Completed non-current steps use
native buttons. Future steps are plain text. The back action proposes the
previous completed step, while advance proposes the supplied action.
No global keyboard shortcut. After a step activated in the component is
accepted, focus goes to the heading above the new content. External updates
alone do not move focus. The consumer supplies the visible step heading
and may choose its semantic level following MessageBox's heading contract.

Bodywork #navigation Setup-Assistent checked 2026-12-03. Card radius 16 and
k24 inset. Gaps k9 within steps and k10 at the lines. Lines are 2px.
Marker k30, radius 50%, border 2px. Accent/on-accent for completed, accent
outline on surface for current, input-border and text-3 roles for future.
Checked icon appears with dur-micro/ease-enter. Current labels use weight
600 and other labels 500. Progress layout wraps at narrow widths. Native
Ghost Back and Primary Next/Finish, reduced motion disables decoration.
