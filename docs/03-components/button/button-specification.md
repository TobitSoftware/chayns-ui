---
{
  "name": "Button",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Choose one visible action; primary is the most important action in a closed action scope, outline an equivalent alternative, ghost a secondary action, and danger a destructive action."
  ],
  "doNotUseWhen": [
    "Do not use for route navigation or icon-only actions, label an action only OK, or place multiple primary actions in one closed scope."
  ],
  "alternatives": [
    "IconButton",
    "native anchor"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/Button:NoHoverLift",
    "Core/Button:Primary",
    "Core/Button:Outline",
    "Core/Button:Radii",
    "Core/Button:Ghost",
    "Core/Button:GhostToggle",
    "Core/Button:Danger",
    "Core/Button:Disabled",
    "Core/Button:Loading",
    "Core/Button:AllVariants",
    "Core/Button:LongLocalizedContent",
    "Core/Button:FormBehavior"
  ],
  "combinations": [
    "Card",
    "TextField",
    "Tooltip",
    "SplitButton"
  ]
}
---
# Button and IconButton — Component Specification

## Equal control heights — confirmed 2026-12-09

BUTTON-024 supersedes the variant-dependent dimensions below: every variant
matches its corresponding Ghost control in both height and width for identical
content and density. All text Buttons use sp-4 horizontal padding and btn-py
vertical padding. Outline paints its 1.5px border inside the control without
affecting its layout dimensions when the browser snaps borders to device pixels.
All IconButtons use the Ghost square `calc(1.1em + 2 * var(--btn-py))`, including
their borders. SplitButton keeps its joined geometry and k14 trigger padding;
The trigger uses the same inset Outline border. No fixed text-control
height is introduced; wrapping still grows naturally. This bounded correction
is READY by explicit user confirmation on 2026-12-09. No new Bodywork measurement,
token, API, motion or accessibility behavior is claimed.
Core/SplitButton:MatchingControlHeights compares every variant's control and
SplitButton wrapper dimensions with Ghost at S/M/L, enabled and disabled.

BUTTON-022 supersedes IconButton's previous ctrl-h dimensions: both square
dimensions equal `calc(1.1em + 2 * var(--btn-py))`, plus 3px for the outline
variant's existing two 1.5px borders. This matches the unchanged single-line
text Button at every density, including disabled/loading states. Multiline
text Buttons may still grow; IconButton does not measure neighboring content.
This explicit user refinement overrides the earlier Bodywork control sizing.
SplitButton's text half sets its height and the trigger stretches without
vertical padding. No native, focus, motion, icon or API contract changes.
Core/SplitButton:MatchingControlHeights records all variants and densities;
manual theme, zoom and pointer-target acceptance remain release obligations.

## Ghost has no elevation — confirmed 2026-12-09

BUTTON-023 is READY for Button, IconButton and both SplitButton halves:
Ghost never receives hover translation, hover brightness filtering or decorative
elevation shadows, regardless of `disableHoverLift`. Existing background/color
feedback, Regular/Solid switching and active press scaling remain unchanged.
The accessibility focus ring remains visible, including while hovered; it is
not an elevation shadow. Disabled/loading and Reduced Motion retain priority.
Other variants are unchanged. This supersedes variant-independent hover-lift
and IconButton hover-shadow statements below for Ghost only.

Reference: explicit user correction citing Bodywork on 2026-12-09. The live
reference URL returned HTTP 404 on that date; no new visual measurement is
claimed. Existing tokens, geometry and transitions remain unchanged.
Core/SplitButton:GhostWithoutElevation records resting/hover, paired icons,
press and keyboard-focus acceptance for all four control targets.

## Optional hover lift — confirmed 2026-12-08

