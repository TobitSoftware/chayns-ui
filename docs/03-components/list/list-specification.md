---
{
  "name": "List",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show many comparable entries in a vertical sequence, with an optional avatar and compact preview, or sender, subject and two-line preview; navigation and separate trailing actions retain native semantics."
  ],
  "doNotUseWhen": [
    "Do not use for tabular multi-property records, disclosure or standalone content that belongs on a Card surface."
  ],
  "alternatives": [
    "Accordion",
    "native table",
    "Card"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-09",
  "stories": [
    "Core/List:ResponsiveActions",
    "Core/List:NarrowActions",
    "Core/List:Default",
    "Core/List:WindowedRows",
    "Core/List:Active",
    "Core/List:ActiveDark",
    "Core/List:ThreeLine",
    "Core/List:ThreeLineConstrained",
    "Core/List:ThreeLineHoverActions",
    "Core/List:PopupActions"
  ],
  "combinations": [
    "Avatar",
    "Badge",
    "IconButton"
  ]
}
---
# List — Component Specification

## Active background — confirmed 2026-12-09

LIST-014 authorizes optional `List.Item active?: boolean`, default false, for
both appearances. Item consumes the prop without forwarding it to the native li.
The row background is `var(--accent-201)` while active, taking precedence over
hover, focus-within, open hover-action popups and the existing aria-current
background. The action viewport and action row inherit that same background;
the icon buttons remain transparent. Inactive rows retain their existing styles.
The active surface stays light in both themes. Built-in row text uses `--text`
in light mode and `--on-accent` in dark mode to keep that text readable.
This explicit user decision refines the checked Bodywork treatment; it changes
no geometry, typography, motion, keyboard behavior or focus ownership.

`active` is a controlled visual highlight, not an inferred selection model.
Native list semantics and consumer-provided aria-current on Item or Action
remain unchanged; no aria-selected, aria-pressed or extra focus stop is generated.
Core/List:Active covers both appearances, hover/focus precedence and inherited
overlay colors. Unit/type cases cover defaults, updates and native prop handling.
Manual screenreader, theme/contrast and zoom acceptance remain release obligations.

## Three-line extension — confirmed 2026-12-08

Source checked: Bodywork `#karten`, index.html “Karten & Listen /
Dreizeilig” and `tobit-ds.css` `.list-item*` rules, retrieved 2026-12-08.
Checked examples: current Thomas Dahm with attachment/time/status and Thea Mau
without status. Native chayns UI Action semantics replace Bodywork's focusable
div; existing compact List behavior is unchanged.

User confirmed `List.Item appearance="three-line"` (default `default`), with
exported `ListItemAppearance`, `ListItemAppearances.Default/ThreeLine` and
`LIST_ITEM_APPEARANCES`. Appearance is consumed on the li, not forwarded as a
native attribute. Existing native li props/ref remain unchanged.

`List.Item.Body` additionally accepts optional already-localized, noninteractive
ReactNode slots `sender`, `info` and `status`. These are consumed, not
forwarded as native attributes. Body owns their positioning:
sender upper left, info upper right, existing Title second row left, status
second row right, existing Description below across the full text width.
The slots do not introduce new public Compound Parts or Context state.
Body retains its native span/ref/compatible props and existing children contract.
Use existing `List.Item.Status label="…"` in status; a consumer-supplied time
and informative accessible icon can compose info. No automatic formatting,
attachment semantics, generated labels or translations.

Three-line layout matches Bodywork: top-aligned avatar and content, k12 gap,
k12/k8 action padding, 10px radius, no border/shadow. Static rows receive the
same geometry on the li; interactive rows keep padding on the Action.
Existing default Avatar within Leading is scoped to --avatar square and fs-body.
Body line-height 1.4, vertical k2 gap and horizontal k4 gap. Sender fs-caption /
500 / text, title fs-meta / 500 / text, info fs-caption with k6 gap and
informative icons fs-micro / text-3. Sender/title ellipsize on one line.
Description uses fs-caption, regular weight and two-line WebKit clamp;
long words wrap within available width. The full text remains in the DOM and
accessible name, without extra tooltip/focus or live region. Slots are static;
interactive trailing controls still stay outside Action.

User explicitly confirms text-3 instead of Bodywork muted for info/preview,
to avoid the known small-text Light Mode contrast failure. This is the only
intentional color deviation. Native aria-current="true" on Item or Action
provides current-state meaning and surface-alt background; hover uses hover,
disabled Action does not get hover. No aria-selected/listbox/selection API is
introduced. Existing Action focus/native keyboard/events remain; reduced motion
removes the micro background transition on the three-line row. The row owns
this transition because it owns the hover/current background. No new animation
or density API.

