---
{"id": "html-email-editor-component", "type": "module-design", "title": "HtmlEmailEditor Component Specification", "name": "HtmlEmailEditor", "package": "@chayns-ui/business", "category": "Business", "status": "implemented", "useWhen": ["A controlled HTML email body with full formatting toolbar, insert menu and optional editable template regions is needed."], "doNotUseWhen": ["Use MarkdownEditor for Markdown values, TextArea for plain text or RichTextEditor for structured mention documents."], "alternatives": ["MarkdownEditor", "TextArea", "RichTextEditor"], "combinations": [], "sourceReferences": ["./html-email-editor-usage.md", "./html-email-editor-readiness-assessment.md"], "checkedOn": "2026-12-24", "stories": ["Business/HtmlEmailEditor:Default", "Business/HtmlEmailEditor:Formatted", "Business/HtmlEmailEditor:PixelFontSize", "Business/HtmlEmailEditor:PageStyles", "Business/HtmlEmailEditor:TemplateLayout", "Business/HtmlEmailEditor:EditableRegions", "Business/HtmlEmailEditor:ReadOnly", "Business/HtmlEmailEditor:Disabled"], "references": ["html-email-editor-usage"]}
---

# HtmlEmailEditor – Component Specification

## Metadata

- Component Name: HtmlEmailEditor
- Component Category: Business
- Specification Status: IMPLEMENTED (manual accessibility and visual review pending)
- Owner / Responsible Area: chayns UI Business
- Design Reference: toolbar reference image supplied by the user on 2026-12-14; Bodywork has no mail editor (see Bodywork audit 2026-12-03)
- Relevant Decision IDs: HTMLMAIL-001–016, MARKDOWN-001 (link popup)
- Foundation Dependencies: React, Tiptap 3.33.0 (HTMLMAIL-006), Core Icon/ComboBox/Popup/TextField/Button, context-menu CSS
- Related Components: MarkdownEditor
- Last Reviewed: 2026-12-24
- Consumer Guide: [html-email-editor-usage.md](./html-email-editor-usage.md)

## Purpose

Controlled editing of an HTML email body. The component owns formatting, the insert menu, link editing, sanitizing parse and the send-ready email HTML. It does not own uploads, attachments, AI features, sending or persistence; those are consumer callbacks.

## Use When

The application owns an HTML string that is sent as email and users need word-processor formatting.

## Do Not Use When

Use MarkdownEditor for Markdown, TextArea for plain text and RichTextEditor for mention documents.

## Related Components and Selection Boundaries

MarkdownEditor returns Markdown and has a reduced toolbar. HtmlEmailEditor returns HTML and has the full email toolbar.

## Anatomy

Root frame (1px `--border-soft`), toolbar (`--surface-2`, bottom border `--border-soft`), scrollable content canvas. Toolbar order per HTMLMAIL-002:

1. AI (only with `onAiClick`), font family select, block format select, Bold, Italic, Underline, Strike, font size select, text color, highlight color, superscript, subscript, clear formatting
2. separator, align left/center/right/justify
3. separator, ordered list, bullet list, indent, outdent
4. separator, insert menu (`+` with chevron), spell check toggle, background color (only with `onBackgroundColorChange`)
5. separator, undo, redo

The toolbar wraps onto further lines. The editor has no user resize handle; the consumer sets the block size and the content canvas scrolls.

## Semantic Contract

- Content: ProseMirror contenteditable with `role="textbox"`, `aria-multiline="true"`, accessible name from `aria-label`/`aria-labelledby` (required, throws otherwise) and `aria-placeholder` when a placeholder is set.
- Toolbar: `role="toolbar"` with localized name. All actions are native buttons with localized `aria-label` and `title`; toggles expose `aria-pressed`. Font family, block format and font size use the Core ComboBox (button trigger with portalled listbox) with localized names (HTMLMAIL-014).
- Color controls are buttons opening a native `<input type="color">` that is hidden from the accessibility tree.
- Insert menu: Core Popup trigger with `aria-haspopup="menu"`; content is `role="menu"` with `menuitem` buttons (context-menu styling and keyboard pattern). Link entry switches the same popup to the MARKDOWN-001 link form.

## Variants

No component variants.

## Local Size Variants

None. Density is global.

## States

Default, read-only, disabled, empty (placeholder), active formatting (`aria-pressed`, select values), locked selection (restricted mode, selection outside editable region), undo/redo unavailable.

## State Priority and Combination Matrix

