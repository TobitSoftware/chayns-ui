# Popup — Component Implementation Readiness Gate

- Component Specification: `popup-specification.md`
- Gate Result: READY
- Evidence: CORE-010–012, POPUP-005–008 and confirmed user focus decisions.

| Check | Result | Evidence |
| --- | --- | --- |
| Public API, Context, DOM/ref and slots | PASS | Trigger and Content own exact native targets. |
| State, dismissal and focus | PASS | Controlled/uncontrolled and each dismissal reason are fixed. |
| Accessibility and keyboard | PASS | Generic surface has no role; PopupList owns menu semantics. |
| Tokens, visual layout and tests | PASS | Portal placement, z-layer and verification matrix are explicit. |

Popup is READY for only the linked contract.

## POPUP-009 · READY · 15.12.2026

Nutzerfreigabe für die bestehende HoverAction-Fokusführung als explizite
Popup-Option. Die Bodywork-Referenz der Specification vom 06.10.2026 gilt
für die unveränderte Oberfläche, Positionierung, --surface, --shadow-pop
und --z-popover. Keine neue visuelle Variante oder zusätzliche Animation.
Standard und Menü bleiben erhalten. Name, Fokus, Tab, Escape und Ref-Ziele
sind in der Specification festgelegt. Storybook-Abnahme über AccountPanel
und die bisherigen Popup-Stories. Keine offene Designfrage in diesem Umfang.

AccountPanel und fünf bisherige Popup-Stories liefen in Chromium.
Die interaktive Fläche fokussierte den Workspace-Aufklapper. Tab erreichte
Server und Escape gab den Fokus zurück. Die Unit-Tests umfassen außerdem
Shift+Tab, Fallback-Fokus, kontrolliertes Schließen, mehrere Trennlinien und
den unveränderten generischen Tab-Vertrag.

## POPUP-010/011 · READY · 2026-12-16

User-approved desktop and mobile references supplement the checked Bodywork
Popup and PopupList mapping of 2026-10-06. Reuse --surface, --surface-alt,
--shadow-pop, --ctrl-h, --sp-2, --sp-4 and --focus-ring-size for both modes.
Core/Popup:ResponsiveAccount covers placement, inline expansion, active item,
separators and usage. Scope and accessibility tests per specification. No
unresolved design review in this scope.

Chromium, 2026-12-16: ResponsiveAccount at 920px retained the flyout across
the pointer gap, updated selection and skipped collapsed controls on Tab
after Escape. At 375px touch activated the inline group. Both views inspected.

## POPUP-012 · READY · 2026-12-17

Der Nutzerauftrag bestätigt die interne Korrektur für interactiveContent.
Die in POPUP-009 geprüfte Bodywork-Oberfläche bleibt Referenz für --surface,
--shadow-pop, --z-popover im CSS-Pfad, Geometrie, Fokus und Reduced Motion.
Die technische Referenz für Portalort und natives Popover ist der lokale
K01–K03-Versuch im Projekt chayns-ui-test vom 17.12.2026. Abnahme im
Chromium-Browser mit scoped.css, 851 und 421 CSS-Pixeln, unveränderten
Popup-Stories und den zwölf Portalvarianten. POPUP-013 bleibt OPEN und
außerhalb dieser Freigabe.

Der lokale Core-Build bestand in Playwright Chromium 151.0.7922.34 und
WebKit 26.5 je zwölf Varianten bei 851 und 421 CSS-Pixeln. Die Prüfungen
messen Theme und laufende Akzent-/Schriftvererbung bis 21 px, Hit-Test,
echten Klick, Fokus, Escape und Abbau. In der Variante im inneren Scope
ändert sich auch die Position bei unveränderter Größe von Trigger und
Surface. Bei stabiler Geometrie wurden im Messfenster keine Inline-Style-
Mutationen beobachtet. Zusatzfälle umfassen StrictMode, SSR,
Dialogabbau, Triggerwechsel, verschachtelte Popups, später geöffnete
native Dialoge und Host-Popover sowie simuliert fehlende Browserfunktionen.

### Safari-Abnahme auf den angemeldeten Dev-Hosts · 2026-12-17