Acceptance: ThreeLine composes current/link and button rows, labeled status,
informative attachment, time and a sibling trailing action. ThreeLineConstrained
checks single-line sender/title, two-line preview, clamping, 320px reflow,
native focus and no nested interactive controls. Verify default styling is
unchanged, slots/native props/ref do not leak, enum/literal compatibility and
Action callbacks. Browser stories cover tokens, geometry and automated
accessibility; manual screenreader, focus, density, Light/Dark and zoom review
remain release evidence. No unresolved design-review point blocks this scope.

## Hover actions — confirmed 2026-12-08

READY extension confirmed by the user from the supplied inbox screenshot and
the existing MessageBubble action contract. `List.Item.hoverActions` accepts
readonly actions `{ id, icon, onClick, title }`; `ListItemHoverAction` is exported.
Ids must be unique and nonempty; titles are localized, nonempty accessible names
and Tooltip content. Icons use the existing ButtonIcon contract.

Item owns the action container as a sibling of its children, never inside
Action or Body. It overlays the first text line at block-start k12 and inline-end
k8 for three-line (k16 for default), without reserving layout space. Metadata
and, if needed, sender are covered, not removed from the accessible name.
The overlay inherits the current Item background color through its clipping
viewport, including hover/current states and consumer backgrounds. This
user-confirmed correction (2026-12-08) is READY and replaces explicit hover
and surface-alt colors on the overlay only. The viewport is hidden while
actions are inactive so it never covers resting content.
A clipping viewport prevents the translated icons from creating page
overflow; focus-ring padding preserves the icons' end alignment and focus ring.
The overlay is constrained to the row's padded width; excess actions scroll
horizontally without a visible scrollbar rather than widening the row or
wrapping over the subject. Keyboard focus scrolls each action into view.

The MessageBubble appearance applies: caption-size ghost IconButtons, automatic
inline/block size, sp-3 gap, transparent buttons, no lift/shadow, Regular to Solid
and accent on hover/active. Reveal on row pointer hover and focus-within uses
k16 inline translation plus opacity, dur-micro/ease-enter; Reduced Motion
removes the transition. Buttons retain native Tab order even when visually
hidden, so focusing an action reveals it without adding a noninteractive root
Tab stop. The pointer cannot activate invisible actions. Row background remains
stable when moving from Action onto the overlay. Each Tooltip is accessible
using the existing focus/hover/Escape contract. Native Item events are unchanged;
action clicks do not activate the sibling Action.

ThreeLineHoverActions records narrow-width overlay, keyboard, click separation
and icon geometry evidence. Reduced Motion follows the explicit CSS override.
Existing stories remain unchanged.
Manual screenreader and theme/zoom acceptance remain required before release.
No new business behavior, selection model or icon command is inferred.

## Selection guide

### Hover-action popup extension — confirmed 2026-12-08

READY for the user-confirmed optional `popup: ({ close }) => ReactNode` action
API. The complete shared popup, focus, native event composition, portal,
dismissal, Tooltip and visibility contract is normative in
`../message-bubble/message-bubble-specification.md` under “Hover-action popup
extension”. Plain actions still require onClick. An action with popup may omit
onClick; supplied onClick runs first and preventDefault cancels popup toggling.
Popup content remains outside the primary native Action in both DOM and
interaction ownership. Native Item handlers still forward normally.

Use when: Show many comparable entries in a vertical sequence, using compact rows or sender, subject and two-line previews; navigation and separate trailing actions retain native semantics.

Do not use when: Do not use for tabular multi-property records, disclosure or standalone content that belongs on a Card surface.

Alternatives: Accordion, native table, Card.

## Metadata

- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Design Reference: Bodywork compact list-row treatment, retrieved 2026-09-17; three-line list-item treatment, retrieved 2026-12-08
- Relevant Decisions: CORE-010–012, LIST-006–011, A11Y-001–007, DIST-015

## Purpose and boundary

List presents a vertical collection of related rows. `List.Item` is only valid below List. Its parts encode row anatomy and keep a primary interaction separate from trailing controls: `Action`, `Leading`, `Body`, `Title`, `Description`, `Trailing` and `Status`. List is not a table, selection model or disclosure control.

## Public API and native-prop ownership

| Part | Rendered element / ref | Ownership |
| --- | --- | --- |
| `List` | `<ul>` / `HTMLUListElement` | all compatible ul props, including `id`, `className`, `data-*`, `aria-*` |
| `List.Item` | `<li>` / `HTMLLIElement` | all compatible li props; row structural owner |
| `List.Item.Action` | `<a>` when `href`, otherwise `<button type="button">` / matching native ref | compatible anchor/button props; sole row interaction owner |
| `Leading`, `Body`, `Title`, `Description`, `Trailing` | `<span>` / native span ref | compatible span props, documented placement and consumer children |
| `Status` | `<span>` with decorative dot plus visually hidden label / native span ref | required semantic `label`; neutral, non-chat-specific status indicator |

