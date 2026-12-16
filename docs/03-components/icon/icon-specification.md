---
{
  "name": "Icon",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": ["Render a decorative or explicitly labelled glyph without a button surface."],
  "doNotUseWhen": ["Do not use as a replacement for a native action control or an image preview."],
  "alternatives": ["IconButton", "native image"],
  "sourceReferences": ["../button/button-specification.md", "../icon-rule-review-2026-10-06.md"],
  "checkedOn": "2026-12-09",
  "stories": ["Core/Icon:StylePreview","Core/Icon:Default", "Core/Icon:Informative", "Core/Icon:Controlled", "Core/Icon:Brands"],
  "combinations": ["Button", "IconButton", "List", "Tabs", "AppLayout"]
}
---
# Icon — Component Specification

## Confirmed scope

ICON-004 authorizes a public Core leaf component and migration of library-owned
glyph rendering throughout Core, Layout and Business. Existing ButtonIcon,
TabsIcon, AppLayoutIcon and toolbar renderers delegate to or are replaced by Icon;
there is no separate weight-rendering implementation. Consumer-supplied ReactNode
and SVG content is not reinterpreted. Existing icon names and public prop types
remain compatible. No dependency, font loading, token or size API is introduced.

The existing Bodywork-derived Regular/Solid rule and the 2026-10-06 icon review
remain the reference. The user explicitly confirmed the following API on
2026-12-09; this is not a new screenshot-derived geometry claim.

## API and native contract

`Icon` accepts `icon: IconName`, optional `interactive?: boolean` (default true),
and optional `active?: boolean`, plus compatible native span props and ref.
`IconName` preserves `fa-*`, `fab fa-*` and `ts-*` names; the existing ButtonIcon
type remains a compatible alias. `children` and `dangerouslySetInnerHTML` are
excluded because Icon owns its glyph DOM. Color and font-size are inherited;
the root has an inline-flex 1em square and line-height 1. No background, padding,
border, extra focus target or click action is introduced.

Classic icons render stable decorative wrappers for Regular (`far`) and Solid
(`fas`) so Font Awesome SVG replacement cannot invalidate the state switch.
Default icons switch on their own pointer hover/press. `active` explicitly
controls the weight when supplied: false locks Regular, true locks Solid.
Without active, `interactive={false}` locks Regular. Thus explicit active has
precedence over interactive. Brands (`fab` / `fa-brands`) and custom `ts-*`
retain the same single available glyph in either state.

Native props/events/ref target the outer span, unchanged. With no nonempty
aria-label/aria-labelledby the icon defaults to aria-hidden=true. A labelled
icon defaults to role=img instead; compatible explicit native role/aria-hidden
remain consumer-owned. Glyph children are always aria-hidden. Visible adjacent
text normally supplies the meaning; aria-label is localized by the consumer.
Informative icons use interactive=false. Icon is not keyboard focusable by
default and does not infer a button role from interactive.

## Migration and state preservation

Existing owner CSS continues controlling its entire enabled action, including
hover/press, persistent ghost state, tabs/navigation and popup triggers. Disabled
controls retain Regular; loading rotation stays on the owning control's icon.
The shared stylesheet carries the existing native/action-role control selectors;
decorative icons inside those controls do not intercept pointer hits. Explicit
active and informative locks override owner weight selectors.
Informative glyphs never change weight on hover. Layout wrappers retain their
existing dimensions and classes while sharing Icon's glyph rendering.
No native input, list, selection, popup, focus or Business responsibility changes.

Individual component styles import the shared Icon stylesheet. Business CSS
packaging preserves external package imports and only flattens relative imports.

## Accessibility, motion and acceptance

The weight switch adds no animation and is immediate with Reduced Motion.
Forced colors inherits currentColor. There are no textual translations or locale
formatting responsibilities. Existing control focus and accessible names remain.

Tests cover native span/ref forwarding, decorative/labelled semantics,
controlled Regular/Solid and informative locks, Brands/custom glyphs and SSR.
Stories record direct hover, fixed informative and controlled weights. Existing
control stories/tests preserve control-wide states and SVG-replacement behavior.
Manual screenreader, supported-font, theme/contrast and zoom checks remain
release obligations. No unresolved component-specific DESIGN REVIEW blocks
this user-confirmed bounded scope.


### Administration · READY · 2026-12-16

Explicit iconStyle wins over active and hover for a Classic glyph. Use FA7 regular, solid, light, duotone solid or sharp solid. Brands and custom glyphs keep their family. Existing labelled image or decorative semantics remain. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: StylePreview.
