# @chayns-ui/core

## 0.43.1

### Patch Changes

- 95c5dfb: Vertically center accordion titles without a subtitle in the list appearance. Headers with and without a subtitle keep the same height.

## 0.43.0

### Minor Changes

- 8979b98: Add a compact TextField size and support long single-line units. Units yield space to the entered value, truncate with an ellipsis and focus the field when clicked.

### Patch Changes

- 650fc62: Keep the pointer cursor visible on enabled actions, including accordion headers, buttons and tabs, when embedded in pages with their own default cursor rules. Keep button edges clickable during hover and press animations. Preserve distinct feedback for disabled controls, text entry, dragging and busy states.
- fe34231: Reveal MessageBubble hover actions only while the pointer is over the visible bubble, not the empty space beside it.
- 1e41601: Update the internal editor dependencies to Lexical 0.54.0 in Core and Tiptap 3.35.3 in Business. The public editor APIs and supported React versions remain unchanged.

## 0.42.1

### Patch Changes

- 206e74f: Preserve rapid typing in RichTextEditor and MessageComposer and keep dictation active across consecutive speech recognition results. An earlier controlled value could overwrite a new character, reset the caret and undo history, or interrupt dictation.

## 0.42.0

### Minor Changes

- 035c57a: Use `<Popup alignment="bottom-left">` to align the right edges of the popup and its trigger. All six ContextMenu alignments are supported. Floating submenus now close without moving adjacent rows. Anchored overlays respect safe-area insets, which hosts can override with `--chayns-safe-area-top`, `--chayns-safe-area-right`, `--chayns-safe-area-bottom` and `--chayns-safe-area-left`.

## 0.41.0

### Minor Changes

- 54089b6: Pass `imageBackground` to `ProfileImagePicker` to set a CSS background behind transparent images, for example `imageBackground="linear-gradient(135deg, var(--surface), var(--accent-200))"`. Initials keep their usual color even when an image fails to load. Omitting the prop preserves the existing appearance.

## 0.40.0

### Minor Changes

- b7891a1: Use `<Progress variant="compact">` for a single usage limit. Pass the unrounded percentage as `value`, the localized amount and limit as `valueText`, and the complete localized percentage including its sign as `percentageText`. Replace custom summary rows and hidden labels with a single control. Usage above 100% remains visible and accessible when the bar is full.

  ```tsx
  <Progress
    variant="compact"
    label="Workspace"
    value={27.6408}
    valueText="69.102 / 250.000"
    percentageText="28 %"
  />
  ```

### Patch Changes

- 0c79add: Keep the FileUpload button label and folder icon readable on hover and press by letting the outline button control its background.
- 3a67749: Align inline Popup.Submenu item icons with the trigger title when the trigger has a leading icon. Floating panels and triggers without an icon keep their existing spacing.

## 0.39.0

### Minor Changes

- f02589f: `CalendarDatePicker` can show a leading week number column. Pass `formatWeekNumber` to supply the text for each displayed week, together with the new optional `labels.weekNumber` and `labels.shortWeekNumber`.
- 4a61ad1: `ColorPicker` now has its own color panel instead of the browser color dialog: a saturation and brightness area, hue and opacity sliders, Hex/RGB input, a default palette and optional saved colors via `savedColors` and `onSavedColorsChange`.

  Breaking: `labels` also requires `hue`, `saturation`, `brightness`, `format` and `rgb`. The trigger shows only the color. Dragging calls `onValueChange` once on release, and choosing a preset closes the popup. Without `presets` the default palette is shown; pass `[]` to hide it.

### Patch Changes

- 1027d6f: Embedded apps using `scoped.css` now color headings (`h1` to `h6`) with `--accent` and normal text with `--text`, overriding the host's chayns CSS. Headings in `MessageBox`, `NoteCard` and `SetupAssistant` keep `--text`. Font family and size are still inherited.

## 0.38.2

### Patch Changes

- 23d74f3: Match the size, corner radius and icon size of direct IconButton actions in Accordion headers to the context menu trigger. Preserve variant colors and the existing drag handle size.