`Action` fixes `type="button"` for buttons. Anchor `href` selects anchor rendering; an action has no generic root-props bag. `List.Item` owns the `li`, so `Action` and `Trailing` remain siblings. Native Action events are forwarded unchanged. Every non-root part rejects use outside its documented parent with a clear development error.

## DOM, interaction and visual contract

List emits `<ul>`, Item emits `<li>`. Item Context validates parts and records no mutable state. An Action emits one native anchor or button. Leading and Body are inside Action when Action is used; without Action consumers may compose static parts directly. Trailing is always a sibling of Action. Status is placed in Leading or Trailing, or the documented three-line Body status slot, by consumer composition and pairs its visible dot with a visually hidden localised label.

For the default compact appearance, Bodywork supplies surface, border, `--k12`/`--k16` spacing, `--fs-body` title and `--fs-meta` description treatment. The three-line extension above specifies its own verified geometry and text roles. Interactive Action gets native hover, focus and disabled states. It never contains a trailing interactive element. No local density prop, external margin, Context state or artificial public visual subparts exist.

## Accessibility and keyboard

Native list, list-item, anchor and button semantics remain authoritative. Tab traverses Action and any separate Trailing control; Enter activates links/buttons and Space activates buttons. Disabled Action buttons are natively inactive. Status is not colour-only because `label` is required. The standard row preview follows Bodywork: title and description remain one line and use ellipsis when the available width is insufficient. The full localized value remains available through the surrounding accessible name or the consumer's detail view. Tests cover DOM nesting, all native-prop targets and refs, Action link/button semantics, event forwarding, Status labelling and invalid compound placement.

## Migration

`ListItem` is removed in the pre-stable minor release. Replace data-style props with explicit composition:

```tsx
// Before
<ListItem href="/messages" title="Eva" subtitle="Neue Nachricht" unread unreadLabel="Ungelesen" />

// After
<List.Item>
  <List.Item.Action href="/messages">
    <List.Item.Body>
      <List.Item.Title>Eva</List.Item.Title>
      <List.Item.Description>Neue Nachricht</List.Item.Description>
    </List.Item.Body>
  </List.Item.Action>
  <List.Item.Trailing><List.Item.Status label="Ungelesen" /></List.Item.Trailing>
</List.Item>
```

## AI usage contract

Use public parts only below their documented parent. Place native list props on List, li props on Item and native interactive props on Action. Do not import removed `ListItem`, nest controls in Action, or create arbitrary internal-part trees.

## Windowed application lists

The windowing library stays in the application. The List and List.Item adapters
preserve native ul/li semantics, the measurement ref, styles, data attributes,
absolute aria-posinset and aria-setsize. The WindowedRows story shows a mounted
slice. On 2026-12-16 the usage example with react-virtuoso 4.18.11 was checked
in Chromium and WebKit with 5,000 links. Forward and backward keyboard navigation
crossed the window boundary and scrolling to the end exposed position 5,000.
This does not cover filtering or unmounting an independently focused row.


### LIST-015 · READY · 2026-12-22

Use ListItemAppearances.Responsive with existing Leading, Body, Title, Description and Trailing slots directly below the static Item. No primary Action or hoverActions. Keep the native li and refs, wrap text anywhere, use existing Action k12/k16 padding, k12 gap and centered alignment. Trailing owns k8 gap without extra padding. At 320px or less place trailing controls on a second end-aligned line. Never reorder DOM, nest buttons, force height or remount controls on resize. Native tab order, menu Escape, switch Space and visible focus stay with children. Keep keys stable during busy updates. Virtualization and dynamic measurement stay with the host. No added motion.

[Bodywork reference](https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo) checked on 2026-12-22 for package and usage states. Apply the existing component tokens and the confirmed settings decision for states outside that reference. Storybook evidence: ResponsiveActions, NarrowActions. No unresolved design review for this scope.


## LIST-022 · READY · 2026-12-22

Core/List NarrowTitles. Responsive only. Keep k16 margins and k12 spacing. At up to 320px allow Leading its own line when text needs room. Prefer language-based hyphenation, anywhere as final fallback including amounts. Test 255px rows, zoom and localized content.

User-confirmed extension to the existing Bodywork mapping. DesignSystem returned HTTP 404. No pending design review, new motion or change to other native prop/ref contracts.

## LIST-023 · Trennlinien

Zwischen den direkten, nicht per `hidden` ausgeblendeten Einträgen einer
List verläuft eine Linie über die volle Zeilenbreite mit
`1px solid var(--border-soft)`. Jeder Eintrag nach dem ersten zeichnet
die Linie an seiner Block-Start-Kante. Die Linie ist dekorativ und belegt
keinen Platz. Sie gilt für alle Darstellungen und folgt dem Theme.