Disabled and read-only disable every action, including AI, spell check and background color. Locked selection disables formatting and insert actions but keeps AI, spell check, background color and undo/redo.

## Public API Contract

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `string` | required | Controlled HTML. Parsed through the editor schema (sanitized). |
| `onValueChange` | `(html: string) => void` | required | Called with `getHTML()` after user changes. |
| `aria-label` / `aria-labelledby` | `string` | one required | Name of the textbox. |
| `placeholder` | `string` | – | Shown while the document is empty. |
| `readOnly`, `disabled` | `boolean` | `false` | See states. |
| `labels` | `Partial<HtmlEmailEditorLabels>` | German defaults (`htmlEmailEditorDefaultLabels`) | All visible and accessible texts. |
| `fontFamilies` | `readonly string[]` | `htmlEmailEditorDefaultFontFamilies` | HTMLMAIL-005. |
| `defaultFontFamily` | `string` | `'Segoe UI'` | Canvas font and email wrapper font. |
| `fontSizeUnit` | `'pt' \| 'px'` (`FontSizeUnits`) | `'pt'` | Unit of `fontSizes`, `defaultFontSize`, newly set sizes and email HTML (HTMLMAIL-012). |
| `fontSizes` | `readonly number[]` | pt: `htmlEmailEditorDefaultFontSizes`; px: `htmlEmailEditorDefaultFontSizesPx` | In `fontSizeUnit`. |
| `defaultFontSize` | `number` | pt: `11`; px: `15` | In `fontSizeUnit`. Canvas size and email wrapper size. |
| `backgroundColor` / `onBackgroundColorChange` | `string` / callback | – | Controlled email background; toolbar control shown with callback. |
| `onAiClick` | `() => void` | – | Shows the AI button. |
| `onInsertImage` | `() => Promise<{src, alt} \| null>` | – | Shows the image entry; unsafe `src` is ignored. |
| `onAttachmentClick` | `() => void` | – | Shows the attachment entry. |
| `defaultSpellCheck` | `boolean` | `true` | Initial spell check state. |
| `restrictToEditableRegions` | `boolean` | `false` | Locks content outside editable regions. |

Compatible native div props go to the root; `children`, `onChange`, `role` and `spellCheck` are excluded. The ref (`HtmlEmailEditorRef`) exposes `getHTML()`, `getEmailHTML()`, `getRegionContents()` and `focus()`. `getRegionContents()` returns `Record<string, string>`: the email-ready content of every editable region keyed by its `data-editable-region` ID, without wrapper and marker (HTMLMAIL-010). IDs must be unique; a later duplicate overwrites an earlier one.

## Composition

No compound parts. Optional features appear through callbacks.

## Context Dependencies

None.

## State Ownership

Consumer owns `value` and `backgroundColor`. Tiptap owns selection and history. Spell check state, menu state, link draft and hover state are local UI state.

## Design Tokens

Frame `--border-soft`; toolbar `--surface-2`; separators `--border`; button hover `--hover`; pressed/expanded `--surface-alt`; select colors, border, radius, focus ring and popup come from the Core ComboBox; icon color `--text-2`; placeholder inherits the canvas text color at 0.6 opacity (MarkdownEditor precedent); focus ring `--focus-ring-rgb`; spacing `--sp-1`–`--sp-4`. Buttons are 32px circles (pill radius 999px); ComboBox triggers are reduced to the same 32px height with `--sp-3` inline padding and `--fs-body` text (HTMLMAIL-014). The content canvas is white with black text because it previews the email, not the app theme. Editable regions use a 1px dashed `--accent` border with 6px (SM) radius.

## Density Contract

No local density prop.

## Color and Theme Contract

Toolbar follows the theme tokens. The email canvas is theme-independent (white/black) unless the consumer sets `backgroundColor`.

## Typography Contract

Toolbar text uses `--fs-body`. Canvas uses `defaultFontFamily` and `defaultFontSize` in `fontSizeUnit`; formatting marks override per selection. Later changes of these props apply without recreating the editor.

Existing `pt` and `px` sizes are shown in `fontSizeUnit` (1px = 0.75pt). Converted sizes are rounded to two decimals for display only; the HTML keeps its original size and unit. Other units show the default size.

Page styles must not replace the email font (HTMLMAIL-013). Paragraphs, lists, quotes, table cells, containers, regions, inline marks and spans without an own font inherit the canvas font through `!important` rules. Inline fonts and sizes keep precedence, whether they come from the toolbar or the template (HTMLMAIL-015). The selects show the font that the text inherits from its template. Headings, superscript and subscript inherit the family but keep their own size.