READY user-confirmed extension for Button, IconButton and both SplitButton
controls: `disableHoverLift?: boolean`, default false, suppresses only the
enabled button's hover translation. Colors, paired-icon switching, filter,
shadow and transitions remain unchanged; active press scaling retains priority.
Native props/ref/events, focus, disabled/loading and Reduced Motion retain their
existing contracts. The prop is consumed, not forwarded as a DOM attribute.
No new token or motion is introduced. NoHoverLift stories and regression checks
cover all variants and both SplitButton targets. Manual accessibility release
requirements remain unchanged.

## Selection guide

Use when: Choose one visible action; primary is the most important action in a closed action scope, outline an equivalent alternative, ghost a secondary action, and danger a destructive action.

Do not use when: Do not use for route navigation or icon-only actions, label an action only OK, or place multiple primary actions in one closed scope.

Alternatives: IconButton, native anchor.

## Metadata — Required

- Component Name: Button and IconButton
- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Owner / Responsible Area: chayns UI Core
- Design Reference: chayns Design System “Buttons & Aktionen”, inspected 2026-08-21
- Relevant Decision IDs: CORE-001–007, BUTTON-001–006, BUTTON-008–013, ICON-001–003, A11Y-001–007, DENSITY-001–005, PLATFORM-001–003, DIST-012–013
- Foundation Dependencies: token catalogue Milestone 1 transfer, density matrix, typography, motion, accessibility, generated `@chayns-ui/tokens` subset
- Related Components: future Link (navigation; not part of this milestone)
- Last Reviewed: 2026-08-21

## Purpose — Required

Button triggers a generic user action with a visible text label. IconButton triggers a compact action represented by a familiar icon while retaining a programmatic accessible name. Both provide presentation, native interaction and generic accessibility only; they do not own business logic, navigation, async work or application state.

## Use When — Required

Use Button for actions whose label can be visible. Use IconButton only in a familiar compact action context such as a toolbar or list row and only with a localized accessible name. Select the variant from the semantic action hierarchy; one semantic action scope has at most one Primary action.

## Do Not Use When — Required

Do not use either component for navigation; use a native link/future Link. Do not use IconButton when the icon is ambiguous without visible text. Do not use Button as a toggle, selected control, menu, split button or local size control.

## Related Components and Selection Boundaries — Conditional

Button is an action, never an anchor. IconButton is not a compressed text Button and has a square/circular visual contract. Split Button, Segmented Control and Link are separate future specifications.

## Anatomy — Conditional

- Button root: one native `<button>` and no wrapper.
- Button content: required consumer content; it must provide a non-empty visible label.
- Button icon: optional leading FontAwesome-Classic icon identified by one `fa-*` name. The component renders its Regular and Solid weights decoratively.
- IconButton root: one native `<button>` and no external wrapper.
- IconButton icon: required FontAwesome-Classic icon identified by one `fa-*` name. The component renders its Regular weight at rest and Solid weight on hover/active inside an `aria-hidden` internal span.

Milestone 1 supports interactive FontAwesome-Classic icons with an available Regular/Solid pair. Single-weight, Brand and Custom icons are outside this contract.

## Semantic Contract — Conditional

Both roots are native buttons. `aria-disabled` never replaces native `disabled`. Button obtains its accessible name from required visible content unless the consumer uses a compatible native naming prop. IconButton requires exactly one of non-empty `aria-label` or `aria-labelledby` at the TypeScript contract level. Internal icon wrappers are decorative, cannot add duplicate accessible names and
do not intercept pointer hits; native controls own activation even after SVG replacement.

## Variants — Required

- `primary`: the single highest-emphasis action in its semantic action scope.
- `outline`: an equal/secondary alternative next to the primary action.
- `ghost`: a tertiary, minimally emphasized action.
- `danger`: a destructive action, including reversible destructive actions under the repository decision.

`variant` is required and has no default. No other variant exists in Milestone 1.

## Local Size Variants — Conditional

None. Button and IconButton have no S/M/L prop. Global S/M/L density controls their geometry through resolved tokens.

## States — Conditional

