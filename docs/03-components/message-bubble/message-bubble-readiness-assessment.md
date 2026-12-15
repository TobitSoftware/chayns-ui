# MessageBubble readiness

2026-12-08 · **READY**, begrenzt auf die aktuelle Specification.

MBUB-013 löst den bisherigen Kontrastblocker: Uhrzeit mit `--text` und
hintergrundabhängig reduzierter Opacity bei mindestens 4.5:1. Die
[Specification](message-bubble-specification.md) legt den technischen
Messalgorithmus, DOM-/Ref-Owner, Fokus, Event-Komposition und prüfbare Acceptance
fest. Screenshot und explizite Nutzerentscheidungen ersetzen für diesen Scope
die nicht erreichbare Bodywork-Referenz. Keine geratenen visuellen Werte.
Die untenstehende Historie ist durch MBUB-013 überholt; sie erteilt keine
zusätzlichen Anforderungen. Der initiale READY-Stand verwendete geplante Stories;
inzwischen sind 17 Unit-Fälle und acht Chromium-Storybook-Fälle einschließlich
automatisierter Accessibility-Prüfung ausgeführt. ThemeAndWidth prüft Light/Dark,
Theme-Wechsel, maximale Prozentbreiten, 320px-Container und tatsächliche
Uhrzeit-Opacity gegen mindestens 4.5:1. HoverActions prüft Tastatur, Callback,
Tooltip-Escape und Pointer-Wechsel in den Portal-Tooltip. Typen, Package-Build und
Dokumentationsintegration sind vorhanden. Zusätzlich wurden die vier Typen,
aufgelöste Uhrzeit-Opacity und deaktivierte Action-Transition bei Reduced Motion
im gebauten Storybook mit Chromium und WebKit geprüft. Manuelle Accessibility- und
Zoom-Prüfungen bleiben Release-Evidenz; keine allgemeine Release-Freigabe.

## Historie vor MBUB-013

Der Nutzer hat den API-Typentwurf, ReactNode-Content, vier Nachrichtentypen,
Ausrichtung und Prozentbreiten, Date mit Pflicht-Locale und Browser-Zeitzone,
Hover-Callback sowie Keyboard-Einblendung und Reduced Motion bestätigt.
Touch-spezifisches Verhalten ist zunächst nicht im Scope.

Der [Spezifikationsentwurf](message-bubble-contract-draft.md) dokumentiert den
Screenshot-Review, die nicht erreichbare Bodywork-Quelle (HTTP 404), die noch
fehlenden Token-Mappings, Zustände und die lediglich geplante Storybook-Evidenz.
Die anschließende Klärung vom selben Tag bestätigt Maximalbreiten inklusive
Avatar auch auf schmalen Ansichten, Avatar-Vertrag, Zeitformat und Fehler,
Pointer-Event-Komposition, Farben, Geometrie, Typografie sowie Actions anstelle
der floating Uhrzeit. Details stehen im Entwurf und in MBUB-005–010.

**Weiterhin BLOCKED:** Der ausdrücklich gewünschte kleine Uhrzeittext mit
`--muted` unterschreitet im Light Mode auf dem Systemhintergrund WCAG AA.
Die Bitte, ihn vorerst trotzdem zu verwenden, ersetzt keine kontrastsichere
Lösung und hebt das Accessibility-Implementation-Gate nicht auf.

MBUB-011 bestätigt inzwischen den neutralen div-Root ohne Live-Region,
consumerseitige Fokusbenennung, komponenteneigenen tabIndex, nach oben umbrechende
Actions und den Verzicht auf Schatten. Der Root übernimmt die globale
Button-Focus-Ring-Darstellung nur bei `:focus-visible` (MBUB-012).
Zugänglicher Reflow bleibt vor READY nachzuweisen.

Erlaubter aktueller Umfang: interner TypeScript-Vertrag und Dokumentation.
Keine produktive React-Komponente, kein Package-Export, keine geratenen CSS-Werte
und kein behaupteter visueller oder Accessibility-Nachweis.
# AI width correction — 2026-12-08

READY for the user-confirmed correction: AI rows always occupy exactly 80%,
including optional avatar/gap; the surface fills the remaining space. Other
message types retain their existing maximum widths and alignment.
# Short-content width correction — 2026-12-08

READY for the confirmed dynamic time-based minimum on own/other/system:
formatted time plus existing inline padding, subordinate to percentage caps.
The specification defines zero-height intrinsic sizing and no-time behavior.
Executed Storybook evidence: ShortContent checks one-character own/other/system
messages with localized time, avatar where permitted, inline clearance and
zero-height aria-hidden sizing. At 200px it verifies percentage caps and no row
overflow; all nine MessageBubble stories pass.
# Hover-action popups — 2026-12-08

READY for the shared MessageBubble/List.Item popup extension confirmed by the
user. API, native ownership, focus entry/exit, Escape/outside/close dismissal,
portal persistence and composition of inline pickers/lists/custom content are
specified. Existing Popup primitives are reused through a private content mode;
no public Popup contract is changed.

Executed evidence: `Core/MessageBubble:PopupActions` and `Core/List:PopupActions`
exercise native list selection, an inline date picker, a custom form, first-control
focus, internal Tab traversal, Shift+Tab exit, Escape and outside dismissal,
trigger focus restoration and persistent action visibility across the portal.
The targeted MessageBubble/List/Popup/DateTimePicker unit suite passes 52 cases;
all 22 targeted browser stories pass. Public action types require onClick or
popup; package build, type, lint and documentation checks pass. Inline picker
wheels leave Escape unconsumed for the owner. Manual accessibility/theme/zoom
acceptance remains release evidence.
# Other/AI background correction — 2026-12-08

READY for the explicitly confirmed `--accent-102` background on other and AI
bubbles, replacing `--accent-105`. Own/system colors and the existing dynamic
time-contrast algorithm remain unchanged.
# Avatar visibility — 2026-12-15

READY extension confirmed by the user: `showAvatar?: boolean` defaults to `true`.
When `false`, the avatar is omitted and no avatar gap is reserved, while
`userName` and `userImage` remain available as message identity props. System
messages remain avatar-free. No new tokens, layout rules or accessibility
behavior are introduced; the contract, usage example, runtime test and type test
cover the new prop.
