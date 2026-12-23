---
'@chayns-ui/business': minor
---

Add `fontSizeUnit` (`pt` or `px`) to HtmlEmailEditor and `defaultFontFamily`, `defaultFontSize` and `fontSizeUnit` to MarkdownEditor. Page styles for paragraphs, lists, quotes and table cells no longer replace the default font of HtmlEmailEditor or a font set on MarkdownEditor. The font size select no longer cuts off values such as `11.25pt`. MarkdownEditor now shows its placeholder, which was never visible before.