## Accessibility Contract

Required accessible name, localized labels for every control, native buttons, Core ComboBox semantics for selects, `aria-pressed` for toggles, visible focus ring, normal Tab order (no roving tabindex), menu keyboard pattern (Arrow keys, Home, End, Escape). Locked template content remains readable and navigable with the caret; only edits are rejected.

## Keyboard Contract

Native contenteditable behavior plus Tiptap defaults (Ctrl/Cmd+B/I/U, Ctrl/Cmd+Z/Y, Tab moves between table cells and adds a row at the end). With `restrictToEditableRegions`, Ctrl/Cmd+A inside a region selects only that region's content (HTMLMAIL-011). Selects follow the Core ComboBox keyboard contract. Insert menu: focus moves to the first item; ArrowUp/ArrowDown/Home/End move; Escape closes. Link form per MARKDOWN-001.

## Focus Contract

Toolbar buttons keep editor focus (mousedown prevented). Selects and color pickers restore editor focus when applying. Closing a select without a change, including picking the shown value again, returns focus to its trigger and leaves the document unchanged. `ref.focus()` focuses the editor.

## Motion Contract

No own motion. Selects use the Core ComboBox motion including its reduced-motion handling.

## Internationalization and Content Contract

All texts come through `labels`; German defaults exist for parity with MarkdownEditor. Font sizes are rendered as `<n>pt` or `<n>px`, depending on `fontSizeUnit`.

## Responsive and Layout Behavior

Toolbar wraps; content scrolls inside the consumer-set height. Select triggers have fixed widths and truncate long values; their popup grows to its longest option so that labels stay on one line. No user resizing.

## Container Interaction

Consumer sets size and outer spacing.

## Loading and Async Contract

`onInsertImage` is awaited; the image is inserted at the current selection when it resolves with a safe `src`. No loading indicator is shown.

## Error Contract

Missing accessible name throws. Unsafe URLs are rejected silently (link form shows `invalidUrl`).

## Sanitizing and Email Output

