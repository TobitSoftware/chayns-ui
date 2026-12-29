---
{
  "name": "ColorPicker",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Eine Farbe frei oder aus einer Palette wählen."
  ],
  "doNotUseWhen": [
    "Für komplexe Bildbearbeitung."
  ],
  "alternatives": [
    "TextField"
  ],
  "combinations": [
    "Popup"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-29",
  "stories": [
    "Core/ColorPicker:Default",
    "Core/ColorPicker:Alpha",
    "Core/ColorPicker:SavedColors"
  ]
}
---
# ColorPicker · READY · 2026-12-29

## Reference

Checked 2026-12-29: Darstellung → Hauptfarbe in the user-supplied prototype "TobitOne Einstellungen" (`colorPicker`, `.cp*`, `.set-color-f`). Bodywork returned HTTP 404 on the same day, so the prototype is the binding visual and interactive reference (ADMIN-015, extends ADMIN-003). No unresolved design review.

## Contract

- Leaf component, controlled. `value` and presets are `#RRGGBB`, or `#RRGGBBAA` with `alpha`. Other values throw. Emitted values are lowercase, presets keep their spelling.
- The trigger is a native button showing only the color. Its name is label plus value. Compatible button props, className, style and ref reach it. The native click runs first, preventDefault cancels opening.
- Popup owns dialog semantics, placement, initial focus, Escape, outside press and focus return.
- `presets` defaults to the 18 prototype colors. An empty array hides them.
- `savedColors` with `onSavedColorsChange` adds up to nine own colors and the plus button. The oldest drops out. Persistence belongs to the application.
- All text comes from `labels`. Hex, RGB and % are technical notations.

## Interaction

| Part | Element | Behavior |
| --- | --- | --- |
| Area | group with two `input type="range"` | Pointer sets saturation and brightness together. Each range keeps its native keys. |
| Hue, opacity | `input type="range"` | Native. Opacity uses bytes and formatOpacity for aria-valuetext. |
| Format | ComboBox | Hex or RGB, local display state. Its list stays inside the popup. |
| Value | TextField | Complete valid text applies directly. Enter or blur also accepts #RGB and otherwise restores the last value. Invalid drafts are linked to an error and never emitted. |
| Opacity value | TextField with `type="number"` and unit | 0 to 100 through native validity, invalid drafts are restored on blur. |
| Palette | buttons with aria-pressed | Applies and closes. |
| Plus | button | Saves the current color. aria-disabled once it is part of the palette. |

Dragging previews inside the popup and emits once on release (native `change`). pointercancel discards the preview. Hue survives gray and black. Closing discards drafts. Color axes and the Hex/RGB value stay left-to-right in RTL.

## Visual mapping

Popup width 240u and at least 240px, padding k12, gaps k14, k8 and k6. Area 150u with 8px radius. Bars 10px in a 24px target. Knobs 16px and 18px with 2px white border. ComboBox and TextField keep their own look and are sized through their tokens: k32 high, fs-meta, inline padding k8. With opacity the popup is 272u wide so a complete RGB value fits. Nine round swatches per row, selected with 2px surface and 1.5px accent ring. Trigger k32 with 8px radius. The minimum width keeps swatch centers 24px apart in every density (WCAG 2.5.8 spacing).

Deviations: format, value and opacity use ComboBox and TextField instead of the prototype's raw fields (user decision, 2026-12-29). The prototype's 12% black swatch edge is mixed from `--text`, so it stays visible in dark mode. Color gradients, white knobs and the transparency checkerboard represent color data and are not theme tokens.

Motion uses dur-micro for borders and swatch hover and is removed with reduced motion. Forced colors keep the shown colors.

## Verification

Unit tests: validation, drafts, formats, alpha, commit on release, presets, saved colors, focus return, native props. Storybook evidence: Core/ColorPicker:Default, Alpha and SavedColors with keyboard and Axe checks.
