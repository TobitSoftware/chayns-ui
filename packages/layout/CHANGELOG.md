# @chayns-ui/layout

## 2.0.4

### Patch Changes

- 650fc62: Keep the pointer cursor visible on enabled actions, including accordion headers, buttons and tabs, when embedded in pages with their own default cursor rules. Keep button edges clickable during hover and press animations. Preserve distinct feedback for disabled controls, text entry, dragging and busy states.
- Updated dependencies [650fc62]
- Updated dependencies [8979b98]
- Updated dependencies [fe34231]
- Updated dependencies [1e41601]
  - @chayns-ui/core@0.43.0

## 2.0.3

### Patch Changes

- 8530eea: `AppLayout` navigation and footer labels use a line height of 1 without clipping descenders or diacritics.
- Updated dependencies [f02589f]
- Updated dependencies [4a61ad1]
- Updated dependencies [1027d6f]
  - @chayns-ui/core@0.39.0

## 2.0.2

### Patch Changes

- 3e14d7f: Keep the tab strip stable as scroll buttons appear and disappear. Fade overflowing tabs behind the arrows, using a shorter fade for Attached tabs, and reuse tab measurements while scrolling.

## 2.0.1

### Patch Changes

- 472be7b: Share the tab order across tab controls to avoid sorting the DOM for every tab.
- Updated dependencies [783393c]
- Updated dependencies [62114ef]
  - @chayns-ui/core@0.38.1

## 2.0.0

### Major Changes

- 7ecf46c: Load every component stylesheet only once. Component CSS files no longer import other stylesheets such as `icon.css` or `button.css`.

  Breaking: load `@chayns-ui/core/styles.css` once, before the Layout or Business styles. If you import single CSS files instead, also import the dependencies listed in the package README.

### Patch Changes

- Updated dependencies [7ecf46c]
  - @chayns-ui/core@0.38.0

## 1.4.0

### Minor Changes

- f45c1dd: `AppLayout.Logo` can now be a direct child of `AppLayout.Navigation`, for example in an AppLayout without a header. It is placed above the SplitButton and the items. The application decides how the logo changes when the sidebar collapses.

### Patch Changes

- 39e0291: Avatars in `AppLayout.Footer.Item` are smaller (`--k28` instead of `--k36`), so they match the neighbouring footer icons better. The clickable area is unchanged.
- 8c49d3c: Nested `AppLayout.Navigation.Item` entries now have the same distance between their background and icon as root items. Icons and labels keep their position.
- f45c1dd: AppLayout without `AppLayout.Header` no longer reserves the empty header row. Content starts at the top edge without its rounded top corner, and the sidebar keeps a small top spacing.
- Updated dependencies [0fd139f]
  - @chayns-ui/core@0.36.3

## 1.3.0

### Minor Changes

- f4a46ea: Add an `avatar` slot to AppLayout.Footer.Item. The avatar moves with the other footer items when the sidebar collapses and shows a ring on hover. Footer items now shrink instead of covering the CollapseToggle when space is tight.
- ca9323b: Add `appearance` to AppLayout. `surface` shows the header and sidebar on a neutral surface with a tinted selected item, and Attached Tabs inside it adapt their colors. The default `accent` is unchanged.

  Footer items with `href` now use the footer text color instead of the browser link color in both appearances. Navigation items with `href` now have the same height as button items.

### Patch Changes

- Updated dependencies [f4a46ea]
  - @chayns-ui/core@0.36.2

## 1.2.0

### Minor Changes

- ba366f0: Improve nested navigation items in AppLayout. The disclosure button now follows the label, badges stay at the end of the row, and only the deepest visible entry on the active path is highlighted. Nested items are as high as root items, and parents of the active item show solid icons.

## 1.1.3

### Patch Changes

- 5398c50: Prevent global footer styles of the host page from overriding the text color, font size, margin and link styles of footers inside AppLayout.
- 36289af: Hide a Tabs scroll button at the end of the list in browsers that round scroll positions to whole pixels, such as Safari. Before, the button stayed visible without any effect.
- Updated dependencies [89c4408]
- Updated dependencies [9e2ec40]
- Updated dependencies [183aeec]
  - @chayns-ui/core@0.34.0

## 1.1.2

### Patch Changes

