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
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/composer",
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