## 0.38.1

### Patch Changes

- 783393c: Reduce repeated layout reads in accordions, share message timestamp contrast measurements, speed up multiple selection in combo boxes and stop redrawing paused dictation waveforms.
- 62114ef: Keep radio groups flush with their container and preserve legend colors under global host styles.

  Align accordion badges with adjacent entries while actions are hidden.

  Keep narrow accordion actions inline when the disclosure has at least 180 px available. Browsers without CSS `sign()` keep a separate action row up to 320 px.

## 0.38.0

### Minor Changes

- 7ecf46c: Load every component stylesheet only once. Component CSS files no longer import other stylesheets such as `icon.css` or `button.css`.

  Breaking: load `@chayns-ui/core/styles.css` once, before the Layout or Business styles. If you import single CSS files instead, also import the dependencies listed in the package README.

## 0.37.0

### Minor Changes

- 46f0052: Add an optional `icon` to the `DayAgenda` header. Omit `sources` to hide the source legend.

### Patch Changes

- 3ba9572: Keep the text of `CalendarTimeGrid` events inside the event when the chayns base CSS is loaded.
- f919c12: Keep the background of `MessageBubble` hover actions transparent on hover and press; only the icon color changes.

## 0.36.3

### Patch Changes

- 0fd139f: MessageComposer with the `oneLine` layout now switches to its multiline arrangement as soon as attachments are present, so the surface uses the 24px radius instead of the pill shape. It returns to the compact arrangement when the last attachment is removed and the text fits on one line.

## 0.36.2

### Patch Changes

- f4a46ea: Show a pointer cursor and a hover ring on Avatars with `onClick`.

## 0.36.1

### Patch Changes

- 10aa554: Align the ListSearch field with the standard TextField height, give list-style accordion headers a consistent height with and without a subtitle, and add subtle dividers between List items.

## 0.36.0

### Minor Changes

- 8ef42c7: Add ProfileImagePicker with direct image selection, async upload and delete callbacks, and a ContextMenu for existing images.

## 0.35.1

### Patch Changes

- 8e099bf: Make the ActivityStatus shimmer lighter on dark text and darker on light text, independent of the accent color.
- 3889e24: Match the spacing of Popup, PopupList, Popup.Submenu and ContextMenu with Bodywork. Menu rows are now 34px instead of 42px high at density M.

## 0.35.0

### Minor Changes

- 39aa991: Add controlled AccordionGroup reordering with pointer and keyboard support, a DateRangePicker for confirmed inclusive ranges and fixed-width ValueScale symbols. Give narrow accordion headers and responsive list titles more room and show a ContextMenu separator only between populated groups.

## 0.34.0

### Minor Changes

- 9e2ec40: Add responsive radio cards, segmented consumption with a text legend and wrapping static list rows with independent controls. Preserve composed option labels in single and multiple selections and keep percentage values together in narrow containers.
- 183aeec: Add a static plus indicator with Accordion.add and Accordion.Head.add and opt into visible DataTable action headers with showActionLabel. Resume native Tab navigation from the ComboBox trigger. Keep multiple ComboBox selections open and focused. Restore regular closed Accordion and Switch labels, preserve Accordion action visibility in prefixed CSS and apply the existing RadioGroup gap below a legend.

### Patch Changes

- 89c4408: Keep the ActivityStatus label size stable when its letter reveal ends, fade back smoothly when an action returns quickly, and update a later text for the same action in place. ActivityStatus and ActivityDisclosure no longer throw for empty labels or empty and repeated IDs. They warn during development instead.

## 0.33.0

### Minor Changes

- 4143fb9: Add optional actions and a labelled drag handle to Accordion.Head. Applications can provide menus and reorder entire accordions without toggling the disclosure.

### Patch Changes

- 27e3d8c: Show the ComboBox placeholder only once when empty and float it above the selected value without moving the field.
- b161100: Reveal compact SegmentedControl labels without moving ellipses during the transition. Keep truncation for labels that exceed the final available width.

## 0.32.1

### Patch Changes