- default: variant presentation and native availability.
- hover: pointer-only visual feedback; never the only access to meaning.
- active: native press state plus evidenced scale feedback that overrides hover; Primary also uses `--accent-active`.
- focus-visible: softened-accent focus ring drawn as a `box-shadow` using `--focus-ring-size` and `rgba(var(--focus-ring-rgb), var(--focus-ring-alpha-strong))`. This matches the DesignSystem reference (accent ring with reduced opacity so the ring stands off the button surface). Primary composes the ring with its resting `--shadow-btn` elevation. Forced-colors mode falls back to a solid `ButtonText` outline.
- disabled: native `disabled`, no focus or activation. Primary and Danger use disabled background/foreground; Outline uses surface, disabled foreground and disabled border; Ghost stays transparent with disabled foreground. Hover/active styling does not apply.

Loading is an explicit state: the native button is disabled, `aria-busy="true"` is set, a spinner is shown and the label remains visible. There is no selected, toggled, read-only, error or success state.

## State Priority and Combination Matrix — Conditional

`disabled` has highest priority and suppresses hover/active behavior. `focus-visible` can coexist with default, hover or active while enabled. `active` overrides the applicable enabled default/hover color where specified. Solid Classic icons appear for enabled Button and IconButton hover/active states; disabled always shows Regular. Brands icons remain unchanged because they do not use Classic weight classes.

## Public API Contract — Required

```ts
type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger';
type ButtonRadius = 'pill' | 'md' | 'sm';
type ButtonIcon = `fa-${string}` | `fab fa-${string}`;

interface ButtonProps extends Omit<React.ComponentPropsWithRef<'button'>, 'children'> {
  variant: ButtonVariant;
  radius?: ButtonRadius;
  children: React.ReactNode;
  icon?: ButtonIcon;
}

type IconButtonAccessibleName =
  | { 'aria-label': string; 'aria-labelledby'?: never }
  | { 'aria-label'?: never; 'aria-labelledby': string };

type IconButtonProps = Omit<
  React.ComponentPropsWithRef<'button'>,
  'children' | 'aria-label' | 'aria-labelledby'
> &
  IconButtonAccessibleName & {
    variant: ButtonVariant;
    icon: ButtonIcon;
  };
```

Compatible native props, `data-*`, `aria-*`, handlers and `className` are forwarded. `type` defaults to `button`; explicit `submit` and `reset` are preserved. React 19 ref-as-prop targets the native button. `loading` is the only component state prop; no `as`, `asChild`, `size`, `selected`, `pressed`, navigation or style-variant escape prop exists.

## Native Props and DOM Contract — Conditional

Each component emits exactly one native root button. Button adds only its documented decorative icon span when `icon` is present. IconButton has one documented decorative icon span inside its root. A Classic `fa-*` icon span contains the internally weighted Regular and Solid FontAwesome elements. A Brands `fab fa-*` icon is rendered once without adding `far` or `fas`, because Brands icons do not use the Classic weight transfer. The ref is stable and targets `HTMLButtonElement`. Native form behavior, name/value, autofocus, event and ARIA props remain browser/React behavior.

## Composition — Required

Button composes required consumer `children` as its meaningful visible label and accepts an optional leading `icon`. IconButton does not accept children and requires `icon`. Consumers provide a Classic `fa-*` icon name or a Brands `fab fa-*` icon name; both components own the decorative markup and Classic Regular/Solid state transfer. Neither exposes subcomponents or Context.

## Context Dependencies — Required

No React Context dependency. Resolved CSS custom properties arrive through normal CSS inheritance from the host/theme environment.

## State Ownership — Required

BUTTON-018 (2026-12-03) exposes the documented radius scale on Button across all four variants and states. The named public values are ButtonRadii. Select MD for compact form/dialog contexts and SM for table/toolbar actions. Padding, keyboard operation and the native focus target follow the existing contract.

No React state. Hover, active, focus and disabled are native/CSS states. Business/application code owns action results and availability.

