---
{
  "name": "AnimatedNumber",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Make a changed numeric metric visible with rolling digits."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/komponenten/daten",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/AnimatedNumber:Counter",
    "Core/AnimatedNumber:Formatted"
  ]
}
---
# AnimatedNumber

B2 confirms a formatted value rather than formatting inside Core. A native
span forwards compatible props/ref and contains the exact accessible text.
The visual overlay is hidden from assistive technology. The owner may supply
the ordered list of ten localized digit glyphs. ASCII digits work directly.
Only digits roll. Format punctuation and signs are shown as supplied. New and
removed digit slots start or end at zero and crossfade. A new value uses the
visible point of an interrupted strip. Rolling follows the shortest route
through the digit cycle, forward on ties. The component adds no live region.
Apps may use a separate status message for changes that need announcing.

Bodywork #daten, .motion-number and TDSMotion.number, checked 2026-12-03.
Text inherits the current typography and uses tabular numbers. The overlay
clips its strips to one line. The spring runs for dur-spring with
spring-default. Reduced motion, unsupported animation and the optional
instant flag display the final string immediately. Verify formatted values
including signs and grouping, initial value, interruption and reduced motion.
