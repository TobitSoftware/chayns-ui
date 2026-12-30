---
{
  "name": "RangeSlider",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Adjust a minimum and maximum on a shared scale."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/#/komponenten/picker",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/RangeSlider:PriceRange",
    "Core/RangeSlider:CoincidentHandles"
  ]
}
---
# RangeSlider

B2 confirms a controlled lower and upper pair with individual accessible
names, non-crossing thumbs and default step 1. The two native range inputs own
arrow, Home and End handling. Their native bounds depend on one another.
Each thumb keeps its tab order. onValueChange receives one consistent pair.
The rail shows a pointer for click selection. The draggable thumbs and their native input targets show a grab cursor, including when both handles coincide. Disabled controls retain the default cursor (CORE-019).
The overall scale and both values are finite and aligned to step. The owner
formats the displayed pair and the spoken value of each thumb. Use the
root div for grouping and compatible native props/ref. The individually
named lowerInputProps and upperInputProps forward compatible native input
props and refs with fixed type, bounds, step, value, disabled and change
ownership. Pointer clicks on the track choose the closest thumb and provide
an alternative to dragging. At a tie, the click picks the lower thumb if
it is to the left of the current pair, and the upper thumb otherwise.
When the thumbs coincide, focused thumbs remain visible and keyboard
adjustment lets either move away. The visual rail follows inline direction.

Bodywork #picker range example and .ds-range-thumb, checked 2026-12-03.
Text uses fs-body/500 and fs-meta/600 Roboto Mono with monospace fallback.
Use k20 rail height, with a 24px minimum interactive area, a constant
5px track, input-border and accent fill. The thumb uses k18 inclusive size,
2px accent border, surface, circle and shadow-card. Accepted focus treatment
shows a contrasting ring around the active thumb. No animated value changes.
Native disabled blocks both inputs and track. Verify bounds, keyboard
movement, localization, click/tap alternative, density and contrast.
