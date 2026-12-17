---
'@chayns-ui/core': patch
---

- Keep interactive popups anchored to their triggers in themed dialogs and across React roots. Preserve theme inheritance, focus, and dismissal when a transformed ancestor requires the native top layer.
- Animate accordion panels from their current height so dynamic content and rapid reversals do not make following rows jump. Nested groups can use the existing content inset for optional indentation.
- Keep floating combo box labels visible inside accordion panels and remove the duplicate gap between the image upload area and crop preview.
