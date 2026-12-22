---
{
  "name": "ValueScale",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Diskrete Messwerte mit Symbolen anzeigen."
  ],
  "doNotUseWhen": [
    "F\u00fcr Fortschritt oder Eingaben."
  ],
  "alternatives": [
    "Progress"
  ],
  "combinations": [
    "Progress"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-16",
  "stories": [
    "Core/ValueScale:Default"
  ]
}
---
# ValueScale · READY · 2026-12-16

Static inline span role meter. Forward native props, className and ref except owned role, children and numeric aria values. Require aria-label, aria-valuetext and a decorative repeatable symbol without controls or IDs. Integer 0 <= value <= max, max positive. Render reached units only in inherited typography and color with no gap or motion. No keyboard stop. Verify zero, updates, name and invalid ranges.

Reviewed 2026-12-16 against the confirmed administration decision and the existing Bodywork mappings of Progress. Live Bodywork returned HTTP 404. No independent design variant or unresolved design review. Inherit typography, density and contrast from the application. No additional motion, fixed text, local sizes or data requests. Keep localized content usable at zoom. Consumers supply complete accessible names. Test native props where applicable, keyboard use, state updates and unmount. Storybook evidence: Core/ValueScale:Default.


## SCALE-022 · READY · 2026-12-22

Core/ValueScale ModelCosts. Optional fixedWidth boolean repeats max decorative children without wrapping, reached --text, remaining --disabled-fg per Bodywork Sidekick #/settings/models .cost span. Forced colors use CanvasText and GrayText. Keep ADMIN-005 as default and retain single accessible meter. Verify 0/3/5 in DataTable.

User-confirmed extension to the existing Bodywork mapping. DesignSystem returned HTTP 404. No pending design review, new motion or change to other native prop/ref contracts.