- cd42779: Fit SegmentedControl to the visible content without scrollbars. Smoothly expand and collapse the selected label and follow reduced motion preferences.

## 0.32.0

### Minor Changes

- effcc6b: Add controlled emoji reactions to MessageBubble.

## 0.31.2

### Patch Changes

- 9427f2f: Show the Accordion header hover background only while the item is collapsed. Clear it immediately when the panel opens, including headers with search.
- c65c3f1: Keep hidden labels and the selection indicator in `SegmentedControl` with `activeLabelOnly` from causing a horizontal scrollbar and uneven vertical spacing. Reveal the focused segment when navigating a narrow strip with the keyboard.

## 0.31.1

### Patch Changes

- 88e4490: Ensure Avatar initials contain only letters and ignore email tokens in names.

## 0.31.0

### Minor Changes

- 29abba6: - Prefer one of six opening directions with ContextMenu's optional `alignment` prop. Automatic viewport adjustments still apply.
  - Select an inclusive date range with `mode="range"` on CalendarDatePicker. Single-date selection remains the default.

## 0.30.4

### Patch Changes

- 1f5ad31: - Align nested accordions and groups with the parent panel's content, including when a leading icon or avatar is present. Keep narrow panels from scrolling sideways when a nested header receives focus.
  - Keep context menus anchored to their triggers in transformed scroll containers and preserve the scroll position when opening a menu or returning focus to its trigger.
  - Match activity step chevrons to the disclosure header. They point right when collapsed and down when expanded.

## 0.30.3

### Patch Changes

- fae38e8: - Animate late-arriving accordion content from the panel's current height and keep scrolling in step with the layout when switching panels near the bottom of a scroll container.
  - Keep nested accordion transitions coordinated and synchronize the chevron with the panel during rapid reversals. Reduced Motion applies the final state immediately.

## 0.30.2

### Patch Changes

- f570334: - Keep interactive popups anchored to their triggers in themed dialogs and across React roots. Preserve theme inheritance, focus, and dismissal when a transformed ancestor requires the native top layer.
  - Animate accordion panels from their current height so dynamic content and rapid reversals do not make following rows jump. Nested groups can use the existing content inset for optional indentation.
  - Keep floating combo box labels visible inside accordion panels and remove the duplicate gap between the image upload area and crop preview.

## 0.30.1

### Patch Changes

- cff6229: Reserve space for floating labels in text fields and text areas so they stay visible inside clipped accordion panels and beside adjacent fields.

## 0.30.0

### Minor Changes

- 5067f01: Inherit the host typography in embedded apps and keep geometry at medium density. Update Core and Tokens together and remove the `density` prop from ThemeScope. Standalone token styles still support density classes.

## 0.29.1

### Patch Changes

- dfb107d: Make the running activity easier to see with larger stars and a stronger text shimmer.

## 0.29.0

### Minor Changes

- a27f9a1: Apply one ThemeScope per application to all descendants and Core overlays. Forward ContextMenu contentProps to the outer popup.
- 4cb82a1: Choose controlled hex colors from presets, the native color picker or validated text, with optional alpha.
- 8bce804: Preview fixed Font Awesome Regular, Solid, Light, Duotone and Sharp styles and show decorative ComboBox option icons in the single-select trigger.
- 693a823: Crop files or existing images with keyboard, touch or mouse and export a PNG Blob at the requested dimensions.
- 6394d44: Opt into a controlled TextField search pill with a localized clear button, Escape support and retained input focus.
- 5872e1b: Add localized counts to SegmentedControl segments, including accessible inactive labels.
- a4bc369: Name trailing DataTable actions with actionLabel and keep required Switch labels accessible when hideLabel is enabled.
- 24b26ef: Display discrete read-only values with ValueScale, repeated symbols and localized meter semantics.

### Patch Changes

- c821e9e: Document how to place actions in Accordion.Content while keeping header slots free of nested controls.
- 8b7e556: Document text-free loading with decorative Skeleton placeholders in a persistent named region that updates aria-busy when content arrives.
- a4bc369: Explain how to keep DataTable values available in narrow containers and preserve row order and keyboard focus when updating a record.
- b327fb9: Document List adapters for react-virtuoso, including native list semantics, absolute positions and keyboard focus at window boundaries.

