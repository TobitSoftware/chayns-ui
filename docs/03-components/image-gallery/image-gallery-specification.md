---
{
  "name": "ImageGallery",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show attachments in a small grid or a variable-aspect gallery."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/komponenten/medien",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/ImageGallery:Attachments",
    "Core/ImageGallery:Masonry",
    "Core/ImageGallery:WithDetails"
  ]
}
---
# ImageGallery

B5 confirms a controlled image collection. ImageGallery forwards native div
props/ref and uses a native button per image. The consumer supplies sources,
alt text and action names plus optional known total count. A click reports the
stable id of the chosen image. The optional controlled detail slot resolves the selected image, index and
non-wrapping adjacent images in source order. The app supplies the detail
markup, close action and placement inside the slot. The gallery callback
accepts those adjacent ids the same way it accepts a tile click. This carries
the B5 selection and navigation contract without a new full-size design.
The separate generic full-size surface remains outside this scope. Buttons, including the last count tile, retain an accessible name.
The screen-reader label for the last tile adds the supplied localized count.
The attachment grid renders up to four tiles and the final one counts all
remaining entries when the total is known. A single attachment stands alone.
Masonry renders all supplied images in the given DOM, reading and column
order. It is intended for media without a fixed sequence of meaning.

Bodywork #medien, checked 2026-12-03. Attachment grid 2 columns, k4 gap,
12px radius, max 320px, 4:3 tiles and a 45% black overlay with white
fs-bodyl/600 count. Masonry uses two columns, k4 breaks, 6px tile radius and
the aspect ratio supplied for each item. Images cover the specified tile.
Focus outline is visible across picture backgrounds. No motion. Verify
one to four images, positive overflow, responsive size, keyboard and alternative text.
