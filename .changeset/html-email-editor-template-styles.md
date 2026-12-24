---
'@chayns-ui/business': minor
---

Keep inline styles, HTML attributes and containers such as `div` and `section` of email templates in HtmlEmailEditor. Toolbar changes still win, and unsafe styles are removed on load and paste. Default borders and padding now apply only to tables without their own layout, in the editor, `getEmailHTML()` and `getRegionContents()`. Text placed directly in cells, list items and containers no longer gets paragraph margins, and editing a link keeps its style. Images are now inline content, so links around images and the alignment of their paragraph are kept; images outside a paragraph are wrapped in one.