## 0.28.0

### Minor Changes

- c1b6f83: Add responsive Popup.Submenu sections for interactive dialogs with hover flyouts and inline touch disclosure.

### Patch Changes

- bb5654c: Add EntityPicker for local or asynchronous selection of people, sites and UAC groups. Show delayed SearchBox results only while suggestions are requested.

## 0.27.0

### Minor Changes

- e7e2a67: Add separate To, Cc and Bcc fields and customizable editor content to the
  MultiChannelComposer, along with ComposerFrame slots and address fields,
  SearchBox input placeholders, and a color contrast utility. Fix controlled
  MarkdownEditor synchronization and embedded HtmlEmailEditor borders.

  Synchronize the AppLayout navigation SplitButton width animation with the
  sidebar, including interrupted transitions and reduced motion.

- 7d8d907: Breaking change to the pre-1.0 activity API. Replace running `ActivityDisclosure` calls with `ActivityStatus` and pass the current step as `action`. Import `@chayns-ui/core/activity-status.css` when using individual styles. `ActivityDisclosure` now requires `completedLabel` and shows only completed steps, each with optional expandable React details.

## 0.26.0

### Minor Changes

- 77fce85: Add a collapsible SplitButton mode and an AppLayout navigation slot for a SplitButton, with sidebar-specific appearance, sizing and focus handling.
- 1682116: Add `CalendarTimeGrid` for day, work-week and week views. `DayAgenda` events accept optional `onSelect`,
  `color`, `status`, `response`, `statusLabel`, `isRecurring` and `location`, and
  `CalendarDatePicker` accepts a visual `highlightedRange`.

## 0.25.0

### Minor Changes

- 92f7c33: Add ActivityDisclosure with animated SideKick status, expandable history and localized completion text.
- ebf6267: Enable non-modal keyboard navigation in Popup with interactiveContent.
- 54acf64: Add Typewriter for word-by-word reveals of streamed React content, with explicit locale, instant display and reduced motion support.

## 0.24.0

### Minor Changes

- 2812e98: Add the optional `showAvatar` prop to MessageBubble to hide the avatar and its spacing while retaining identity props. Improve the Tabs remove affordance with a larger square hover area and colors adapted to active and inactive tabs.

## 0.23.1

### Patch Changes

- 6c1b947: Keep Outline Button, IconButton, and SplitButton dimensions aligned with their Ghost variants when borders are rounded to device pixels. Improve text contrast on active list rows in light and dark themes and keep list action buttons transparent on hover and press.

## 0.23.0

### Minor Changes

- 6d63369: Keep the SegmentedControl selection highlight aligned at fractional zoom. Keep DateTimePicker wheels centered with fractional row heights and larger text.

## 0.22.0

### Minor Changes

- 3ccd6bc: Add optional contextual popups and tab reordering to Tabs, plus navigation badges and refined badge layouts in AppLayout.

## 0.21.0

### Minor Changes

- 18dd51d: Replace Attachment's `downloadUrl` with `onDownload: () => void`, including attachment items in MessageComposer and SideKickInput. Applications now own download handling. The optional download action is a native ghost IconButton with `disableHoverLift`; `downloadLabel` remains required when the callback is provided.

  **Migration required:** replace each attachment's `downloadUrl` with an `onDownload` callback that performs the application's download flow.

  Remove hover lift and decorative hover shadows from ghost Button, IconButton and both SplitButton controls while preserving color/icon feedback, press scaling and keyboard focus rings.

  Match every Button, IconButton and SplitButton variant to its corresponding ghost variant's height and width for identical content and density. Compensate outline borders within those dimensions instead of enlarging the controls.

## 0.20.1

### Patch Changes

- 21f9576: Explicitly type the Attachment component export to fix TS4023 during TypeScript declaration generation, without changing its public API or runtime behavior.

## 0.20.0

### Minor Changes

