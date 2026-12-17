---
{
  "name": "ImageCrop",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Ein einzelnes Bild f\u00fcr ein festes Ziel zuschneiden."
  ],
  "doNotUseWhen": [
    "F\u00fcr mehrstufige Bildbearbeitung."
  ],
  "alternatives": [
    "FileUpload"
  ],
  "combinations": [
    "FileUpload"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-16",
  "stories": [
    "Core/ImageCrop:Default",
    "Core/ImageCrop:WithPreview"
  ]
}
---
# ImageCrop · READY · 2026-12-16

Native div with ref and compatible props. Application owns dialog and focus after confirm/cancel. Use FileUpload, full-width canvas in output aspect ratio and focus-ring, Slider and wrapping outline cancel/primary confirm with sp-2 gaps. A centered cover crop never shows empty space. Drag with pointer capture or center by tapping. Arrow keys move the image, +/- zoom around center, Tab leaves. Provide localized instructions, zoom and position feedback, loading and error. File overrides initial URL until source changes. Abort stale image and PNG callbacks on replacement, unmount or cancel. Test bounds, CORS errors, keyboard, touch and output size. No external editor.

Reviewed 2026-12-16 against the confirmed administration decision and the existing Bodywork mappings of FileUpload. Live Bodywork returned HTTP 404. No independent design variant or unresolved design review. Inherit typography, density and contrast from the application. No additional motion, fixed text, local sizes or data requests. Keep localized content usable at zoom. Consumers supply complete accessible names. Test native props where applicable, keyboard use, state updates and unmount. Storybook evidence: Core/ImageCrop:Default.


## Composition and loading review · 2026-12-17

ImageCrop owns the vertical gap between FileUpload and the preview, using
the already confirmed `--sp-2`. Suppress FileUpload's standalone zone
margin inside this composition. File requirements retain their own spacing.
The preview story exercises keyboard focus and the gap in the browser.

While the image loads, the existing localized `labels.loading` is visible
in a status region. An opt-in to announce the text without displaying it
requires a confirmed display contract. The status announcement and localized
label remain required in either presentation (LOADING-001).
