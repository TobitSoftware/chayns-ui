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
    "https://tappqa.tobit.com/Bodywork/DesignSystem/"
  ],
  "checkedOn": "2026-12-08",
  "stories": [
    "Core/List:Default",
    "Core/List:ThreeLine",
    "Core/List:ThreeLineConstrained"
  ],
  "combinations": [
    "Avatar",
    "Badge",
    "IconButton"
  ]
}
---
# List — Component Specification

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

## Selection guide

Use when: Show many comparable entries in a vertical sequence, using compact rows or sender, subject and two-line previews; navigation and separate trailing actions retain native semantics.

Do not use when: Do not use for tabular multi-property records, disclosure or standalone content that belongs on a Card surface.

Alternatives: Accordion, native table, Card.

## Metadata

- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Design Reference: Bodywork compact list-row treatment, retrieved 2026-09-17; three-line list-item treatment, retrieved 2026-12-08
- Relevant Decisions: CORE-010–012, LIST-006–010, A11Y-001–007, DIST-015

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
