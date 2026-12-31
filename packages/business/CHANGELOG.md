# @chayns-ui/business

## 0.12.6

### Patch Changes

- 925f8b1: Always show the subject field in MultiChannelComposer, regardless of the selected recipients.

## 0.12.5

### Patch Changes

- 650fc62: Keep the pointer cursor visible on enabled actions, including accordion headers, buttons and tabs, when embedded in pages with their own default cursor rules. Keep button edges clickable during hover and press animations. Preserve distinct feedback for disabled controls, text entry, dragging and busy states.
- 1e41601: Update the internal editor dependencies to Lexical 0.54.0 in Core and Tiptap 3.35.3 in Business. The public editor APIs and supported React versions remain unchanged.
- Updated dependencies [650fc62]
- Updated dependencies [8979b98]
- Updated dependencies [fe34231]
- Updated dependencies [1e41601]
  - @chayns-ui/core@0.43.0

## 0.12.4

### Patch Changes

- Updated dependencies [035c57a]
  - @chayns-ui/core@0.42.0

## 0.12.3

### Patch Changes

- Updated dependencies [54089b6]
  - @chayns-ui/core@0.41.0

## 0.12.2

### Patch Changes

- Updated dependencies [b7891a1]
- Updated dependencies [949a3f4]
- Updated dependencies [dcd5469]
- Updated dependencies [0c79add]
- Updated dependencies [3a67749]
- Updated dependencies [824da1f]
  - @chayns-ui/core@0.40.0
  - @chayns-ui/tokens@0.16.1

## 0.12.1

### Patch Changes

- Updated dependencies [f02589f]
- Updated dependencies [4a61ad1]
- Updated dependencies [1027d6f]
  - @chayns-ui/core@0.39.0
  - @chayns-ui/tokens@0.16.0

## 0.12.0

### Minor Changes

- 7ecf46c: Load every component stylesheet only once. Component CSS files no longer import other stylesheets such as `icon.css` or `button.css`.

  Breaking: load `@chayns-ui/core/styles.css` once, before the Layout or Business styles. If you import single CSS files instead, also import the dependencies listed in the package README.

### Patch Changes

- Updated dependencies [7ecf46c]
  - @chayns-ui/core@0.38.0

## 0.11.1

### Patch Changes

- Updated dependencies [3ba9572]
- Updated dependencies [46f0052]
- Updated dependencies [f919c12]
- Updated dependencies [79cc3b0]
  - @chayns-ui/core@0.37.0
  - @chayns-ui/tokens@0.15.1

## 0.11.0

### Minor Changes

- d911020: Keep inline styles, HTML attributes and containers such as `div` and `section` of email templates in HtmlEmailEditor. Toolbar changes still win, and unsafe styles are removed on load and paste. Default borders and padding now apply only to tables without their own layout, in the editor, `getEmailHTML()` and `getRegionContents()`. Text placed directly in cells, list items and containers no longer gets paragraph margins, and editing a link keeps its style. Images are now inline content, so links around images and the alignment of their paragraph are kept; images outside a paragraph are wrapped in one.

## 0.10.1

### Patch Changes

- Updated dependencies [8ef42c7]
  - @chayns-ui/core@0.36.0

## 0.10.0

### Minor Changes

- 22f108f: Use the Core ComboBox for font family, block format and font size in the HtmlEmailEditor toolbar instead of native selects. The controls match the height of the toolbar buttons. Tests that query these controls by the `combobox` role need to query a `button` instead.

## 0.9.0

### Minor Changes

- 80be53c: Add `fontSizeUnit` (`pt` or `px`) to HtmlEmailEditor and `defaultFontFamily`, `defaultFontSize` and `fontSizeUnit` to MarkdownEditor. Page styles for paragraphs, lists, quotes and table cells no longer replace the default font of HtmlEmailEditor or a font set on MarkdownEditor. The font size select no longer cuts off values such as `11.25pt`. MarkdownEditor now shows its placeholder, which was never visible before.

### Patch Changes

- Updated dependencies [8e099bf]
- Updated dependencies [3889e24]
  - @chayns-ui/core@0.35.1

## 0.8.6

### Patch Changes

- Updated dependencies [39aa991]
  - @chayns-ui/core@0.35.0

## 0.8.5

### Patch Changes

- Updated dependencies [89c4408]
- Updated dependencies [9e2ec40]
- Updated dependencies [183aeec]
  - @chayns-ui/core@0.34.0

## 0.8.4

### Patch Changes