- Parse keeps only schema-known nodes and marks; scripts, event handlers and unknown attributes are dropped. Inline styles and the listed HTML attributes are kept, see [Template Styles](#template-styles).
- Links reject `javascript:`, `data:` and `vbscript:` (also with embedded control characters).
- Images accept `http(s):`, `cid:`, relative URLs and `data:image/(png|jpeg|gif|webp)`.
- `getEmailHTML()` returns `<div style="font-family; font-size; background-color">…</div>` with inline styles only, removes `data-editable-region`, adds `border-collapse` and cell `border: 1px solid; padding: 4px` to default tables only, and gives empty paragraphs a `<br>`. Spacers (an empty cell of a table with own layout, or an empty container with attributes) stay empty. The empty last paragraph that the editor adds after a table or container is removed.

## Template Styles

The editor expects inline styles (HTMLMAIL-015). `<style>` blocks, classes and media queries are not supported and are dropped.

**Kept.** Every declaration that the browser's CSSOM accepts stays on paragraphs, headings, quotes, code blocks, lists, list items, rules, images, links, inline elements, tables, rows, cells, columns, containers and editable regions. Values are written in the browser's normalized form. Declarations unknown to the browser, such as `mso-*`, are dropped. The HTML attributes `width`, `height`, `bgcolor`, `background`, `align`, `valign`, `cellpadding`, `cellspacing`, `border`, `dir` and `role` stay on the elements they are meant for.

**Containers.** `div`, `section`, `header`, `footer`, `main`, `article` and `center` stay as nested containers. Text placed directly in a container, cell, list item, quote or region gets a paragraph with `margin: 0px`, so its spacing does not change. Styled `span` items of flex and grid containers become `div`. Enter in an empty paragraph of a container adds a line and does not split the container.

**Images.** Images are inline content, so links around them and the alignment of their paragraph stay (HTMLMAIL-016). An image outside a paragraph gets one: with `margin: 0px` in cells, containers, list items, quotes and regions, with default margins at the top level. Every element of a flex or grid container stays its own item. For a selection with an image, the link form shows only the URL and keeps the image.

**Table sections.** Rows are always written into one `tbody`. Text styles, `background-color` and `vertical-align` of `thead`, `tbody` and `tfoot` move to their rows; other section styles are dropped.

**Toolbar values.** Paragraph alignment, indent, span font, size and color, and highlight are stored once, as the toolbar value, not in the kept style. An `align` attribute on a paragraph becomes its toolbar alignment. A left margin counts as indent only when it is a multiple of 40px up to 400px. Bold, italic, underline, strike, super- and subscript of inline elements become marks; other weights such as `600` stay a style. Links, blocks and inline elements with box properties (padding, background, display and so on) keep their own font and color. A toolbar value is then written inside them and wins. A new block format removes font size, weight and line height of the block.

**Table defaults.** A table gets the default border and padding only when neither the table nor its own columns, rows and cells define a layout. A layout is any kept HTML attribute except `dir`, or any inline style that is not text formatting (color, font, line height, letter and word spacing, `text-*`, white space, wrapping, direction). Nested tables are judged on their own. The rule is the same in the editor, `getEmailHTML()` and `getRegionContents()`. `colspan`, `rowspan` and the minimum widths that the editor writes itself do not count.

**Nested alignment.** A table directly inside a cell with `align="center"` or `align="right"` follows that alignment unless it has its own `align` attribute or horizontal margins. The email output also writes the matching `margin-left` and `margin-right` to the table.

**Removed.** `position` other than `static` or `relative` (including `var()`), `z-index`, `behavior`, `expression()`, and values that load a source rejected by the image rule above, also inside `image-set()` and custom properties. The `background` attribute follows the same image rule. Transforms and negative margins are kept, but the canvas clips everything that would paint outside it.

## Editable Regions

`<div data-editable-region="id">` parses into an isolating block node. Regions are authored in the HTML only; there is no toolbar entry. They are shown with a dashed frame. With `restrictToEditableRegions`, any transaction whose steps touch content outside a region is rejected; controlled value replacement is always allowed. If the document has no region, nothing is locked. The lock and the client-side sanitizing are not a security boundary: console access or direct requests bypass them. Consumers must sanitize on the server and should assemble the email from a trusted template plus `getRegionContents()` (HTMLMAIL-010).

## Performance Characteristics

The editor rerenders the toolbar on transactions. Changing `restrictToEditableRegions` recreates the editor.

## Dependencies

HTMLMAIL-006 packages plus existing Tiptap packages; Core Icon, ComboBox, Popup, TextField, Button and context-menu CSS.

## Non-Goals

Emoji insertion, uploads, attachment handling, AI features, sending, HTML source view, table row/column menus, user resizing.

## Escape Hatches and Overrides

`labels`, font lists, defaults and callbacks. No custom toolbar items.

## Examples

See [the Usage Guide](./html-email-editor-usage.md).

## Do / Don't

- Do keep `value` controlled and send `getEmailHTML()`.
- Do localize `labels`.
- Don't rely on the editor to upload images or attachments.

## Test Contract

Unit tests cover accessible name requirement, roles/names, optional actions, controlled parsing, sanitizing, spell check toggle, disabled state, insert menu entries, link form, image callback, table insertion, block format, text color, list indentation, editable region markers, rejected edits outside regions, region contents, region-scoped select all, controlled replacement in restricted mode, email HTML output and URL validation. Browser checks (Storybook) covered typing, toolbar formatting, selects, indent, table, link form, color input event, region locking and the dark theme. Unit tests also cover both font size units, conversion of existing sizes and later prop changes. The PageStyles story checks placeholder, typed text and picked fonts against conflicting page styles in a real browser. `HtmlEmailEditor.styles.test.tsx` covers kept styles per element and group, stable re-parsing, containers, toolbar precedence, unsafe styles on load and paste, and table defaults. The TemplateLayout story checks widths, centering, link button, flex columns and default borders in a real browser.

## Visual Verification Contract

Compare the Default story with the reference image: toolbar order, ComboBox selects with chevrons at button height, circular icon buttons, pressed fill on active alignment, separators, wrapping into a second row at narrow widths.

## AI Usage Contract

### Use when

An HTML email body with formatting toolbar is needed.

### Do not use when

Markdown, plain text or mention documents are required.

### Required context

Controlled HTML value, accessible name, consumer callbacks for image/attachment/AI.

### Forbidden assumptions

Do not assume built-in uploads, emoji picker, sending or a themed email canvas.

### Related decisions

HTMLMAIL-001–016, MARKDOWN-001.

## Open Decisions

None. HTMLMAIL-009 (region frame, no-region behavior, keyboard, image source allowlist, white canvas, placeholder position) was confirmed by the user on 2026-12-14.

## Readiness Assessment

See [readiness assessment](./html-email-editor-readiness-assessment.md).

## Specification Change Rules

Changes to value format, toolbar order, callbacks, sanitizing, email output or editable region behavior require a specification and decision register update.