## Design Tokens — Conditional

Shared: `--fs-body`, `--sp-2`, `--btn-py`, `--focus-ring-size`, `--focus-ring-rgb`, semantic variant colors and disabled roles. Button uses `--btn-px`; Ghost uses `--sp-4`; IconButton derives its square dimensions from the single-line Button height under BUTTON-022. Primary uses `--shadow-btn` and `--shadow-btn-hover`. Outline border width `1.5px`, Button radius `pill` (default, 999px), `md` (10px), `sm` (6px), IconButton `50%`, weight `500`, line-height `1.1`, Button active scale `.97`, IconButton active scale `.9` and a `1em` icon box are confirmed component property evidence.

## Density Contract — Conditional

All internal spacing, text size and control geometry resolve through global `--sf` at S/M/L. Radius, border width, color, focus, shadows and active transform are density-independent. M is supplied by the token baseline default.

## Color and Theme Contract — Conditional

Core consumes only resolved variables and has no theme logic. Supported reference selectors are light, dark, high contrast and color deficiency. Primary uses accent/on-accent; Outline uses surface/accent; Ghost uses transparent/text-2; Danger uses danger background/foreground. Calibrated reference Danger values and all tested pairs must meet normal-text contrast. Forced Colors uses platform system colors without changing semantics.

## Typography Contract — Conditional

Use inherited font family, `--fs-body`, weight `500`, line-height `1.1` and inherited letter spacing. Core loads no font. Labels wrap instead of shrinking or truncating and remain usable with localized/Unicode text and text-spacing overrides.

## Accessibility Contract — Required

Native role, state and activation are preserved. Every Button has a visible non-empty label; every IconButton has a localized programmatic name. Disabled controls are removed from sequential focus and cannot activate. Focus is visible in all supported modes and Forced Colors. Meaning is not color-only: text labels/name and icon shape communicate purpose; variant color communicates emphasis but never replaces wording. Minimum targets exceed 24×24 CSS px at S/M/L. Components support 200% zoom, reflow, text spacing and long content without loss of function.

## Keyboard Contract — Conditional

Native button behavior only: Tab/Shift+Tab moves focus in document order; Space and Enter activate enabled controls according to browser semantics; disabled controls are skipped and do not activate. No custom key handler is added.

## Focus Contract — Conditional

No programmatic focus or restoration. The native button receives focus. `:focus-visible` renders the specified ring; `:focus:not(:focus-visible)` gets no custom ring. Consumer `className` must not remove the required focus indicator.

## Motion Contract — Required

User-confirmed Bodywork motion correction, rechecked 2026-12-03 (BUTTON-019).
Button follows `#motion` / `.btn-anim`: enabled hover lifts `-1px` and applies
`brightness(1.06)`; press resets vertical translation and uses `scale(.97)`.
Transitions are `transform`, `box-shadow` and `filter`, each using `--dur-micro` and `--ease-enter`.
Existing variant colors and native disabled/loading behavior are retained.

IconButton follows its separate `.icon-btn` / `.tr` evidence: hover lifts `-2px`
with `0 7px 16px -6px rgba(var(--accent-rgb),.55)` shadow, press resets translation
and uses `scale(.9)`. Existing `.tr` transitions remain: transform, background, color, border-color, box-shadow and filter all use `--dur-micro` and `--ease-enter`. These literal shadow values and
non-transform transitions are checked Bodywork property evidence, not new tokens.
Press rules take precedence over simultaneous hover for both components. Focus-visible
rings retain priority over hover shadows so pointer hover cannot hide keyboard focus.

Reduced Motion disables transitions, hover lift and press scaling while retaining
immediate color/icon/shadow feedback. Loading keeps its existing Reduced Motion
spinner treatment. Glyphs switch Regular/Solid at rest/hover or press; disabled
controls stay Regular and do not brighten or move. Storybook evidence:
`Core/Button:Primary`, `Outline`, `Ghost`, `Danger`, `Disabled`; `Core/IconButton:Attachment`,
`Highlighted`, `Disabled`, `AllVariants`. Verify real pointer hover/press/release,
keyboard activation, disabled and Reduced Motion in Chromium and WebKit.
No unresolved design review applies to this scoped correction.