- Updated dependencies [4143fb9]
- Updated dependencies [27e3d8c]
- Updated dependencies [b161100]
  - @chayns-ui/core@0.33.0

## 0.8.3

### Patch Changes

- Updated dependencies [effcc6b]
  - @chayns-ui/core@0.32.0

## 0.8.2

### Patch Changes

- Updated dependencies [29abba6]
  - @chayns-ui/core@0.31.0

## 0.8.1

### Patch Changes

- Updated dependencies [5067f01]
  - @chayns-ui/core@0.30.0
  - @chayns-ui/tokens@0.15.0

## 0.8.0

### Minor Changes

- 07b4500: Assign people, sites or UAC groups directly from EntityPicker with cancellable per-result saves, retry and filtering of assigned entries.

### Patch Changes

- Updated dependencies [c821e9e]
- Updated dependencies [a27f9a1]
- Updated dependencies [8b7e556]
- Updated dependencies [4cb82a1]
- Updated dependencies [8bce804]
- Updated dependencies [693a823]
- Updated dependencies [6394d44]
- Updated dependencies [a27f9a1]
- Updated dependencies [5872e1b]
- Updated dependencies [a4bc369]
- Updated dependencies [a4bc369]
- Updated dependencies [24b26ef]
- Updated dependencies [b327fb9]
  - @chayns-ui/core@0.29.0
  - @chayns-ui/tokens@0.14.0

## 0.7.0

### Minor Changes

- bb5654c: Add EntityPicker for local or asynchronous selection of people, sites and UAC groups. Show delayed SearchBox results only while suggestions are requested.

### Patch Changes

- Updated dependencies [bb5654c]
- Updated dependencies [c1b6f83]
  - @chayns-ui/core@0.28.0

## 0.6.0

### Minor Changes

- e7e2a67: Add separate To, Cc and Bcc fields and customizable editor content to the
  MultiChannelComposer, along with ComposerFrame slots and address fields,
  SearchBox input placeholders, and a color contrast utility. Fix controlled
  MarkdownEditor synchronization and embedded HtmlEmailEditor borders.

  Synchronize the AppLayout navigation SplitButton width animation with the
  sidebar, including interrupted transitions and reduced motion.

### Patch Changes

- Updated dependencies [e7e2a67]
- Updated dependencies [7d8d907]
  - @chayns-ui/core@0.27.0
  - @chayns-ui/tokens@0.13.0

## 0.5.3

### Patch Changes

- Updated dependencies [77fce85]
- Updated dependencies [1682116]
  - @chayns-ui/core@0.26.0

## 0.5.2

### Patch Changes

- Updated dependencies [92f7c33]
- Updated dependencies [ebf6267]
- Updated dependencies [54acf64]
  - @chayns-ui/core@0.25.0

## 0.5.1

### Patch Changes

- Updated dependencies [2812e98]
  - @chayns-ui/core@0.24.0

## 0.5.0

### Minor Changes

- 36230fa: Add HtmlEmailEditor: a controlled HTML email editor with font, block format, size, color, highlight, alignment, list, indent and insert toolbar, sanitized parsing, send-ready inline-styled email HTML and optional locked editable template regions.

## 0.4.2

### Patch Changes

- Updated dependencies [6d63369]
  - @chayns-ui/core@0.23.0

## 0.4.1

### Patch Changes

- Updated dependencies [3ccd6bc]
  - @chayns-ui/core@0.22.0

## 0.4.0

### Minor Changes

- 18dd51d: Replace Attachment's `downloadUrl` with `onDownload: () => void`, including attachment items in MessageComposer and SideKickInput. Applications now own download handling. The optional download action is a native ghost IconButton with `disableHoverLift`; `downloadLabel` remains required when the callback is provided.

  **Migration required:** replace each attachment's `downloadUrl` with an `onDownload` callback that performs the application's download flow.

  Remove hover lift and decorative hover shadows from ghost Button, IconButton and both SplitButton controls while preserving color/icon feedback, press scaling and keyboard focus rings.

  Match every Button, IconButton and SplitButton variant to its corresponding ghost variant's height and width for identical content and density. Compensate outline borders within those dimensions instead of enlarging the controls.

### Patch Changes

- Updated dependencies [18dd51d]
  - @chayns-ui/core@0.21.0

## 0.3.0

### Minor Changes