- a9c06eb: Add a public `Icon` component with inherited color and font size, Regular-to-Solid hover feedback, informative and explicitly controlled weights, and shared rendering across Core, Layout and Business.

  Add a reusable `Attachment` component with optional previews, MIME-based fallback icons, download and remove actions, and responsive widths capped at 24rem. Long file names truncate with ellipsis and expose the full name through `title`.

  **Migration required:** MessageComposer and SideKickInput attachments now use structured file data. Replace `content` with `name`, `mimeType`, byte `size`, explicit `locale`, and optional `preview`, retaining each item's `id`. Replace the composer-level `onAttachmentRemove` callback with an item-level `onRemove` callback and `removeLabel`. Downloads require both `downloadUrl` and `downloadLabel`.

  Add `Avatar.backgroundColor` for transparent images and `List.Item.active` with an `--accent-201` background that takes precedence over hover and extends behind hover actions.

  Add `disableHoverLift` to Button, IconButton and SplitButton. Match IconButton heights to single-line text buttons and reduce SplitButton trigger padding to avoid increasing the control height.

## 0.19.0

### Minor Changes

- a2d1061: Support popup content in MessageBubble and List item hover actions through `popup: ({ close }) => ReactNode`. Popups support selection lists, inline date pickers and custom content, with keyboard focus management, Escape and outside dismissal, and persistent action visibility while open. Inline date pickers now allow Escape to reach the containing popup.

  Make AI MessageBubbles always occupy 80% of the available width. Give own, other and system bubbles a timestamp-based minimum width while retaining their percentage limits on narrow containers.

  Use `--accent-102` for other and AI MessageBubble backgrounds.

## 0.18.0

### Minor Changes

- 5391ccd: Add MessageBubble with own, other, system and AI appearances, localized timestamps and accessible animated hover actions.

  Extend List with a three-line appearance, sender/info/status slots and animated first-line hover actions.

  Support controlled ghost toggles on Button and IconButton through `isActive`, including automatic `aria-pressed` semantics and persistent active icon styling.

  Prevent transient scrollbars during active-label-only SegmentedControl animations while preserving horizontal scrolling afterward.

## 0.17.0

### Minor Changes

- b838065: Add Card content and footer sections with full-width dividers, and an active-label-only SegmentedControl with stable width and accessible tooltips. Extend the AppLayout footer divider across the full sidebar width.

## 0.16.0

### Minor Changes

- 9a5c79b: Support a controlled search input beside the Accordion disclosure button. The owner supplies the query, localization and filtering and can retain the value across closes.

  The Accordion disclosure also follows the current Bodywork spring motion with reduced-motion support.

- f0abfeb: Add expandable previews and an accessible timeline for chronological activity, with optional links to original records.
- a93135e: Add approval cards and a typed AI approval adapter for explicit decisions, idempotency keys, results, errors and audit links.
- db1efd0: Add a formatted numeric display with interruptible digit rolling, native text semantics and a static reduced-motion presentation.
- ccec0e5: Support the Bodywork pill, medium and small button radii through the optional radius prop.
- adfc46b: Add an inline Gregorian month picker with a consumer-defined week start, localized labels, bounded keyboard navigation and a controlled date selection.
- ddfbf76: Add a controlled command palette with native modal focus, localized results and application-owned shortcuts and actions.
- 9cfb257: Add a contact dossier with channel links, chronological history, an accessible relationship trend, field provenance and consumer-owned edit permissions.
- c1c8b18: Add a visible, keyboard-accessible context menu with an optional secondary-click target and separated destructive actions.
- 2e2098d: Add neutral, administrative and warning message boxes with semantic headings and optional follow-up actions.
- 52b5bbb: Add a keyboard-accessible file chooser and drop zone with app-controlled upload states, copy and actions.
- 25b8d1d: Add selectable attachment and Masonry grids with accessible tile names and a controlled overflow count.
- c173aef: Add removable tags, controlled reaction chips and a named verification mark for confirmed identities.
- 7193bbd: Add a note card and Markdown knowledge workspace with context links, revision-aware saves, controlled search, and explicit document acceptance and sharing.
- c221341: Add a multi-channel draft composer with conditional email subjects, app-controlled autosave and delivery states, and retry for failed channels only.
- b8a8358: Add a responsive native data table with controlled sorting, loaded-page selection and pagination.
- 7650627: Add priority rows and an adapter-backed inbox with independent group pagination, newest-first ordering and manual priority changes.
- db1efd0: Add a controlled range slider with non-crossing native thumbs and a shared Bodywork track.
- 44c0f80: Add a day agenda and schedule planner with source labels, all-day and overlapping events, focus blocks, and invitation requests tied to availability revisions.
- c1c8b18: Add empty, loading, error, partial and offline section states with localized copy and an optional application action.
- ddfbf76: Add a controlled setup sequence with revisitable completed steps, locked future steps and localized navigation.
- 55998c3: Add task rows and an adapter-backed board with permission-aware completion, extraction proposals and follow-up deadlines.
- d71555c: Add the embedded TeamTalk conversation and its adapter for controlled reactions, paging, pending new entries and revoked records.
- 35e5540: Support a numeric unit with a spoken description and a pending validation message with error precedence in TextField.
- c1c8b18: Add a controlled three-item notification queue with pausable expiry, persistent actions and Bodywork entry and exit motion.

