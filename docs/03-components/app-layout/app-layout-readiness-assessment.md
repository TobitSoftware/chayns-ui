# AppLayout — Component Implementation Readiness Gate

## Nested item inset — 2026-12-28

**READY** within LAYOUT-079. The user asked for the same distance between surface edge and
icon on nested and root items. It uses the existing `--sp-3` and `--k18` tokens; icon and
label positions, semantics and motion are unchanged.
Storybook evidence: `Layout/AppLayout:NestedNavigation`.

## Navigation logo — 2026-12-28

**READY** within LAYOUT-078. The user chose `AppLayout.Logo` as a child of Navigation and
left the collapsed presentation to the application. Existing `--ctrl-h`, `--sp-2` and
`--k10` tokens are used; the logo stays decorative, so keyboard, focus and accessible
names are unchanged. Storybook evidence: `Layout/AppLayout:NavigationLogo`.

## Without header — 2026-12-28

**READY** within LAYOUT-077. The user chose the presentation without a header. It uses
the existing `--sp-2` token; semantics, motion, keyboard and focus are unchanged.
Storybook evidence: `Layout/AppLayout:WithoutHeader`.

## Footer avatar size — 2026-12-28

**READY** within LAYOUT-076. The user asked for a slightly smaller footer avatar beside
the icons. It uses the existing `--k28` and `--fs-micro` tokens; the `--ctrl-h` item box,
motion and accessibility are unchanged. Storybook evidence: `Layout/AppLayout:FooterAvatar`.

## Footer avatar — 2026-12-24

**READY** for the user-requested Avatar beside the footer items, moving like them.
Reference: the user's sidebar screenshot of 2026-12-24 for the expanded state; the
collapsed state follows the existing stacked footer items. It reuses `--ctrl-h`, the
Avatar `small` size and the existing FLIP motion; no token is added. The `avatar` slot
follows the `badge` slot; its name and shape await user review before release.
Storybook evidence: `Layout/AppLayout:FooterAvatar`.

## Surface appearance — 2026-12-24

**READY** for the user-confirmed `appearance` prop with `accent` (default) and
`surface`. The reference is the user's sidebar screenshot of 2026-12-24, which
replaces a Bodywork reference for this appearance. Checked states: light, expanded,
selected item, badge, SplitButton and footer. The user confirmed the written proposal
for dark mode, the content area and Attached Tabs. The specification section
"Appearance" records the token mapping; no token is added. Reduced Motion, density,
semantics and keyboard behavior are unchanged.

Storybook evidence: `Layout/AppLayout:SurfaceAppearance` and
`Layout/AppLayout + Tabs:SurfaceWorkspace`. Manual screenreader checks remain
required before release. No design-review point remains open for the shell; the
Attached Tabs surface is under `DESIGN REVIEW` in the Tabs readiness assessment.

## Nested navigation presentation — 2026-12-23

**READY** for the user-requested adoption of the supplied Bodywork reference
"Sidebar: Unterordner im Eingang" (HTML file checked 2026-12-23). Checked states:
expanded and collapsed sidebar, open and closed levels, hover, active entry with
visible and hidden ancestors, badges and Reduced Motion. The specification section
"Nested navigation items" records geometry, tokens, semantics and focus behavior.

After review on 2026-12-23 the user decided these differences from the reference:
nested rows use the root row height, ancestors of the active item show Solid icons,
the disclosure has more distance from the label, and disclosures exist only in the
expanded sidebar, so there is no collapsed flyout. The ancestor icon is a confirmed
exception to Regular at rest (ICON-001). The public API is unchanged and no token is
added. Storybook evidence: `Layout/AppLayout:NestedNavigation`.
Manual screenreader checks remain required before release. No design-review point
remains open for this scope.

## Navigation SplitButton motion correction — 2026-12-15

**READY** for the user-requested timing correction: the primary action's width
follows the sidebar column's progress in both directions, using its existing
`--dur-spring` and `--spring-default`. Reduced Motion switches immediately.
The previously checked Bodywork reference was unavailable (HTTP 404); the user
specified this correction. `Layout/AppLayout:NavigationSplitButton` checks
intermediate widths against sidebar progress. Manual visual and accessibility
checks remain required before release. No design-review point remains open.

## Navigation SplitButton height and collapse radius — 2026-12-15

**READY** for the user-requested correction: both SplitButton actions match the
navigation items' `--ctrl-h` height, and the collapsed primary action is a
`--ctrl-h` square. During collapse its outer radius remains pill-shaped, rather
than becoming an ellipse as the width shrinks. The icon remains fixed and
centered in the final circle. Long labels use the navigation's existing
single-line ellipsis behavior while retaining their accessible text. The existing
sidebar spring and Reduced Motion behavior remain unchanged.