- a27f9a1: Respect the nearest ThemeScope for active tabs inside a dark host.
- Updated dependencies [c821e9e]
- Updated dependencies [a27f9a1]
- Updated dependencies [8b7e556]
- Updated dependencies [4cb82a1]
- Updated dependencies [8bce804]
- Updated dependencies [693a823]
- Updated dependencies [6394d44]
- Updated dependencies [5872e1b]
- Updated dependencies [a4bc369]
- Updated dependencies [a4bc369]
- Updated dependencies [24b26ef]
- Updated dependencies [b327fb9]
  - @chayns-ui/core@0.29.0

## 1.1.1

### Patch Changes

- 4b4db7d: Center Underline tabs in the full available bar and limit the width of the panel below.
- e7e2a67: Add separate To, Cc and Bcc fields and customizable editor content to the
  MultiChannelComposer, along with ComposerFrame slots and address fields,
  SearchBox input placeholders, and a color contrast utility. Fix controlled
  MarkdownEditor synchronization and embedded HtmlEmailEditor borders.

  Synchronize the AppLayout navigation SplitButton width animation with the
  sidebar, including interrupted transitions and reduced motion.

- 80e5b93: Stagger the panel fades in both Tabs appearances to reduce overlapping text while keeping the full transition at 220ms.
- Updated dependencies [e7e2a67]
- Updated dependencies [7d8d907]
  - @chayns-ui/core@0.27.0

## 1.1.0

### Minor Changes

- 77fce85: Add a collapsible SplitButton mode and an AppLayout navigation slot for a SplitButton, with sidebar-specific appearance, sizing and focus handling.

### Patch Changes

- Updated dependencies [77fce85]
- Updated dependencies [1682116]
  - @chayns-ui/core@0.26.0

## 1.0.1

### Patch Changes

- 2812e98: Add the optional `showAvatar` prop to MessageBubble to hide the avatar and its spacing while retaining identity props. Improve the Tabs remove affordance with a larger square hover area and colors adapted to active and inactive tabs.
- Updated dependencies [2812e98]
  - @chayns-ui/core@0.24.0

## 1.0.0

### Major Changes

- 32c23a9: Add accessible chevron controls for overflowing Tabs in both appearances. In
  AppLayout, adjust the attached panel's upper-left corner to match the first
  visible tab, including its inactive background.

  **Migration required:** every `Tabs.List` must supply non-empty, localized
  `scrollLeftLabel` and `scrollRightLabel` props for the new controls.

## 0.12.0

### Minor Changes

- 6d63369: Keep the Tabs underline aligned with the selected tab at fractional display scaling and with larger text. Align the tab reorder insertion marker when the tab list is zoomed.

### Patch Changes

- Updated dependencies [6d63369]
  - @chayns-ui/core@0.23.0

## 0.11.0

### Minor Changes

- 3ccd6bc: Add optional contextual popups and tab reordering to Tabs, plus navigation badges and refined badge layouts in AppLayout.

### Patch Changes

- Updated dependencies [3ccd6bc]
  - @chayns-ui/core@0.22.0

## 0.10.6

### Patch Changes

- a9c06eb: Add a public `Icon` component with inherited color and font size, Regular-to-Solid hover feedback, informative and explicitly controlled weights, and shared rendering across Core, Layout and Business.

  Add a reusable `Attachment` component with optional previews, MIME-based fallback icons, download and remove actions, and responsive widths capped at 24rem. Long file names truncate with ellipsis and expose the full name through `title`.

  **Migration required:** MessageComposer and SideKickInput attachments now use structured file data. Replace `content` with `name`, `mimeType`, byte `size`, explicit `locale`, and optional `preview`, retaining each item's `id`. Replace the composer-level `onAttachmentRemove` callback with an item-level `onRemove` callback and `removeLabel`. Downloads require both `downloadUrl` and `downloadLabel`.

  Add `Avatar.backgroundColor` for transparent images and `List.Item.active` with an `--accent-201` background that takes precedence over hover and extends behind hover actions.

  Add `disableHoverLift` to Button, IconButton and SplitButton. Match IconButton heights to single-line text buttons and reduce SplitButton trigger padding to avoid increasing the control height.

- Updated dependencies [a9c06eb]
  - @chayns-ui/core@0.20.0

## 0.10.5