## Internationalization and Content Contract — Conditional

Consumers provide already resolved visible labels and accessible names. Core knows no textstring IDs and creates no natural-language text. Labels and accessible names are localizable. No locale, region, currency, timezone or RTL requirement is inferred. Logical CSS is used; RTL support is not claimed.

## Responsive and Layout Behavior — Conditional

Button is inline-flex, has no external margin, can wrap its label, and does not set a consumer width. It respects constrained containers and `max-inline-size: 100%`. IconButton keeps square geometry and does not shrink below `--ctrl-h`.

## Container Interaction — Conditional

The container owns placement, action-scope relationships, gaps and external margins. Components expose `className` only for documented native-compatible composition; consumers must not override semantic states or required accessibility styling.

## Loading and Async Contract — Required

`loading` is controlled by the consumer. While true, Button preserves its label, renders a Regular spinner, sets `aria-busy="true"` and applies native `disabled`. Reduced Motion disables spinner rotation while retaining the loading semantics.

## Error Contract — Conditional

Not applicable. These controls do not validate input or present errors.

## Performance Characteristics — Conditional

Stateless function components with deterministic markup, no effects, IDs, DOM reads or browser globals. Import and server render must succeed without a DOM.

## Dependencies — Required

Core peer: React `>=19.2 <20`. Runtime dependencies: none. CSS dependency: consumer explicitly loads resolved token CSS and Core Button or aggregate CSS. No icon-library runtime is bundled. The host supplies FontAwesome Classic and Brands; consumers pass a paired Classic `fa-*` name or a Brands `fab fa-*` name while Core owns the Classic Regular/Solid classes.

## Non-Goals — Required

Navigation, toggle/selected state, local sizing, polymorphism, tooltip, menu, split button, bundled icon-library runtime, Single-Weight-/Brand-/Custom-Icons, business logic, theme resolution and margins.

## Escape Hatches and Overrides — Required

Native props and `className` are the only general escape hatches. There is no variant token override API. Consumer CSS must not remove focus, enabled/disabled distinctions, target size or accessible content.

## Examples — Recommended

Canonical: `<Button variant="primary" icon="fa-plus">Erstellen</Button>`. Icon-only: `<IconButton variant="ghost" icon="fa-paperclip" aria-label="Anhang hinzufügen" />`.

## Do / Don't — Recommended

Do begin visible labels with a clear verb, keep one Primary per semantic scope and label IconButton explicitly. Do not label an action only “OK”, use a button for navigation, or place an ambiguous icon without visible text.

## Test Contract — Required

Unit tests cover native role/name, required variant rendering, default/explicit type, native prop/event/data/ARIA forwarding, ref target, disabled suppression, class merging, all variants, optional Button icon, required IconButton icon and internally generated Regular/Solid states. Type fixtures reject missing/invalid variants, invalid icon names, missing Button content, missing IconButton icon/name, both name forms together, children on IconButton and unsupported APIs. SSR render/import is tested. Stories cover the four DesignSystem Button examples, both documented IconButton backgrounds, disabled state, form use and long localized content. Axe errors fail. Manual verification covers keyboard, accessibility tree/screenreader, focus, Forced Colors, contrast, 200% zoom/reflow, text spacing, pointer targets and Reduced Motion.

## Visual Verification Contract — Conditional

Canonical Chromium screenshots cover four variants and both documented IconButton backgrounds across light/dark, S/M/L, high contrast and color deficiency; enabled default/hover/active/focus-visible/disabled states; long text; constrained width and internal Regular/Solid transfer. CI uses pinned Chromium and does not assert host font loading.

## AI Usage Contract — Required

### Use when

