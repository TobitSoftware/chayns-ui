---
'@chayns-ui/tokens': patch
---

Remove the track background and arrow buttons from scrollbars on Windows. Devices with both a mouse and a touchscreen now use the thin scrollbar as well. Hiding the arrow buttons in Chrome and Edge requires importing `@chayns-ui/tokens` in JavaScript, which apps using `resolveThemeColors` already do.
