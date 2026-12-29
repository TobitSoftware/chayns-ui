# @chayns-ui/tokens

## 0.16.1

### Patch Changes

- 949a3f4: Lighten dark mode accents as needed to keep text contrast at or above 4.5:1 on `--surface-alt`. This improves readability for ghost buttons, selected options and calendar days.
- dcd5469: Calibrate dark mode accent colors against the surface used by outline buttons so their labels reach at least 4.5:1 contrast. Update the default dark accent palette to match the theme resolver.
- 824da1f: Darken light mode accents as needed to maintain 4.5:1 text contrast on `--surface-alt`. Improve contrast on pressed primary buttons while preserving the default blue at rest.

## 0.16.0

### Minor Changes

- 1027d6f: Embedded apps using `scoped.css` now color headings (`h1` to `h6`) with `--accent` and normal text with `--text`, overriding the host's chayns CSS. Headings in `MessageBox`, `NoteCard` and `SetupAssistant` keep `--text`. Font family and size are still inherited.

## 0.15.1

### Patch Changes

- 79cc3b0: Remove the track background and arrow buttons from scrollbars on Windows. Devices with both a mouse and a touchscreen now use the thin scrollbar as well. Hiding the arrow buttons in Chrome and Edge requires importing `@chayns-ui/tokens` in JavaScript, which apps using `resolveThemeColors` already do.

## 0.15.0

### Minor Changes

- 5067f01: Inherit the host typography in embedded apps and keep geometry at medium density. Update Core and Tokens together and remove the `density` prop from ThemeScope. Standalone token styles still support density classes.

## 0.14.0

### Minor Changes

- a27f9a1: Provide scoped.css for application-local theme colors, accessibility modes, density and typography without styling the host document.

## 0.13.0

### Minor Changes

- e7e2a67: Add separate To, Cc and Bcc fields and customizable editor content to the
  MultiChannelComposer, along with ComposerFrame slots and address fields,
  SearchBox input placeholders, and a color contrast utility. Fix controlled
  MarkdownEditor synchronization and embedded HtmlEmailEditor borders.

  Synchronize the AppLayout navigation SplitButton width animation with the
  sidebar, including interrupted transitions and reduced motion.

## 0.12.2

### Patch Changes

- 22b11dc: Avoid reserving scrollbar gutter space in containers that do not overflow.

## 0.12.1

### Patch Changes

- 20dc8b5: Keep the scrollbar track transparent on hover and focus, using the border token for the visible thumb.

## 0.12.0

### Minor Changes

- 5ce68c3: Add global native scrollbar styles to the baseline: reserve stable gutter space and reveal thin scrollbars on hover or focus, while preserving native appearance on touch devices and in forced-colors mode.

## 0.11.0

### Minor Changes

- 39dc986: Align floating labels, textarea minimum height, selection marks, switch geometry and common control feedback with the Bodywork reference. Expose its independent top and bottom input-padding aliases.
- 58443e9: Load Roboto and Font Awesome from the chayns CDN and apply the density-scaled body text size at the document root. Import the global stylesheet through baseline.css or its token.css alias.

## 0.10.0

### Minor Changes

- 15e9438: Add Bodywork motion CSS variables to the token package, including the standalone `motion.css` export and baseline CSS output.

## 0.9.0

### Minor Changes

- 118e60a: Prepare a coordinated release of the new Business components (MarkdownEditor, TeamTalkInput and SideKickInput), Core RichTextEditor and MessageComposer, the supporting token additions, and the AppLayout sidebar rendering fix. Business now exposes one aggregate `styles.css` entry point for its component styles.

## 0.8.1

### Patch Changes

- 4f7302c: Add Breadcrumb, Pagination, Slider, Tooltip and decimal-capable Stepper with Bodywork-based selection guidance, native semantics and localized content contracts. Stepper precision defaults to integer operation.

  Expose enums for finite configuration values while retaining existing literal props and runtime lists. Add attached/underline Tabs appearances, automatic enabled-entry selection for Tabs and SegmentedControl, and independent exclusive state for nested Accordion groups.

  Correct native prop/ref forwarding, popup interactions and positioning, picker accessibility and formatting work, option identities, AvatarGroup truncation, status foregrounds and action focus shadows. Validate component documentation and configuration exports, and check every built Storybook story in Chromium and WebKit before publication.

  Provide linked Storybook usage guides that explain purpose, exclusions, genuine alternatives, complementary components, usage and important behavior. Correct selection guidance such as AccordionGroup as an Accordion companion, and keep machine-readable alternatives and combinations aligned. Establish reusable authoring rules and typecheck the public-import examples against package exports, including configuration enums; validate shared Docs and story links while retaining full implementation specifications. Demonstrate fixed underline tabs and consumer-owned optional addition/removal without introducing new configuration props.

  Keep exactly one Stepper icon weight visible when Font Awesome replaces icons with SVGs, including hover, active and disabled states.

  Apply the shared Regular/Solid icon rules consistently to owned controls, retain Regular informational glyphs outside the explicitly confirmed Card hover feedback and support individually imported component stylesheets. Reproduce the checked Bodywork 4px Card lift, exact easing/timing and Solid header icon with accent surface colors and scaling, without a press effect. Match Button and IconButton hover/press transforms and timings, share Button state styles across SplitButton halves, and add the 2px Badge lift with reference saturation and shadow. Disable decorative transforms and transitions under reduced motion while retaining immediate state feedback. Prevent decorative SVG icons from intercepting pointer hits so native press feedback works in WebKit.

## 0.8.0

### Minor Changes

- Add semantic overlay z-layer and dialog/drawer backdrop tokens.

## 0.7.0

### Minor Changes

- Add automatic color-mode tokens through the `theme-auto` class and type-safe CSS variable access.

## 0.6.1

### Patch Changes

- Add a Storybook accent color picker that applies the selected color through `applyTheme`.

## 0.6.0

### Minor Changes

- Add the framework-independent `applyTheme` API for globally configuring color mode, density, and accessibility mode.

## 0.5.0

### Minor Changes

- 153710d: Add DateTimePicker with controlled local date or time selection, cyclic wheel interaction and locale-aware formatting. Publish the `grey` and complete Accent primitive color scales.

## 0.4.0

### Minor Changes

- Publish the current success and warning background tokens required by status components.

## 0.3.0

### Minor Changes

- Add Popup and SplitButton components. `Popup` renders custom overlay content
  anchored to a trigger element; `PopupList` renders a list of contextual
  actions inside a `Popup`. `SplitButton` combines a primary action button
  with a secondary trigger that opens a `PopupList` of alternative actions.
  Adds the token foundation these components resolve against.

## 0.2.0

### Minor Changes

- 14b50ee: Establish the generated token foundation and publish the first native Button and IconButton contracts.