Bodywork was unavailable on 2026-12-15 (HTTP 404); this geometry is the user's
explicit correction and reuses `--ctrl-h`, the existing pill radius and the
existing item overflow behavior. Storybook evidence:
`Layout/AppLayout:NavigationSplitButton`. Manual keyboard, screenreader and
visual accessibility checks remain required before release. No design-review
point remains open for this correction.

## Navigation SplitButton appearance correction — 2026-12-15

**READY** for the user-confirmed sidebar-specific correction: the primary
action's icon and text start at the inline-start edge; the icon stays in place
as the sidebar changes width and is centered in the final collapsed circle.
Only the `primary` variant uses
`color-mix(in srgb, var(--on-accent) 12%, transparent)` for both halves, with
the existing `--on-accent` foreground. Outline and danger retain their colors.
The user explicitly excluded `ghost` from the navigation slot after automated
checking found a 1.65:1 text contrast on the default accent background; the slot
rejects it rather than rendering an inaccessible combination.
Hover must not change position, brightness, background, foreground or shadow;
the existing Regular-to-Solid icon feedback remains on hover and press. Active,
disabled, focus, menu and Reduced Motion behavior otherwise remain unchanged.

Bodywork was unavailable on 2026-12-15 (HTTP 404); this correction is an explicit
user decision. The existing IconButton size (`--btn-py` and `1.1em`) and icon
width (`1em`) originally determined the inline inset; the height correction
above replaces the size with `--ctrl-h`. No new token is introduced.
Storybook evidence: `Layout/AppLayout:NavigationSplitButton` verifies geometry and
the specified background; `NavigationSplitButtonHover` exposes supported variants.
Actual-pointer Chromium checks cover both actions of all supported variants. Manual
keyboard, screenreader, contrast and visual accessibility checks remain required
before release. No design-review point remains open for this correction.

## SplitButton in navigation — 2026-12-15

**READY** for the following user-confirmed extension: `Navigation` accepts an
optional existing Core `SplitButton` in a `splitButton` slot before its items.
The supplied icon is required. Expanded, the SplitButton fills the navigation
width; collapsed, only the round primary icon action remains. Secondary actions
are unavailable and an open menu closes. If focus was in the disappearing
secondary control or menu, it moves to the primary action; otherwise focus
remains unchanged. The SplitButton follows the sidebar width as it changes, with
label and menu trigger hidden in the collapsed state. Reduced Motion switches
without animation. Core's `collapsed` mode is authorized for this integration.
If the SplitButton becomes disabled in the same update, the primary action
cannot receive focus. The user confirmed that AppLayout instead focuses an
available enabled CollapseToggle; if none exists, it does not set replacement
focus. The user authorized an optional Core fallback-focus callback for this.

Bodywork was checked on 2026-12-15 but returned HTTP 404. The user explicitly
accepted the existing SplitButton and IconButton styles and AppLayout spring as
the reference instead. Existing `--btn-py`, `--fs-body`, `--ctrl-h`, `--sp-2`,
`--k14`, `--dur-spring` and `--spring-default` provide the size, spacing and
motion mapping. `Layout/AppLayout:NavigationSplitButton` covers expanded and
collapsed geometry, motion and popup integration; unit tests cover focus,
disabled behavior and Reduced Motion. Manual keyboard, screenreader and visual
accessibility checks remain required before release.
No design-review point remains open for the confirmed scope.
Before publishing this extension, the layout package's Core peer range must
require a released Core version containing SplitButton's `collapsed` and
`onCollapseFocusFallback` support; the current `>=0.24.0` range also permits
older versions without that contract.

## Navigation label fade correction — 2026-12-10

The user confirmed that labels start fading `--dur-micro` after collapse begins, rather than after `--dur-spring`. The existing `--dur-micro` transition duration and `--ease-exit` easing are unchanged; expansion remains immediate and reduced motion disables the animation. The footer reference checked 2026-11-26 remains applicable except for this user-confirmed timing correction. Storybook evidence: `Layout/AppLayout:NavigationBadges`. No unresolved design-review point remains.

## Navigation badges — 2026-12-10