### Patch Changes

- 539451f: Match the default grouped avatar and overflow dimensions to Bodywork and resolve the documented initials contrast in dark and automatic themes.
- 6a06b82: Adopt Bodywork's current ComboBox popup transitions and transform-based Skeleton shimmer. Respect reduced motion for both transitions.
- 41c5792: Include popup and button styles when a consumer imports the standalone split button stylesheet.
- b9ecfc4: Match current Bodywork composer motion in both SideKick layouts. Multiline expansion uses intrinsic height and interruptible control translation.
- 39dc986: Align floating labels, textarea minimum height, selection marks, switch geometry and common control feedback with the Bodywork reference. Expose its independent top and bottom input-padding aliases.
- 0933004: Ship the checked component usage guides with the installed packages so projects and coding agents can find the matching stylesheet imports and examples locally.
- 2b2dd09: Improve secondary text contrast in recipient selection and restore the TeamTalk focus ring.

## 0.15.0

### Minor Changes

- 118e60a: Prepare a coordinated release of the new Business components (MarkdownEditor, TeamTalkInput and SideKickInput), Core RichTextEditor and MessageComposer, the supporting token additions, and the AppLayout sidebar rendering fix. Business now exposes one aggregate `styles.css` entry point for its component styles.

## 0.14.0

### Minor Changes

- 9378c5f: Add the SearchBox `maxItems` limit and position Popup content 4px below its trigger.

## 0.13.0

### Minor Changes

- 2c170dd: Add the controlled SearchBox component for filtering and selecting externally supplied items.

  Preserve inactive tab panel state and support middle-click removal for removable tabs.

## 0.12.1

### Patch Changes

- e865d58: Ensure SplitButton primary and trigger border radii remain joined when Button styles are applied.

## 0.12.0

### Minor Changes

- 9b28b43: Add Badge `disableHover` to suppress its decorative hover treatment while retaining non-interactive status semantics.

  Make AppLayout fill its available space and use the page surface for active attached Tabs and their panels.

## 0.11.2

### Patch Changes

- 15a4f0c: Round only the outer edge of the SplitButton menu trigger so it joins flush with the primary action.

## 0.11.1

### Patch Changes

- d3d0665: Keep the active Attached tab foreground near-white in dark and auto-dark mode, matching Underline without changing geometry or APIs.

  Show public component composition in Storybook usage code instead of render/play configuration or opaque example wrappers. Stateful examples include their complete hooks, initial data and handlers from the same source used to render the story. Keep interaction and accessibility tests intact. Remove standard visual and animation details from usage-specific documentation across components.

## 0.11.0

### Minor Changes