- a9c06eb: Add a public `Icon` component with inherited color and font size, Regular-to-Solid hover feedback, informative and explicitly controlled weights, and shared rendering across Core, Layout and Business.

  Add a reusable `Attachment` component with optional previews, MIME-based fallback icons, download and remove actions, and responsive widths capped at 24rem. Long file names truncate with ellipsis and expose the full name through `title`.

  **Migration required:** MessageComposer and SideKickInput attachments now use structured file data. Replace `content` with `name`, `mimeType`, byte `size`, explicit `locale`, and optional `preview`, retaining each item's `id`. Replace the composer-level `onAttachmentRemove` callback with an item-level `onRemove` callback and `removeLabel`. Downloads require both `downloadUrl` and `downloadLabel`.

  Add `Avatar.backgroundColor` for transparent images and `List.Item.active` with an `--accent-201` background that takes precedence over hover and extends behind hover actions.

  Add `disableHoverLift` to Button, IconButton and SplitButton. Match IconButton heights to single-line text buttons and reduce SplitButton trigger padding to avoid increasing the control height.

### Patch Changes

- Updated dependencies [a9c06eb]
  - @chayns-ui/core@0.20.0

## 0.2.3

### Patch Changes

- Updated dependencies [a2d1061]
  - @chayns-ui/core@0.19.0

## 0.2.2

### Patch Changes

- Updated dependencies [5391ccd]
  - @chayns-ui/core@0.18.0

## 0.2.1

### Patch Changes

- Updated dependencies [b838065]
  - @chayns-ui/core@0.17.0

## 0.2.0

### Minor Changes

- a93135e: Add approval cards and a typed AI approval adapter for explicit decisions, idempotency keys, results, errors and audit links.
- 9cfb257: Add a contact dossier with channel links, chronological history, an accessible relationship trend, field provenance and consumer-owned edit permissions.
- 7193bbd: Add a note card and Markdown knowledge workspace with context links, revision-aware saves, controlled search, and explicit document acceptance and sharing.
- c221341: Add a multi-channel draft composer with conditional email subjects, app-controlled autosave and delivery states, and retry for failed channels only.
- 7650627: Add priority rows and an adapter-backed inbox with independent group pagination, newest-first ordering and manual priority changes.
- 44c0f80: Add a day agenda and schedule planner with source labels, all-day and overlapping events, focus blocks, and invitation requests tied to availability revisions.
- 55998c3: Add task rows and an adapter-backed board with permission-aware completion, extraction proposals and follow-up deadlines.
- d71555c: Add the embedded TeamTalk conversation and its adapter for controlled reactions, paging, pending new entries and revoked records.

### Patch Changes

- 0933004: Ship the checked component usage guides with the installed packages so projects and coding agents can find the matching stylesheet imports and examples locally.
- 2b2dd09: Improve secondary text contrast in recipient selection and restore the TeamTalk focus ring.
- Updated dependencies [9a5c79b]
- Updated dependencies [f0abfeb]
- Updated dependencies [a93135e]
- Updated dependencies [db1efd0]
- Updated dependencies [539451f]
- Updated dependencies [6a06b82]
- Updated dependencies [ccec0e5]
- Updated dependencies [adfc46b]
- Updated dependencies [ddfbf76]
- Updated dependencies [41c5792]
- Updated dependencies [b9ecfc4]
- Updated dependencies [9cfb257]
- Updated dependencies [c1c8b18]
- Updated dependencies [2e2098d]
- Updated dependencies [52b5bbb]
- Updated dependencies [39dc986]
- Updated dependencies [25b8d1d]
- Updated dependencies [c173aef]
- Updated dependencies [7193bbd]
- Updated dependencies [c221341]
- Updated dependencies [b8a8358]
- Updated dependencies [0933004]
- Updated dependencies [7650627]
- Updated dependencies [db1efd0]
- Updated dependencies [2b2dd09]
- Updated dependencies [44c0f80]
- Updated dependencies [c1c8b18]
- Updated dependencies [ddfbf76]
- Updated dependencies [55998c3]
- Updated dependencies [d71555c]
- Updated dependencies [35e5540]
- Updated dependencies [c1c8b18]
  - @chayns-ui/core@0.16.0

## 0.1.2

### Patch Changes

- d72fb67: Trigger the business package patch release workflow.

## 0.1.1

### Patch Changes

- a2baf09: Publish a patch release to trigger the business package GitHub Action.

## 0.1.0

### Minor Changes

- 118e60a: Prepare a coordinated release of the new Business components (MarkdownEditor, TeamTalkInput and SideKickInput), Core RichTextEditor and MessageComposer, the supporting token additions, and the AppLayout sidebar rendering fix. Business now exposes one aggregate `styles.css` entry point for its component styles.

### Patch Changes

- Updated dependencies [118e60a]
  - @chayns-ui/core@0.15.0
