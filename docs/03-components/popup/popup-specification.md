---
{
  "name": "Popup",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show a non-modal contextual surface at a trigger."
  ],
  "doNotUseWhen": [
    "Do not use as a modal decision or automatically assign menu semantics."
  ],
  "alternatives": [
    "Tooltip",
    "modal dialog (not implemented)"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo",
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-29",
  "stories": [
    "Core/Popup:ActionList",
    "Core/Popup:KeyboardNavigation",
    "Core/Popup:BaseComposition",
    "Core/Popup:LongLocalizedItems",
    "Core/Popup:AccountPanel",
    "Core/Popup:ResponsiveAccount",
    "Core/Popup:RightAligned",
    "Core/Popup:SafeArea"
  ],
  "combinations": [
    "PopupList",
    "Button",
    "Card"
  ]
}
---
# Popup — Component Specification

## Selection guide

Use when: Show a non-modal contextual surface at a trigger.

Do not use when: Do not use as a modal decision or automatically assign menu semantics.

Alternatives: Tooltip, modal dialog (not implemented).

## Metadata

- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Relevant Decisions: CORE-010–012, POPUP-005–008, A11Y-001–007

## Contract

Popup is a controlled or uncontrolled non-modal overlay. `Popup.Trigger` owns native button props and renders a native `button`; `Popup.Content` owns native div props and renders the portalled surface. Both are valid only below Popup. Popup exposes `alignment`, `open`, `defaultOpen`, `onOpenChange`, `closeOnEscape` and `closeOnOutsidePress`. Its root has no DOM node or ref.

Trigger fixes `type="button"`, `aria-expanded` and `aria-controls`; Content owns its id and position. Trigger click first calls the consumer handler, then toggles unless cancelled. By default Content gets no implicit role and never moves focus. Escape and a programmatic close restore focus to Trigger; outside press and Tab close without restoration. The generic surface uses the ThemeScope portal target with a body fallback. It starts 4px below the trigger, flips and clamps to the viewport, and uses `--z-popover`.

PopupList is the menu-specific composition: it owns `role="menu"`, focuses its first menu item on open, closes after menu activation with focus restoration, wraps Arrow keys and supports Home/End. Tab closes with normal flow. Generic Popup never supplies menu ARIA.

## Native prop map and verification

| Part | Element / ref | Props |
| --- | --- | --- |
| Trigger | `<button>` / HTMLButtonElement | compatible button props except `type`, expanded/control ARIA and interaction collisions |
| Content | `<div>` / HTMLDivElement | compatible div props except owned `id`/positioning |
| PopupList item | `<button role="menuitem">` | documented icon/text/action contract |

Tests cover forwarding, handler cancellation, controlled state, dismissal/focus rules, placement and invalid compound placement. The menu keyboard matrix is tested separately from generic Popup.

## Foundation audit — 2026-10-06

Generic Popup content does not acquire menu semantics or focus menu items.
PopupList owns its menu and initial item focus; menuitems use roving keyboard
navigation and stay outside the ordinary Tab sequence. The composed trigger runs
its child click handler first, then the wrapper handler, then toggles; preventDefault
stops subsequent steps. Child and public refs retain their lifecycle. Surfaces
reposition on scroll, resize and geometry changes and clamp to the viewport.
Menu-action dismissal only applies to the owning surface and honors cancellation.

## Interactive content · 2026-12-15 · POPUP-009

Expose the existing HoverAction mode via optional `interactiveContent` on
Popup (default false). Trigger owns aria-haspopup="dialog" in this mode.
Content owns role="dialog", tabIndex=-1 and nonmodal semantics. Supply a
localized aria-label or aria-labelledby on Content. Missing names are errors.
The existing div, portal, refs, native event order, scale, surface, shadow,
viewport positioning and dismissal switches remain unchanged. No new variant
of PopupList, menu keyboard behavior or visual arrow is introduced.

Opening focuses the first enabled, visible tabbable descendant, including a
disclosure summary, falling back to Content. Tab and Shift+Tab move freely
between controls. Leaving the surface closes without redirecting focus.
Escape closes and restores trigger focus unless cancelled or disabled.
A controlled programmatic close while focus is inside restores focus.
Outside presses preserve the pointer destination. Activating a disclosure
or another nested control does not close the surface. The consumer controls
closure on a final action. Native horizontal rules separate content groups.

