---
{
  "name": "AppLayout",
  "package": "@chayns-ui/layout",
  "category": "Layout",
  "status": "implemented",
  "useWhen": [
    "Build the confirmed reusable application shell with header, navigation and content."
  ],
  "doNotUseWhen": [
    "Do not use for routing, persistence or arbitrary two-column layout."
  ],
  "alternatives": [
    "native page structure"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-24",
  "stories": [
    "Layout/AppLayout:MailWorkspace",
    "Layout/AppLayout:Collapsed",
    "Layout/AppLayout:NavigationBadges",
    "Layout/AppLayout:NestedNavigation",
    "Layout/AppLayout:SurfaceAppearance",
    "Layout/AppLayout:FooterAvatar",
    "Layout/AppLayout:WithoutHeader",
    "Layout/AppLayout:NavigationLogo"
  ],
  "combinations": [
    "Breadcrumb",
    "Tabs",
    "Card",
    "List"
  ]
}
---
# AppLayout — Component Specification

## Selection guide

Use when: Build the confirmed reusable application shell with header, navigation and content.

Do not use when: Do not use for routing, persistence or arbitrary two-column layout.

Alternatives: native page structure.

- Component Category: Layout
- Specification Status: READY FOR IMPLEMENTATION
- Relevant Decisions: CORE-010–012, LAYOUT-032, LAYOUT-034–035; footer navigation extension confirmed in this task

AppLayout uses named composition only: `Header` owns header props, `Logo` owns decorative img props, `Navigation` owns nav props, `Navigation.Item` owns its anchor-or-button props, `Content` owns main props, `Footer` owns native footer props and `CollapseToggle` owns button props. The root owns controlled/uncontrolled `collapsed`, `defaultCollapsed` and `onCollapsedChange` state.

`Navigation` accepts an optional `splitButton` slot containing a Core `SplitButton`
with an icon. It renders before the item list and fills the navigation width.
AppLayout controls its `collapsed` state; the Core contract defines its native
controls, icon-only state, popup dismissal and focus. The button follows the
sidebar's existing spring-driven width change; Reduced Motion removes the
animation. The Bodywork URL returned HTTP 404 on 2026-12-15; the user confirmed
the existing Core Button/IconButton visuals and AppLayout motion as the reference.
Storybook evidence: `Layout/AppLayout:NavigationSplitButton`.
If the SplitButton is disabled in the same update that removes focused secondary
content, AppLayout invokes the consumer's optional `onCollapseFocusFallback`
first and then focuses an enabled CollapseToggle if one exists; otherwise it
sets no replacement focus.

For the navigation SplitButton only, the primary action is inline-start aligned.
Its icon keeps the same inline position during sidebar motion and is centered in
the final collapsed circle. Both halves of the `primary` variant use
`color-mix(in srgb, var(--on-accent) 12%, transparent)` and `--on-accent`;
outline and danger retain their existing colors. `ghost` is rejected in this
slot: its existing text color has insufficient contrast on the default accent
background. Hover does not change color,
brightness, shadow or position, while the existing Regular-to-Solid icon change
remains. Press, disabled, focus and reduced-motion behavior are unchanged. This
is a user-confirmed correction on 2026-12-15; Bodywork returned HTTP 404 that
day. Storybook evidence: `Layout/AppLayout:NavigationSplitButton`.

The navigation SplitButton halves match the navigation item height `--ctrl-h`.
The collapsed primary action is a `--ctrl-h` square, with a pill radius
throughout collapse so its corners do not become elliptical while shrinking.
The icon retains its position and is centered in the collapsed circle. Long
labels remain single-line, ellipsized visually and complete as accessible names.
This user correction on 2026-12-15 reuses the existing navigation height and
pill radius; Bodywork was unavailable (HTTP 404). Storybook evidence:
`Layout/AppLayout:NavigationSplitButton`.

The primary action's width interpolates between its expanded and collapsed
widths in step with the sidebar column, using the same spring duration and
easing in both directions. Reduced Motion switches directly to the target
width. This is the user's timing correction on 2026-12-15; the previously
checked Bodywork reference and token mapping remain unchanged. Storybook
evidence: `Layout/AppLayout:NavigationSplitButton`.

Navigation.Item has a required `label` for its own native action, optional `isHidden` to omit it entirely, and optional `children` containing recursive Navigation.Item elements. Items with children expose a separately labelled disclosure button; every disclosure starts closed and independent branches may remain open together. An `href` renders a link, otherwise Item renders a button. `isActive` sets `aria-current="page"`. The label supplies a native `title` unless the consumer provides one; rich ReactNode labels use their text content when available. Logo defaults to `alt=""`; collapsed labels remain accessible. Parts outside their documented parent throw in development.

Navigation.Item optionally accepts `badge`, containing the existing Core `Badge`. It remains after the label at the inline end of the item; for expandable items it follows the separate disclosure control (LAYOUT-072). The supplied Badge owns its content, tone and accessible semantics; AppLayout disables its decorative hover effect. Both sidebar states use the compact count geometry: minimum `--k18` square, `--k4` inline padding, `--fs-caption`, weight 700 and the existing Badge pill radius. A single digit is round; longer content forms a pill. In the collapsed sidebar the Badge moves to the item's upper-end corner and extends `--k3` past its edge, while remaining inside the visible sidebar; content too wide for the item is visually ellipsized without changing its accessible text. Its position follows a straight path between both states with the existing AppLayout spring using `transform` only; the label retains its inline-start position while it is hidden and revealed. Reduced motion removes the transition. Nested Navigation.Items use the same contract. Storybook evidence: `Layout/AppLayout:NavigationBadges`.

### Appearance

The root accepts `appearance?: AppLayoutAppearance` (`'accent' | 'surface'`), also
exported as `AppLayoutAppearances` and `APP_LAYOUT_APPEARANCES`. The default
`accent` is the existing presentation. The appearance only changes colors and the
selected icon's weight; geometry, motion, semantics, keyboard and focus order are
identical. Individual color props are deliberately not offered (LAYOUT-073).

| Role | `accent` | `surface` |
| --- | --- | --- |
| Header and sidebar | `--accent` | `--surface` |
| Text and icons | `--on-accent` | `--text-3` |
| Row, disclosure and collapse hover | 12% `--on-accent` background | `--accent` text and icons, `--text` in dark mode; no background |
| Row focus | 12% `--on-accent` background | Focus ring only |
| Selected row | 12% `--on-accent` | `--tint`, unchanged on hover |
| Selected foreground | `--on-accent` | `--accent`; `--text` in dark mode |
| Selected icon | Regular at rest | Solid |
| Footer divider | 35% `--on-accent` | `--border` |
| Focus ring | `--on-accent` | `--accent`; the selected foreground on a selected row |
| Primary SplitButton | 12% `--on-accent` | `--accent` with `--on-accent` |
| Content | `--accent` / `--on-accent` | `--page` / `--text`, `--border` at block-start and inline-start |

On 2026-12-24 the user specified the `surface` hover: `--accent` text and icons, no
background, and no additional background on the selected item. In dark mode `--accent`
on `--surface` reaches only 4.0:1, so hover uses the same `--text` exception as the
selected foreground. Link and button items share the `--ctrl-h` row height.

The dark foreground exception exists because `--accent` on `--tint` misses 4.5:1
there with the default accent. Text uses `--text-3` rather than `--muted`, which
only reaches 4.0:1 on the light `--surface`. The SplitButton keeps its sidebar hover
contract: only the icon weight changes. Link-based Footer.Items inherit the row
foreground in both appearances instead of the browser link color. A Badge with `tone="accent"` matches the
reference; its tone remains owned by the consumer.

Reference: user-supplied sidebar screenshot, 2026-12-24 (light, expanded, selected
item, badge, SplitButton, footer). Dark mode, content and Tabs follow the user's
confirmation of the written proposal on the same day. Storybook evidence:
`Layout/AppLayout:SurfaceAppearance`, `Layout/AppLayout + Tabs:SurfaceWorkspace`.

### Nested navigation items

The user supplied the Bodywork "Sidebar: Unterordner im Eingang" HTML on 2026-12-23
and asked AppLayout to adopt its principle. AppLayout keeps its own accent surface
and sidebar width; the reference defines the following.

- **Row:** The native action fills the whole row. The disclosure is a separate
  button of `max(24px, --k24)`, `--k4` after the label; the Badge stays at the
  inline end. Long labels are ellipsized before the disclosure and Badge.
- **Hierarchy:** The first nested level is indented by `--k18`, deeper levels by
  `--k16`. Nested rows use the root height `--ctrl-h` with `--k2` between them,
  `--fs-meta` text, `--k14` icons and a `--k6` gap. The icon starts `--sp-3` after the
  surface edge on every level (LAYOUT-079); the inline-end inset of nested rows is `--k6`.
- **Surface:** Hover, focus and active surfaces cover one row, never its children.
  Only the deepest visible entry on the path to the active item has the active
  surface. Every item on that path uses weight 500, and ancestors expose
  `aria-current="true"`; the active link keeps `aria-current="page"`.
  Ancestors show their Solid icon, as on hover.
- **Collapsed sidebar:** Disclosures and nested items are hidden. The root item carries
  the active surface for its branch, and open branches are restored on expanding.
- **Motion:** Disclosure height and chevron rotation use `--dur-spring` and
  `--spring-default`; Reduced Motion removes both.

Storybook evidence: `Layout/AppLayout:NestedNavigation`.

`Footer` is the lower sidebar region. It renders a native `<footer>` below the scrolling Navigation, separated by the sidebar divider. `Footer.Item` children reuse the native link/button contract of `Navigation.Item`; their labels remain accessible and provide the native `title`, while only their optional icons are visually rendered. `isHidden` always omits an item. Footer items are inline when expanded and stacked when collapsed; the `CollapseToggle` is at inline-end expanded and below the items collapsed. The divider-to-first-item spacing remains `--sp-2` in both states. Its icon is `fa-arrow-left-to-line` expanded and `fa-arrow-right-to-line` collapsed, and it exposes `aria-expanded` and localized labels. The root `onCollapsedChange` reports both transitions. Footer item, toggle and divider repositioning use FLIP animations from pre-toggle to post-layout bounds; the shell column width and footer translations use Web Animations with the same checked Bodywork spring duration and easing. Navigation labels stay in flow while the sidebar collapses and begin fading after `--dur-micro`; expanding reveals them immediately. Reduced motion disables these animations. Other direct Footer children remain consumer-owned and are hidden while collapsed. Footer forwards native footer props and ref. The user-provided Bodywork clipping was checked 2026-11-26 for ordering, icon-only presentation, toggle placement and glyphs; existing `--sp-2`, `--ctrl-h` and `--on-accent` provide the token mapping. Storybook evidence: `Layout/AppLayout:FooterNavigation`.

`Header` is optional. Without it, AppLayout does not reserve the header row: sidebar and
Content start at the top edge, the sidebar has `--sp-2` block-start padding, and Content
has no rounded block-start corner (LAYOUT-077). This applies to both appearances and
both sidebar states. Storybook evidence: `Layout/AppLayout:WithoutHeader`.

`Navigation` accepts `Logo` as a direct child (LAYOUT-078). AppLayout renders it above the
SplitButton and outside the item list, independent of its position among the children. It
scrolls with the Navigation, like the SplitButton. The logo row is at least `--ctrl-h`
high with `--k10` inline padding, which aligns it with a header logo and leaves `--k22`
when collapsed. The logo stays decorative and never exceeds the available width. Hiding,
swapping or animating it on collapse is the application's decision, using
`onCollapsedChange` and the native image props; AppLayout adds no behavior of its own.
Storybook evidence: `Layout/AppLayout:NavigationLogo`.

`Footer.Item` accepts `avatar`, a Core `Avatar`, instead of `icon`. AppLayout renders it
at `--k28` with `--fs-micro` initials (LAYOUT-076) and hides it from assistive technology, because `label`
already names the native link or button. The item keeps the footer item's box, FLIP
motion, stacking and Reduced Motion behavior. Expanded items shrink evenly when they
would otherwise cover the CollapseToggle, except the avatar item. Footer items move in a
straight line, independent of the sidebar's animated width; a leading avatar therefore
moves only vertically (user correction, 2026-12-24). Hovering the item shows the
Avatar's clickable ring (AVATAR-009). The avatar's stylesheet stays with the
consumer, as for `badge`. Reference: the user's sidebar screenshot and request,
2026-12-24. Storybook evidence: `Layout/AppLayout:FooterAvatar`.

Navigation and footer item labels use `line-height: 1` (LAYOUT-080). They clip only in
the inline direction, so descenders and diacritics stay visible while long labels keep
their ellipsis. The item height stays `--ctrl-h`.

The footer divider spans the entire sidebar inline width in both collapsed and expanded states, extending through the sidebar's `--sp-2` inline padding. Footer controls keep their existing inset, spacing, color and motion. This full-width geometry is an explicit user correction on 2026-12-07; the Bodywork footer-rail clipping checked 2026-11-26 remains the reference for the other footer states. Storybook evidence: `Layout/AppLayout:FooterNavigation`; no design-review point remains open for this correction.

## Foundation audit — 2026-10-06

Navigation.Item forwards compatible anchor props when href exists, otherwise native
button props, and the matching native ref. Rich ReactNode labels name the separate
disclosure button through aria-labelledby. aria-current belongs to page links.
Navigation and disclosure remain separate native controls as already specified.

## Global icon rule follow-up — 2026-10-06

Owned action glyphs follow ICON-001–003: Regular at rest/disabled and Solid on
enabled hover/active; informational markers stay Regular. The existing internal
renderers use wrappers to remain stable under Font Awesome SVG replacement. Public
props, token geometry, native events and focus ownership remain unchanged. The
[icon rule review](../icon-rule-review-2026-10-06.md) records owner-specific findings
and consumer-content boundaries.