### Patch Changes

- b838065: Add Card content and footer sections with full-width dividers, and an active-label-only SegmentedControl with stable width and accessible tooltips. Extend the AppLayout footer divider across the full sidebar width.
- Updated dependencies [b838065]
  - @chayns-ui/core@0.17.0

## 0.10.4

### Patch Changes

- 0933004: Ship the checked component usage guides with the installed packages so projects and coding agents can find the matching stylesheet imports and examples locally.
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

## 0.10.3

### Patch Changes

- d72fb67: Fix delayed hiding of AppLayout navigation labels during collapse.

## 0.10.2

### Patch Changes

- a2baf09: Improve AppLayout footer navigation, collapse animations, divider spacing, and navigation label timing.

## 0.10.1

### Patch Changes

- 118e60a: Prepare a coordinated release of the new Business components (MarkdownEditor, TeamTalkInput and SideKickInput), Core RichTextEditor and MessageComposer, the supporting token additions, and the AppLayout sidebar rendering fix. Business now exposes one aggregate `styles.css` entry point for its component styles.
- Updated dependencies [118e60a]
  - @chayns-ui/core@0.15.0

## 0.10.0

### Minor Changes

- 2c170dd: Add the controlled SearchBox component for filtering and selecting externally supplied items.

  Preserve inactive tab panel state and support middle-click removal for removable tabs.

### Patch Changes

- Updated dependencies [2c170dd]
  - @chayns-ui/core@0.13.0

## 0.9.1

### Patch Changes

- 6a2b190: Keep the AppLayout sidebar above its content, hide other footer controls while collapsed, and prevent scrollbars while expanding so the right-aligned collapse toggle remains usable.

## 0.9.0

### Minor Changes

- 8893622: Add `AppLayout.Footer` for composing consumer controls and the sidebar collapse toggle in a divided footer area.

## 0.8.3

### Patch Changes

- 9b28b43: Add Badge `disableHover` to suppress its decorative hover treatment while retaining non-interactive status semantics.

  Make AppLayout fill its available space and use the page surface for active attached Tabs and their panels.

- Updated dependencies [9b28b43]
  - @chayns-ui/core@0.12.0

## 0.8.2

### Patch Changes

- 2f6812f: Add an optional leading icon to Tabs.Tab using the existing Button glyph contract. Keep composed children and the existing hover, disabled, theme and keyboard behavior compatible.

## 0.8.1

### Patch Changes

- d3d0665: Keep the active Attached tab foreground near-white in dark and auto-dark mode, matching Underline without changing geometry or APIs.

  Show public component composition in Storybook usage code instead of render/play configuration or opaque example wrappers. Stateful examples include their complete hooks, initial data and handlers from the same source used to render the story. Keep interaction and accessibility tests intact. Remove standard visual and animation details from usage-specific documentation across components.

- Updated dependencies [d3d0665]
  - @chayns-ui/core@0.11.1

## 0.8.0

### Minor Changes

- 4bfd529: Enclose the wider 2px Tabs underline in a shorter, vertically centered keyboard focus ring ending at the line and use the semantic near-white active foreground in dark and auto-dark mode. Crossfade panels with 200ms exit and 220ms entry while keeping only the new view accessible. Keep the outgoing panel transparent until React removes it, preventing a flash at fade completion. Bound rapid switches to one outgoing panel and move the shared underline through transform without per-frame React updates. Honor live Reduced Motion changes and retain native part/ref ownership.

  Require explicit Accordion.Content for ordinary content in default and list appearances. Nested Accordions, AccordionGroups and Lists omit the additional wrapper; mixed padded content and nested siblings share one labelled panel without dropping siblings. Existing direct ordinary children need Content to retain their previous padding. Public props and static List.Item APIs stay unchanged.

### Patch Changes

- Updated dependencies [4bfd529]
  - @chayns-ui/core@0.11.0

## 0.7.0

### Minor Changes