AccountPanel exercises two disclosures, usage, separators and an action.
Check keyboard opening, both Tab directions, escape, fallback, controlled
close, localized naming and narrow viewports. No additional motion.

## Responsive account sections · POPUP-010/011 · 2026-12-16

Only inside interactive Popup.Content, Popup.Submenu takes a label (noninteractive
button content) and children (free controls). The native button receives compatible
props and ref, owns type, aria-expanded and aria-controls. The panel is a labelled
group. One section per dialog can be expanded. No recursive levels. Consumers
own selection, checked states, localization and final close. Native click handlers
run first and can cancel the toggle. Disabled rows cannot expand.

A fine hover pointer opens without focus transfer on the roomier side if the
existing Popup minimum width and gap fit. Bridge the pointer gap, keep the panel
within the viewport and reevaluate on scroll and resize. Touch and narrow layouts
use inline disclosure. Click, Space and Enter toggle. Preserve DOM Tab order.
Escape dismisses the inner section first, restoring focus from inside it to its
button. Close on leaving with both pointer and focus. Closed panels are inert.
Use PopupList row geometry and Popup tokens, focus ring, right chevron turning
down inline, Accordion disclosure motion with reduced motion disabled. Long text
wraps, tall surfaces scroll. Test keyboard, cancellation, exclusivity, viewport
fallback, hover continuity, selection and existing dismissal behavior.

## Interaktive Portale in nativen Dialogen · POPUP-012 · 2026-12-17

Die interaktive Surface wartet auf den verbundenen Trigger. Sie behält das
verbundene React-Kontextziel im selben Dokument, wenn es im maßgeblichen
DOM-Scope (.chayns-ui) und im innersten nativen Modal liegt. Andernfalls gilt
der nächste DOM-Scope innerhalb dieser Grenze, dann das Modal, dann
ownerDocument.body. Ein vom DOM unabhängiger Root ohne Theme-Kontext behält
den Body-Fallback. Liegt ein Modal physisch außerhalb eines ThemeScope, kann
es nur die Tokens aus seiner eigenen DOM-Umgebung erben. Nichtmodale
Dialoge bilden keine Modalgrenze. Ein
geschlossener Trigger-Dialog unterdrückt die Oberfläche. Beim Dialogabbau
schließt das Popup ohne Rückfokus in den Dialog.

Das interaktive Popup verwendet den bestehenden Fixed-Abstand von 4 px,
Flip und Viewport-Clamping. Ein Fixed-Containing-Block im Portalpfad oder
eine Verschachtelung in einem bereits angehobenen Popup erfordert das
manuelle native Popover auf derselben Surface. Diese darf auch nach dem
Öffnen angehoben werden. Die Aktivierung erfolgt vor der Positionsmessung.
Der Portalort, die API, Rollen, Positionstokens, Reduced Motion und die
CSS-Vererbung bleiben erhalten. Ohne Popover-Unterstützung bleibt die
Fixed-Positionierung mit ihrer möglichen Clipping-Grenze. Ohne :modal wird
ein offener Trigger-Dialog konservativ als Portalgrenze genutzt, da der
Browser hier nicht zwischen show() und showModal() unterscheiden lässt.

Geöffnete interaktive Popups verfolgen Positionsänderungen. Bei Escape hat
ein innerer Popup-Bereich Vorrang, danach das oberste Popup im aktuellen
Dialog. Ein deaktiviertes Escape-Dismissal reicht Escape nicht an ein
darunterliegendes natives Modal oder Host-Popover weiter. Tab,
kontrolliertes Schließen, Außenklick und die Fokusrückgabe
folgen POPUP-008/009. Native später angehobene Dialoge und Host-Popover
nutzen die Reihenfolge des Browsers. Bedingt angehobene Popups zeichnen
oberhalb von rein CSS-basierten Host-Overlays. Der allgemeine
Top-Layer-Einsatz und eine gemeinsame Host-Priorität bleiben OPEN
(POPUP-013).

## ContextMenu · POPUP-014 · 18.12.2026

ContextMenu verwendet intern die Portal- und Positionslogik aus POPUP-012
mit bedingtem Top Layer. Die Fokusübergabe erfolgt nach der Messung.
Menürolle und Menübedienung bleiben erhalten. Die öffentliche Popup-API,
PopupList und sonstige Aufrufer bleiben unverändert.

## Bodywork-Abstände · POPUP-016 · 2026-12-23