- 4bfd529: Enclose the wider 2px Tabs underline in a shorter, vertically centered keyboard focus ring ending at the line and use the semantic near-white active foreground in dark and auto-dark mode. Crossfade panels with 200ms exit and 220ms entry while keeping only the new view accessible. Keep the outgoing panel transparent until React removes it, preventing a flash at fade completion. Bound rapid switches to one outgoing panel and move the shared underline through transform without per-frame React updates. Honor live Reduced Motion changes and retain native part/ref ownership.

  Require explicit Accordion.Content for ordinary content in default and list appearances. Nested Accordions, AccordionGroups and Lists omit the additional wrapper; mixed padded content and nested siblings share one labelled panel without dropping siblings. Existing direct ordinary children need Content to retain their previous padding. Public props and static List.Item APIs stay unchanged.

## 0.10.0

### Minor Changes

- 4f7302c: Add Breadcrumb, Pagination, Slider, Tooltip and decimal-capable Stepper with Bodywork-based selection guidance, native semantics and localized content contracts. Stepper precision defaults to integer operation.

  Expose enums for finite configuration values while retaining existing literal props and runtime lists. Add attached/underline Tabs appearances, automatic enabled-entry selection for Tabs and SegmentedControl, and independent exclusive state for nested Accordion groups.

  Correct native prop/ref forwarding, popup interactions and positioning, picker accessibility and formatting work, option identities, AvatarGroup truncation, status foregrounds and action focus shadows. Validate component documentation and configuration exports, and check every built Storybook story in Chromium and WebKit before publication.

  Provide linked Storybook usage guides that explain purpose, exclusions, genuine alternatives, complementary components, usage and important behavior. Correct selection guidance such as AccordionGroup as an Accordion companion, and keep machine-readable alternatives and combinations aligned. Establish reusable authoring rules and typecheck the public-import examples against package exports, including configuration enums; validate shared Docs and story links while retaining full implementation specifications. Demonstrate fixed underline tabs and consumer-owned optional addition/removal without introducing new configuration props.

  Keep exactly one Stepper icon weight visible when Font Awesome replaces icons with SVGs, including hover, active and disabled states.

  Apply the shared Regular/Solid icon rules consistently to owned controls, retain Regular informational glyphs outside the explicitly confirmed Card hover feedback and support individually imported component stylesheets. Reproduce the checked Bodywork 4px Card lift, exact easing/timing and Solid header icon with accent surface colors and scaling, without a press effect. Match Button and IconButton hover/press transforms and timings, share Button state styles across SplitButton halves, and add the 2px Badge lift with reference saturation and shadow. Disable decorative transforms and transitions under reduced motion while retaining immediate state feedback. Prevent decorative SVG icons from intercepting pointer hits so native press feedback works in WebKit.

## 0.9.4

### Patch Changes

- 842c961: Fix ComboBox popup positioning, motion and overflow handling.

## 0.9.3

### Patch Changes

- Fix ComboBox popup positioning, motion and overflow handling.

## 0.9.2

### Patch Changes

- Release compatibility update for the semantic overlay z-layer and dialog/drawer backdrop token scale.

## 0.9.1

### Patch Changes

- Correct the large Avatar typography token.

## 0.9.0

### Minor Changes

- Add decorative Spinner and accessible Progress components.

## 0.8.0

### Minor Changes

- Add the Skeleton loading-state component and improve the deterministic avatar initials color fallback.

## 0.7.0

### Minor Changes

- 153710d: Add DateTimePicker with controlled local date or time selection, cyclic wheel interaction and locale-aware formatting. Publish the `grey` and complete Accent primitive color scales.
- 83e6c9e: Complete the Bodywork component rework baseline with Banner, native ownership and
  ref forwarding improvements, supporting form descriptions, and accessible
  ComboBox option interaction.

## 0.6.0

### Minor Changes

- Add the Bodywork-aligned `Banner` component with localized close labels and
  controlled or uncontrolled visibility.
- Complete native ref and event ownership for core controls, add supporting
  descriptions to Checkbox, RadioGroup and Switch, and align Accordion leading
  content and ComboBox option keyboard semantics.
