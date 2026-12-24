---
{"id": "html-email-editor-readiness", "type": "module-design", "title": "HtmlEmailEditor Readiness Assessment", "name": "HtmlEmailEditor", "package": "@chayns-ui/business", "category": "Business", "status": "active", "useWhen": ["Assess implementation readiness of HtmlEmailEditor."], "doNotUseWhen": ["This assessment is not a separate component for consumer selection."], "alternatives": [], "combinations": [], "sourceReferences": ["./html-email-editor-specification.md"], "checkedOn": "2026-12-24", "stories": ["Business/HtmlEmailEditor:Default", "Business/HtmlEmailEditor:PixelFontSize", "Business/HtmlEmailEditor:PageStyles", "Business/HtmlEmailEditor:TemplateLayout"]}
---

# HtmlEmailEditor – Readiness Assessment

## Gate Metadata

- Component Name: HtmlEmailEditor
- Component Category: Business
- Component Specification: [html-email-editor-specification.md](./html-email-editor-specification.md)
- Relevant Decision IDs: HTMLMAIL-001–016, MARKDOWN-001
- Review Context: user-supplied toolbar reference image and user decisions on 2026-12-14. Bodywork has no mail editor reference (Bodywork audit 2026-12-03).
- Gate Date: 2026-12-14
- Gate Result: READY for the documented scope (HTMLMAIL-001–016 confirmed)

## Gate Checks

API, toolbar order, callbacks, fonts, sizes, color picker, dependencies, email output and sanitizing are confirmed by HTMLMAIL-001–007. Editable regions are confirmed in scope by HTMLMAIL-008 and are authored in HTML only.

Font size unit and protection against page styles are confirmed by HTMLMAIL-012 and HTMLMAIL-013 (user request, 2026-12-23). Bodywork has no mail editor reference, so no Bodywork state, token or geometry applies. The font size select is wider so that values such as `11.25pt` fit in every density.

The Core ComboBox in the toolbar, reduced to the toolbar button height, is confirmed by HTMLMAIL-014 (user request, 2026-12-23). States, tokens and popup follow the [ComboBox specification](../combo-box/combo-box-specification.md); only the trigger height, padding and widths are local.

Template styles, the table default rule and the removal of unsafe styles are confirmed by HTMLMAIL-015 (user request, 2026-12-24). Inline images are confirmed by HTMLMAIL-016 (user decision, 2026-12-24). They add no public API, dependency or token.

## Blocking Items

None. HTMLMAIL-009 was confirmed by the user on 2026-12-14.

## Verification Status

- Unit tests: passing on 2026-12-24 (`packages/business/tests/HtmlEmailEditor.test.tsx`, `HtmlEmailEditor.styles.test.tsx`).
- Browser (Storybook dev): typing, formatting, selects, indent, table, link form, color input, region locking and dark theme checked on 2026-12-14.
- Browser (Chromium, 2026-12-23): PixelFontSize and PageStyles stories, select width in density M and L, paragraphs, lists, quotes, table cells, marks and headings against conflicting page styles.
- Browser (Chromium, 2026-12-23): ComboBox triggers measure 32px like the toolbar buttons; option labels stay on one line; mouse and keyboard selection, preserved text selection, focus after selection and Escape, disabled state and wrapping at 375px checked.
- Browser (Chromium, 2026-12-24): TemplateLayout story at 1200px and 375px: table 650px wide and centered (261px when narrow), container 600px and centered, inline-block link button, two flex columns, no horizontal scrolling. Also checked: stable re-parsing, unsafe styles, and clipping of transforms and negative margins.
- Not run locally on 2026-12-14: `package:check`, `storybook:build`, `test:storybook`, tree-shaking and consumer checks (Windows environment: `corepack` spawn fails); docs check only with CRLF/path normalization.
- Storybook: stories listed in the specification.
- Pending: manual screen reader and keyboard review, designer visual review against the reference image.