Referenz sind `.menu`, `.menu--fixed`, `.menu-item`, `.menu-icon` und
`.popover-body` aus der `tobit-ds.css`, die der Sidekick-Prototyp unter
https://tappqa.tobit.com/Bodywork/Sidekick/ds/tobit-ds.css ausliefert. Die
Designsystem-Seite selbst antwortete am Prüftag mit HTTP 404.

| Maß | Wert |
| --- | --- |
| Innenabstand der Fläche, auch im schwebenden Submenu | `--k6` |
| Mindestbreite der Fläche | 200px |
| Innenabstand der Zeile | `--k9` / `--k12` |
| Abstand zwischen Icon und Text | `--k12` |
| Icon-Spalte | 16px |
| Schriftgröße der Zeile | `--fs-body` |

Eine einzeilige Zeile misst damit bei Density M 34px statt 42px. Die
Mindesthöhe von 24px sichert die Zielgröße nach WCAG 2.2 AA. Diese Maße
ersetzen `--ctrl-h`, `--sp-2` und `--sp-4` aus POPUP-010/011. Sie gelten auch
für SplitButton und das Kontextmenü der Tabs, die PopupList verwenden.
ContextMenu erhält dadurch seinen spezifizierten `--k6`-Innenabstand, den
zuvor die Popup-Basis überschrieb. Triggerabstand, Radien, Farben, Bewegung
und Bedienung bleiben unverändert.

## POPUP-017 · READY · 2026-12-29

[Bodywork user menu](https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo) checked on 2026-12-29 at desktop width and 390 × 844.
In the expanded inline Workspace section, the leading icon of each row and
the title start at x = 141 px in the mobile reference. With a leading Icon,
indent by the shared 16 px icon column plus the item gap (`--k12`) at inline
start. Equal button padding cancels out. Apply this to touch and insufficient
side space in either direction. Keep `--sp-4` without a leading Icon and
`--k6` on all sides for floating panels. Recheck side space after the parent popup
moves on resize even if its own width does not change. Preserve POPUP-010/011 interaction,
focus, motion and reduced motion. The example alone truncates workspace names
visually and keeps the full accessible name, check and `aria-current`.
Verify Core/Popup ResponsiveAccount within 1 CSS px, including RTL, keyboard,
Escape, selection and floating desktop. No open design review in this scope.

## POPUP-018–020 · 2026-12-29

The [Bodywork account menu](https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo)
checked for POPUP-017 on 2026-12-29 remains the visual reference. The user
confirmed the following placement rules for the existing surfaces.

- A floating group closes immediately outside normal flow. It stays inert and
  hidden without an inline transition, including when moving to the next row.
  Recheck the mode on opening. Inline touch and narrow layouts keep the
  grid and opacity transition with `--dur-short` and `--ease-enter` only
  with no motion preference. The pointer bridge and focus rules stay intact.
- Optional `Popup.alignment` accepts `ContextMenuAlignment` literals or
  `ContextMenuAlignments` members. `top` and `bottom` prefer above and below,
  respectively. The suffix `-left` aligns right edges, `-right` aligns left
  edges, and `-center` aligns centers. By default open below with left edges
  aligned. Keep the 4 px gap, vertical flip, roles, Tab, Escape and focus.
- Use the viewport less the resolved physical insets for flipping, clamping,
  maximum width and maximum height. Cap the existing 200 px minimum and
  trigger-width minimum at the available width. Tall popups and flyouts scroll.
  Choose the roomier safe side only if it fits the panel and `--k6` gap.
- The host can override `--chayns-safe-area-top`, `--chayns-safe-area-right`,
  `--chayns-safe-area-bottom` and `--chayns-safe-area-left` with CSS lengths.
  Each defaults to the corresponding `env(safe-area-inset-*, 0px)`. Resolve
  CSS math to pixels in the owner document. Preserve host values across
  portals and native top-layer promotion. Remeasure after rotation or resize.
  Zero insets preserve existing placement.
- Verify Core/Popup RightAligned, SafeArea and ResponsiveAccount in real
  browsers. Check consecutive mouse hovers frame by frame, touch, keyboard,
  focus, reduced motion, scrolling, 458 px width with 90 px on either side,
  bottom 34 px, top inset, and portal/top-layer resizing.

## Cursor (CORE-019)

The native Popup.Trigger and composed button triggers expose a data-chayns-popup-trigger attribute for scoped pointer styling. Disabled triggers do not show a pointer. General host button rules must not mask this feedback.