- Centralize Storybook fixtures and document the current ComboBox, Badge,
  password-field and Banner contracts.
- Extend Button and IconButton with FontAwesome Brands icon support.
- Add Bodywork-aligned Button and IconButton loading states with stable labels,
  accessible busy semantics and native disabled behavior.

## 0.5.0

### Minor Changes

- Align implemented core components with the Bodywork Design System. This adds the Bodywork avatar size contract, native Avatar and AvatarGroup props and refs, visible ComboBox multi-select checkboxes, and Bodywork list preview behavior. Badge is now a static status component; its removable API has been removed in favor of a separately specified interactive chip or tag contract.

## 0.4.2

### Patch Changes

- Align TextField and TextArea with Bodywork by reintroducing a floating label rendered from the native `placeholder` prop, matching Bodywork focus/filled states and label contrast.
- Add a sliding indicator to SegmentedControl and match Bodywork button transitions.

## 0.4.1

### Patch Changes

- Use native TextField and TextArea placeholders without a floating-label overlay. The former `label` prop is removed; use compatible `aria-label` or `aria-labelledby` props for accessible names.

## 0.4.0

### Minor Changes

- be6f8b1: Finalize native-prop forwarding and compound component contracts. Core adds
  TextField, TextArea, Checkbox, Switch, RadioGroup, SegmentedControl and
  Banner; `ListItem` is replaced by `List.Item`, and Popup uses
  Trigger/Content slots. Layout replaces the Tabs `tabs[]` API with value-based
  parts and replaces AppLayout data props with named compound parts. These
  intentional pre-1.0 breaking migrations require consumer updates.

## 0.3.2

### Patch Changes

- Fix ListItem hover styling so the hover background includes trailing content.

## 0.3.1

### Patch Changes

- 2b44f08: Refactor

## 0.3.0

### Minor Changes

- Add Avatar and AvatarGroup components: a circular identity avatar with an
  image source and a deterministic initials-and-accent-tone fallback
  (`default` and `small` size variants), plus AvatarGroup for an overlapping
  stack of avatars with an optional `max` overflow tile.
- Add Popup and SplitButton components. `Popup` renders custom overlay content
  anchored to a trigger element; `PopupList` renders a list of contextual
  actions inside a `Popup`. `SplitButton` combines a primary action button
  with a secondary trigger that opens a `PopupList` of alternative actions.
  Adds the token foundation these components resolve against.
- `@chayns-ui/core` now exposes a single root JavaScript export (`.`) instead
  of per-component JavaScript subpath exports (for example the previous
  `@chayns-ui/core/button`); import all components from the package root
  instead, for example `import { Button, IconButton } from '@chayns-ui/core'`.
  CSS subpath exports (`./button.css`, `./card.css`, `./avatar.css`,
  `./list.css`, `./accordion.css`, `./styles.css`) are unaffected and continue
  to be imported explicitly as before. Tree-shaking is unaffected: it is
  guaranteed by side-effect-free, `preserveModules` JavaScript output, not by
  per-component subpath entry points.

## 0.2.1

### Patch Changes

- b32cfff: Refresh the package README with the live Storybook link, the full CSS export
  matrix and clearer usage guidance. No runtime or API changes.

## 0.2.0

### Minor Changes

- 14b50ee: Establish the generated token foundation and publish the first native Button and IconButton contracts.
- be52f1b: Add the first stable component set beyond Button/IconButton, implemented 1:1 against the chayns Design System:

  - **Card** — presentational surface primitive (`--surface`, 1px `--border`, radius 16) with an optional `elevated` shadow.
  - **List** and **ListItem** — accessible vertical rows with static, link (`href`) and action (`onClick`) modes, optional leading/trailing slots and a non-color-only unread indicator.
  - **Accordion** and **AccordionGroup** — native disclosure with `grid-template-rows` motion, exclusive grouping and automatic Wrapped detection for nested accordions (no `isWrapped` prop).

  Also aligns the Button/IconButton focus indicator with the Design System: a softened-accent `box-shadow` focus ring that stands off the button surface instead of a flat outline.
