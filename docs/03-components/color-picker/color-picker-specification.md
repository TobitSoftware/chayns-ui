---
{
  "name": "ColorPicker",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Farben direkt als Hex-Wert bearbeiten."
  ],
  "doNotUseWhen": [
    "F\u00fcr komplexe Bildbearbeitung."
  ],
  "alternatives": [
    "TextField"
  ],
  "combinations": [
    "TextField"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-16",
  "stories": [
    "Core/ColorPicker:Default"
  ]
}
---
# ColorPicker · READY · 2026-12-16

Controlled #RRGGBB or alpha #RRGGBBAA. Resolve label or aria-label and value into trigger name. Trigger forwards compatible button props, className and ref, native click first, preventDefault cancels. Popup owns expanded, controls, dialog focus, Escape and return. Preset buttons show text and pressed state. Native color changes preserve alpha. Invalid local drafts show linked error without emission. Slider 0–255 has localized opacity output. Tab through controls. Use Button outline, icon-sized bordered swatch, sp-2 wrapping and input-border, surface and focus mappings of Popup, Slider and TextField. Verify validation, keyboard, disabled, reset on close and presets.

Reviewed 2026-12-16 against the confirmed administration decision and the existing Bodywork mappings of TextField. Live Bodywork returned HTTP 404. No independent design variant or unresolved design review. Inherit typography, density and contrast from the application. No additional motion, fixed text, local sizes or data requests. Keep localized content usable at zoom. Consumers supply complete accessible names. Test native props where applicable, keyboard use, state updates and unmount. Storybook evidence: Core/ColorPicker:Default.