READY extends to optional Core `Badge` content on `Navigation.Item`, including nested items. The user-confirmed placement is after the label and before a disclosure control when present; collapsed placement is the upper-end corner with the existing Badge `sm` size. Position motion reuses AppLayout's spring tokens through `transform` and is disabled for reduced motion. The existing Badge owns content and accessible semantics. Reference mapping: Core Badge contract (`#status`, Bodywork checked 2026-09-21); the new placement and collapsed sizing are explicit user decisions, not inferred from Bodywork; geometry uses existing `--ctrl-h` and `--sp-2`, and motion uses `--dur-spring` and `--spring-default`. Storybook evidence: `Layout/AppLayout:NavigationBadges`. No unresolved design-review point remains for this scope.

The user clarified on 2026-12-10 that navigation badges have no hover effect and that the collapsed badge must remain at the upper end of the visible item. The existing Core Badge `disableHover` contract applies; the existing AppLayout spring and reduced-motion behavior are unchanged. Storybook evidence: `Layout/AppLayout:NavigationBadges`. No new Bodywork reference or design-review point is required for this correction.

The user-provided screenshot on 2026-12-10 corrects collapsed placement: the compact badge slightly overlaps the item's upper inline-end edge while remaining visible in the sidebar. The user confirmed compact count geometry in both sidebar states, a `--k20` minimum and a pill for longer content. This supersedes the earlier `sm` sizing decision. The existing count reference checked in Bodywork `#status` on 2026-09-21 establishes the 20px minimum; `--k4`, `--fs-caption` and the pill radius reuse the Badge foundation, while `--k3` overlap and bold count text follow the supplied screenshot. Reduced motion retains the final position without transitions. Storybook evidence: `Layout/AppLayout:NavigationBadges`. No unresolved design-review point remains for this correction.

The user corrected this on 2026-12-10: the badge minimum is `--k18` in both states, and item labels must not shift along with the badge during sidebar transitions. The previous `--k20` minimum is superseded; colors, placement, typography, motion and reduced-motion behavior remain unchanged. Bodywork count reference `#status` was checked 2026-09-21; the size change is the explicit user decision. Storybook evidence: `Layout/AppLayout:NavigationBadges`. No unresolved design-review point remains for this correction.

The user further clarified on 2026-12-10 that badge motion follows a straight path in both directions. The existing spring timing, target geometry and reduced-motion behavior remain unchanged. Storybook evidence: `Layout/AppLayout:NavigationBadges` measures intermediate badge positions with and without icons and disclosure controls. The Bodywork count reference remains the one checked on 2026-09-21; the path correction is an explicit user decision. No unresolved design-review point remains for this correction.

## Footer divider correction — 2026-12-07

READY extends to the user's full-sidebar-width divider correction in both expanded and collapsed states. The divider extends through the existing `--sp-2` sidebar inset; its color, footer controls, spacing and motion remain unchanged. The Bodywork footer-rail clipping checked 2026-11-26 remains the reference for the other footer states. Storybook evidence: `Layout/AppLayout:FooterNavigation`. No design-review point remains open for this correction.

- Component Specification: `app-layout-specification.md`
- Gate Result: READY

The composition hierarchy, recursive label/children contract, native/ref owners, collapse state, disclosure accessibility, fixed narrow layout and verification matrix are explicit. AppLayout is READY for only this contract.

## Footer navigation extension — 2026-11-26

`Footer.Item` is ready as a Footer child that reuses the Navigation.Item native link/button behavior. Footer labels provide the accessible name and native `title`; icons remain optional. `isHidden` always omits the item. Footer Items and CollapseToggle change from inline/right to stacked/below with transform-only FLIP motion (disabled for reduced motion); the root `onCollapsedChange` reports both directions. Existing direct Footer children remain consumer-owned and are hidden while collapsed. The supplied Bodywork clipping was checked on 2026-11-26 for these states and the arrow icons. Storybook evidence: `Layout/AppLayout:FooterNavigation`. No unresolved design-review point remains for this scope.

## Footer extension — 2026-10-14

`Footer` is READY as a native footer landmark inside AppLayout's sidebar. It owns the lower divider and placement only; consumers compose their own controls and may place the already specified `CollapseToggle` there. The supplied Bodywork footer-rail reference was checked on 2026-10-14 for the divider, lower placement and inline-end toggle. No new token, interaction, accessibility, i18n or responsive decision is required: child controls retain their own semantics, names, focus behavior and keyboard contracts.

## Global icon rule follow-up — 2026-10-06

READY remains the existing component contract with ICON-001–003 consistently
applied to owned action/information glyphs. Existing internal wrappers and native
owners determine Regular/Solid; API, token mapping, focus, events and geometry stay
unchanged. Bodywork/global source checked 2026-10-06; states and findings are in the
[icon rule review](../icon-rule-review-2026-10-06.md). No new design-review gap.