- 4f7302c: Add Breadcrumb, Pagination, Slider, Tooltip and decimal-capable Stepper with Bodywork-based selection guidance, native semantics and localized content contracts. Stepper precision defaults to integer operation.

  Expose enums for finite configuration values while retaining existing literal props and runtime lists. Add attached/underline Tabs appearances, automatic enabled-entry selection for Tabs and SegmentedControl, and independent exclusive state for nested Accordion groups.

  Correct native prop/ref forwarding, popup interactions and positioning, picker accessibility and formatting work, option identities, AvatarGroup truncation, status foregrounds and action focus shadows. Validate component documentation and configuration exports, and check every built Storybook story in Chromium and WebKit before publication.

  Provide linked Storybook usage guides that explain purpose, exclusions, genuine alternatives, complementary components, usage and important behavior. Correct selection guidance such as AccordionGroup as an Accordion companion, and keep machine-readable alternatives and combinations aligned. Establish reusable authoring rules and typecheck the public-import examples against package exports, including configuration enums; validate shared Docs and story links while retaining full implementation specifications. Demonstrate fixed underline tabs and consumer-owned optional addition/removal without introducing new configuration props.

  Keep exactly one Stepper icon weight visible when Font Awesome replaces icons with SVGs, including hover, active and disabled states.

  Apply the shared Regular/Solid icon rules consistently to owned controls, retain Regular informational glyphs outside the explicitly confirmed Card hover feedback and support individually imported component stylesheets. Reproduce the checked Bodywork 4px Card lift, exact easing/timing and Solid header icon with accent surface colors and scaling, without a press effect. Match Button and IconButton hover/press transforms and timings, share Button state styles across SplitButton halves, and add the 2px Badge lift with reference saturation and shadow. Disable decorative transforms and transitions under reduced motion while retaining immediate state feedback. Prevent decorative SVG icons from intercepting pointer hits so native press feedback works in WebKit.

### Patch Changes

- Updated dependencies [4f7302c]
  - @chayns-ui/core@0.10.0

## 0.6.3

### Patch Changes

- Require @chayns-ui/core 0.7.0 or newer.

## Unreleased

### Documentation and Story Changes

- Add a combined AppLayout and Tabs integration story covering navigation
  collapse and content switching.
- Move layout story geometry into shared Storybook fixtures.

## 0.6.2

### Patch Changes

- Restore the AppLayout and Tabs workspace visuals while retaining their compound-component APIs, native prop forwarding, keyboard navigation and accessibility relationships.

## 0.6.1

### Patch Changes

- Match Bodywork Tabs pill styling.
- Updated dependencies
  - @chayns-ui/core@0.4.2

## 0.6.0

### Minor Changes

- be6f8b1: Finalize native-prop forwarding and compound component contracts. Core adds
  TextField, TextArea, Checkbox, Switch, RadioGroup, SegmentedControl and
  Banner; `ListItem` is replaced by `List.Item`, and Popup uses
  Trigger/Content slots. Layout replaces the Tabs `tabs[]` API with value-based
  parts and replaces AppLayout data props with named compound parts. These
  intentional pre-1.0 breaking migrations require consumer updates.

### Patch Changes

- Updated dependencies [be6f8b1]
  - @chayns-ui/core@0.4.0

## 0.5.0

### Minor Changes

- Publish the current Layout release as version 0.5.0.

## 0.3.2

### Patch Changes

- 2b44f08: Refactor
- Updated dependencies [2b44f08]
  - @chayns-ui/core@0.3.1

## 0.3.1

### Patch Changes

- Fix layout stylesheet exports and Tabs content styling.

## 0.3.0

### Minor Changes

- Republish under version 0.3.0. The previous 0.2.0 publish attempt failed in CI
  because npm Trusted Publishing (OIDC) had not yet been configured for the
  `@chayns-ui/layout` package; only `0.1.0` ever reached the npm registry. No
  functional changes since 0.2.0 (AppLayout, Tabs) — this bump simply moves past
  the never-published 0.2.0 version and aligns with `@chayns-ui/core`/`@chayns-ui/tokens` at 0.3.0.

## 0.2.0

### Minor Changes

- Add the first release of `@chayns-ui/layout`: `AppLayout`, an application
  shell with a header logo, a collapsible sidebar of recursively nested
  navigation items and a consumer-owned content area; and `Tabs`, a tabbed
  layout pattern for switching between peer content regions with keyboard
  navigation and an optional add-tab trigger. Both are ESM-only with a single
  root JavaScript export and an explicit CSS export
  (`@chayns-ui/layout/app-layout.css`).

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @chayns-ui/core@0.3.0
