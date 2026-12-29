---
'@chayns-ui/core': minor
---

`ColorPicker` now has its own color panel instead of the browser color dialog: a saturation and brightness area, hue and opacity sliders, Hex/RGB input, a default palette and optional saved colors via `savedColors` and `onSavedColorsChange`.

Breaking: `labels` also requires `hue`, `saturation`, `brightness`, `format` and `rgb`. The trigger shows only the color. Dragging calls `onValueChange` once on release, and choosing a preset closes the popup. Without `presets` the default palette is shown; pass `[]` to hide it.
