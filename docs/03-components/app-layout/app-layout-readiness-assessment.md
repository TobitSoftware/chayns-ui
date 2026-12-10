# AppLayout — Component Implementation Readiness Gate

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
