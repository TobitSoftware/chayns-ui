---
'@chayns-ui/business': minor
---

Use the Core ComboBox for font family, block format and font size in the HtmlEmailEditor toolbar instead of native selects. The controls match the height of the toolbar buttons. Tests that query these controls by the `combobox` role need to query a `button` instead.