Die beiden produktnahen Dev-Ansichten führten den normalen Prüfpfad
über „Portale prüfen“ aus. Dieser Pfad importierte für den Messlauf
`Popup` und `ThemeScope` aus dem lokalen Core-Build. Der angezeigte
Fingerabdruck `b1732edf89a95f6d` stimmte mit dem lokalen Pakettest überein.
Die installierte `scoped.css` der Referenzfixture und die lokal gebaute
Datei waren bytegleich.

| Host | Theme beim Öffnen | 851 CSS-px | 421 CSS-px |
| --- | --- | --- | --- |
| [Threads](https://threads.chayns.site/dev-jw-8082) | light / #8254ca / 16 px | 12/12 | 12/12 |
| [Messaging Unit](https://communication-entertainment.chayns.site/dev-jw-8082) | dark / #b390ef / 15 px | 12/12 | 12/12 |

Alle 48 Fälle bestätigten Theme-Gleichheit, 21 px bei geöffnetem Popup,
Hit-Test, Fokus und DOM-Abbau. Die größte gemeldete Abweichung vom
Sollabstand betrug vor und nach Schriftwechsel und Scrollen 0,0 px,
gerundet auf 0,1 px. Bei 421 CSS-px wurde zusätzlich auf beiden Hosts
„Prüfen“ manuell angeklickt. Auf Threads lief der kombinierte Fall
K01+02+03, auf Messaging Unit K01 innen. „Bestätigt“ erschien und zweimal
Escape führte über „Optionen“ zu „Modal öffnen“ zurück.

Die Referenzdateien wurden bytegenau wiederhergestellt, die temporäre
Core-Kopie entfernt und der Safari-Zoom auf beiden Hosts zurückgesetzt.
Die Freigabe für die allgemeine Nutzung des Top Layers und die gemeinsame
Priorität von Host-Overlays bleibt offen (POPUP-013).

Die lokale Matrix läuft nach `pnpm build` mit `pnpm test:popup-portals`.
`POPUP_BROWSER=webkit pnpm test:popup-portals` wählt WebKit. Der Runner
protokolliert einen SHA-256-Fingerabdruck der verwendeten Popup- und
Token-Builddateien. Er prüft im kombinierten Fall beim Unmount des
zweiten Roots auch die Freigabe der während des Öffnens registrierten
Dokument-/Fensterlistener, Beobachter und Animationsframes.

## POPUP-014 · READY · 18.12.2026

Die Freigabe erweitert POPUP-012 ausschließlich auf ContextMenu mit seinem
bestehenden B8-Vertrag. Geometrie, Tokens und Fallbacks bleiben unverändert.
Abnahme über ContextMenu ScopedContent und die bestehenden Popup-Tests.
POPUP-013 bleibt OPEN.

## POPUP-016 · READY · 2026-12-23

Nutzerauftrag zum Abgleich der Popup- und Menüabstände mit Bodywork.
Geprüft wurde die `tobit-ds.css` des Sidekick-Prototyps, Werte und
Token-Zuordnung stehen in der Specification. Abnahme über Core/Popup
ActionList und ResponsiveAccount, Core/SplitButton Primary und
Core/ContextMenu SecondaryActions. Keine neue API, Farbe oder Bewegung und
keine offene Designfrage in diesem Umfang.

## POPUP-017 · READY · 2026-12-29

[Bodywork user menu](https://tappqa.tobit.com/Bodywork/Sidekick/#/settings/abo) checked on 2026-12-29 at desktop width and 390 × 844.
Inline and floating Workspace selection follow POPUP-017 in the specification. Verify icon alignment, selection and keyboard focus in Core/Popup ResponsiveAccount. Existing pointer, motion and accessibility contracts remain in force. All required tokens exist. No unresolved design review.

## POPUP-018–020 · READY · 2026-12-29

User-confirmed changes to the existing Popup and shared viewport limits.
The Bodywork account menu checked on 2026-12-29 for POPUP-017 remains the
reference for both modes, `--k6`, row geometry, focus and inline motion.
Floating dismissal has no transition. Alignment reuses POPUP-015. The four
host inputs in the specification require no new design tokens. Check
Core/Popup RightAligned, SafeArea and ResponsiveAccount, the portal matrix
and the existing DateTimePicker, SearchBox and Tooltip tests. No unresolved
design review in this scope. POPUP-013 stays outside this change.