Use Button for a generic text-labelled action and IconButton for a familiar compact icon action with an explicit localized accessible name.

### Do not use when

Do not use for navigation, selection/toggle, menus, split actions or business-specific behavior.

### Required context

The semantic action hierarchy, whether the action is destructive, the resolved label/name and container-owned placement must be known.

### Forbidden assumptions

Do not infer a default variant, local size, tooltip, icon library, navigation target, action scope or translated text. Pass `loading` only when the owning action is running.

### Related decisions

BUTTON-001–006, BUTTON-008–013, ICON-001–003, CORE-004–007, A11Y-001–007, DENSITY-001–005.

## Open Decisions — Required

No component-relevant open decisions. OPEN-008–011 and OPEN-016–022 are not dependencies of this stateless, text-consuming native action control.

## Readiness Assessment — Required

- Design Rules Complete: yes
- Foundation Dependencies Complete: yes
- API Contract Complete: yes
- Semantic Contract Complete: yes
- Accessibility Contract Complete: yes
- Keyboard Contract Complete: yes
- State Matrix Complete: yes
- Density Contract Complete: yes
- Motion Contract Complete: yes
- Internationalization Contract Complete: yes
- Test Contract Complete: yes
- Visual Verification Contract Complete: yes
- Open Implementation Blockers: 0
- Specification Status: READY FOR IMPLEMENTATION

## Specification Change Rules — Required

Any new variant, state, icon contract, local size, polymorphism, DOM wrapper, context, motion, text ownership, loading behavior, token mapping or semantic behavior requires a documented specification/decision update, a new readiness assessment and matching public/type/behavior/a11y/visual tests before implementation.

## Foundation audit — 2026-10-06

Danger text uses `--on-danger` on `--danger-bg`, including hover/active backgrounds.
The light-mode foreground resolves to the existing darker danger token to meet
WCAG 2.2 AA. This accessibility correction takes precedence over Bodywork’s original
low-contrast foreground. Comma-separated RGB input tokens use compatible comma alpha
notation in button shadows; mixing comma channels with slash alpha invalidated the
whole shadow, including the primary focus ring. Storybook checks keyboard focus.
# Controlled ghost toggle — confirmed 2026-12-08

READY extension for Button and IconButton: optional `isActive?: boolean` is
supported with `variant="ghost"` only; other variants reject a supplied value.
Omitted preserves native aria-pressed forwarding and existing momentary action
behavior. Supplied false/true makes a controlled toggle: the component owns
`aria-pressed` with that value, overriding any consumer aria-pressed; onClick
remains native and the consumer updates isActive. No internal toggle state.
The label remains consumer-owned and should remain stable across toggle states.

Active ghost uses the existing surface-alt background and accent text, plus
Solid instead of Regular for paired Classic icons. This persists at rest and
does not force :active transforms or shadows. Disabled/loading retain native
disabled behavior and disabled colors, while aria-pressed retains the controlled
value; loading retains its spinner. Focus rings and native keyboard semantics
are unchanged. Reduced Motion follows existing shared button rules.

Reference: existing checked Bodywork ghost state tokens and paired icons, plus
explicit user approval on 2026-12-08 of the persistent state API for both buttons.
This is a repository-confirmed extension, not a new screenshot-derived state.
Storybook GhostToggle examples, unit/type checks and existing state stories
provide automated evidence; manual screenreader/theme/zoom acceptance remains
required. No unresolved DESIGN REVIEW point blocks this scope.

## Cursor (CORE-019)

Enabled Button and IconButton controls show a pointer over the full control. Disabled and loading controls retain the not-allowed cursor. General host button rules must not mask this feedback.

The original rounded hit area must stay clickable during hover lift and press scaling. A transparent pseudo-element compensates the movement using the same motion tokens. This adds no visible surface or extra focus target. Check the right edge in NoHoverLift and the lower edge in Outline with a stationary pointer. Reduced motion needs no compensation.
