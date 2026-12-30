# MessageBubble – Spezifikationsentwurf

2026-12-08 · **Historischer Klärungsentwurf**. Die nachfolgenden ursprünglichen
Blocker sind durch MBUB-013 und die
[aktuelle Specification](message-bubble-specification.md) überholt.

Dieser Entwurf hält den vom Nutzer bestätigten Vertrag fest. Er ist noch keine
vollständige Component Specification und wird nicht als veröffentlichte Komponente
geführt. Der interne Typentwurf liegt unter
`packages/core/src/components/message-bubble/MessageBubble.types.ts`; es gibt
keinen Package-Export, keine renderbare Komponente und keine ausgeführten Stories.

## Verantwortung und Composition

MessageBubble ist als Core-Komponente für eine einzelne Nachricht vorgesehen.
Die Anwendung liefert `content: ReactNode`, einschließlich Überschriften, Texten
und dynamischer Buttons. MessageBubble interpretiert diese Inhalte nicht und
übernimmt keine Datenbeschaffung, Nachrichtenpersistenz oder Business-Aktionen.
Hover-Aktionen sind unabhängig von den Buttons innerhalb des Contents.
Es sind keine öffentlichen Compound Parts vorgesehen.

ConversationEntry bleibt die vorhandene Alternative für Einträge in einer Core
List mit Autor, Herkunft, Reaktionen und Zeitangabe; dieser Vertrag ergänzt es um
die ausdrücklich angefragte Bubble-Darstellung, ohne dessen API zu verändern.

## Bestätigter API-Vertrag

| Prop / Typ | Vertrag |
| --- | --- |
| `id: string` | Pflicht; native ID des Roots, kein zusätzlicher Business-Identifier. |
| `type: MessageBubbleType` | Pflicht; `own`, `other`, `system`, `ai`; zusätzlich `MessageBubbleTypes` und `MESSAGE_BUBBLE_TYPES`. Kein impliziter Default. |
| `content: ReactNode` | Pflicht; vollständig von der Anwendung zusammengesetzter Inhalt. |
| `userImage?: string` | Optionaler Bild-URL. |
| `userName?: string` | Name für das vorhandene Avatar und dessen Initialen-Fallback; bei `userImage` erforderlich. |
| `time?: Date` | Optionaler Zeitwert; Stunde und Minute gemäß Locale, einschließlich localeabhängiger Tagesperiode, ohne Datum und Sekunden. |
| `locale: string` | Pflicht; explizite Locale für die Formatierung, Browser-Zeitzone. |
| `hoverActions?: readonly MessageBubbleHoverAction[]` | Aktionen mit stabiler String-ID, vorhandenem `ButtonIcon`-Typ, nativem Button-`onClick` und lokalisiertem `title`. |
| `onHover?: (hovered: boolean) => void` | Pointer-Eintritt meldet `true`, Pointer-Austritt `false`; Fokus ist kein Pointer-Hover. |

Der Typentwurf verwendet kompatible native `div`-Props und dessen Ref.
`children` entfällt zugunsten des bestätigten `content`-Slots; das native
RDFa-Attribut `content` kollidiert mit diesem Slot und wird ausdrücklich
ausgenommen. Der Root ist ein neutrales `div` ohne Live-Region und besitzt
native Root-Props und Ref. Bei Actions liefert der Consumer dessen zugänglichen
Fokusnamen über `aria-label` oder `aria-labelledby`. Die Komponente besitzt
`tabIndex` vollständig: 0 bei Actions, ansonsten kein zusätzlicher Tab-Stopp;
die native `tabIndex`-Prop wird deshalb ausgenommen. Native Pointer-Enter-/Leave-Handler laufen vor
`onHover`; `preventDefault()` verhindert den zusätzlichen Callback, nicht aber
die Hover-/Focus-Sichtbarkeit. Fokus löst keinen `onHover`-Callback aus.
Der Root verwendet bei `:focus-visible` dieselbe globale Focus-Ring-Darstellung
wie die vorhandenen Buttons.

Ungültige Dates sowie ungültige oder nicht unterstützte Locales lösen einen
klaren Fehler aus; keine stillen Formatierungs-Fallbacks. Die vorhandene
Avatar-Komponente liefert bei fehlendem oder fehlerhaftem Bild Initialen aus
`userName`. Ohne Bild und Namen entfallen Avatar und reservierter Platz.
Systemnachrichten rendern kein Avatar; AI darf wie `other` ein Avatar links zeigen.

## Darstellung

| Typ | Ausrichtung | Angefragte Breite | Farbe / Bild |
| --- | --- | --- | --- |
| `own` | Rechts | Maximal 50 % | Hintergrund `--accent-100`; Bild ebenfalls rechts. |
| `other` | Links | Maximal 50 % | Hintergrund `--accent-105`; Bild links. |
| `system` | Mittig | Maximal 80 % | Hintergrund `--accent-000`; kein Bild. |
| `ai` | Links | Maximal 80 % | Hintergrund `--accent-105`; optionales Bild links. |

Die maximale Breite umfasst Avatar und Abstand und bezieht sich auf die
verfügbare Breite des umgebenden Nachrichtencontainers. Kurze Nachrichten dürfen
schmaler bleiben. Die Prozentgrenzen gelten ausdrücklich auch bei schmalen
Ansichten; es gibt keinen Breakpoint auf 100 %.
Es wird keine lokale Density-Prop oder zusätzliche Variante eingeführt.

Bestätigte Geometrie: Radius 12px, Padding rundum `--k16`, Border
`1px solid var(--border)`, kein Schatten. Der zuletzt ausdrücklich
korrigierte Padding-Wert ersetzt die zwischenzeitliche Angabe fester 12px.
Avatar: vorhandene kleine Variante `--k36`, oben ausgerichtet, Abstand zur
Bubble `--sp-2`. Content: `--text`, `--fs-body`, Gewicht 400, Zeilenhöhe 1.5;
Content darf eigene Textrollen mitbringen. Uhrzeit: gewünschter Token `--muted`,
`--fs-caption`, Gewicht 400, Zeilenhöhe 1.5; der Kontrastblocker unten bleibt bestehen.

## Hover, Focus und Accessibility

Die spätere Klärung ersetzt die ursprüngliche Platzierung oberhalb der Uhrzeit:
Uhrzeit und Actions sind absolute Overlays am selben Platz, rechts `--k16` und
unten `--k8`. Bei sichtbaren Actions wird die Uhrzeit visuell ausgeblendet und
danach wieder angezeigt. Ohne Actions bleibt sie sichtbar; ohne Uhrzeit nutzen
Actions dieselbe Position. Beide reservieren keinen zusätzlichen Layoutplatz.
Die Anwendung verantwortet freien Platz im Content, damit keine wichtigen
Inhalte oder Controls überdeckt werden.

Actions sind vorhandene Ghost-IconButtons mit deren Größe, Icon-Farben und
Fokusdarstellung, Abstand untereinander `--sp-1`. `title` ist Accessible Name
und Inhalt eines vorhandenen zugänglichen Tooltip. Escape schließt nur den
Tooltip, nicht die Action-Zeile. Klick führt den nativen Button-Callback aus.
Bei zu wenig horizontalem Platz bricht die Action-Zeile rechtsbündig nach oben
in weitere Zeilen um; keine zusätzliche horizontale Scrollfläche.

Die Bubble erhält nur mit vorhandenen Actions einen zusätzlichen Tab-Stopp.
Fokus innerhalb der Bubble blendet die Actions ein; Content-Controls und Actions
folgen in normaler Tab-Reihenfolge. Sie bleiben sichtbar, solange Pointer oder
Fokus innerhalb der Nachricht oder ihrer Tooltips liegen. Für den Pointer zählt
nur die sichtbare Bubble-Fläche, nicht der freie Bereich daneben oder der Avatar
(Nutzerkorrektur vom 30.12.2026). Unsichtbare Actions
dürfen nicht zu unsichtbaren Tastatur-Fokuszielen werden.

Einflug als gemeinsame Zeile von `translateX(var(--k16))` / `opacity: 0` nach
`translateX(0)` / `opacity: 1`, mit `--dur-micro` / `--ease-enter`.
Beim Verlassen werden sie sofort ausgeblendet. Bei Reduced Motion erfolgt
auch das Einblenden sofort. Touch-spezifische Interaktion ist auf ausdrücklichen Nutzerwunsch zunächst
nicht Teil dieses Scopes; das ist kein allgemeiner Accessibility-Release-Nachweis.

## Quellenreview und offene Designpunkte

Geprüft am 2026-12-08: Nutzer-Screenshot mit zwei fremden Nachrichten, Content-
Buttons, Avatar, Uhrzeit und sichtbaren Hover-Icons; Nutzerentscheidungen im
zugehörigen Gespräch. Der Screenshot ist keine verifizierte Token-/Geometriequelle.
Die Bodywork-URLs `https://tappqa.tobit.com/Bodywork/Designsystem/` und
`https://tappqa.tobit.com/Bodywork/Designsystem/index.html` lieferten HTTP 404.
Es konnten keine Bodywork-Zustände oder CSS-Werte verifiziert werden.

Die anschließenden Nutzerentscheidungen vom 2026-12-08 legen die oben genannten
Tokens, Geometrie, Typografie, Responsive-Grenzen und Motion ausdrücklich fest.
Das sind komponentenspezifische Entscheidungen, keine aus dem Screenshot
abgeleiteten oder nachträglich als Bodywork-verifiziert behaupteten Werte.
Alle genannten Farb- und Motion-Tokens existieren in `packages/tokens/src/`.

**DESIGN REVIEW / Accessibility-Blocker:** Der gewünschte Uhrzeit-Token
`--muted` ist im Light Mode `#7f7f7f` und erreicht bereits auf dem weißen
Systemhintergrund nicht WCAG AA (4.5:1) für die bestätigte kleine Textrolle.
Der Nutzer erlaubte zunächst notwendige Kontrastanpassungen, verlangte danach
jedoch ausdrücklich, vorerst trotzdem `--muted` zu verwenden. Diese letzte
Angabe hält den Designwunsch fest, hebt aber das verbindliche Accessibility-
Implementation-Gate nicht auf. Kein READY und keine produktive Implementierung
mit bekanntem Verstoß; ein kontrastsicherer Farbvertrag bleibt zu klären.
Content, Ghost-Icons und Fokus müssen zusätzlich gegen alle Hintergründe und
relevanten Themes geprüft werden.

**OPEN:** Zugänglicher Reflow ohne verdeckte Controls ist vor READY zu
verifizieren. Der interne Typentwurf muss vor Export den verpflichtenden Namen
bei Bildangabe, den fehlenden Avatar bei Systemnachrichten, Root-Fokusbenennung
und die `tabIndex`-Ownership exakt abbilden.

## Geplante Acceptance- und Storybook-Evidenz

Geplant, nicht ausgeführt: Stories für alle vier Typen, dynamische Content-
Buttons, Hover-Aktionen, Keyboard-Fokus, Reduced Motion, lange Inhalte und
lokalisierte Uhrzeiten. Einfache Fälle verwenden `args`, echte Composition
`render`, Interaktionsnachweise `play`.

Tests müssen exakte bestätigte Breiten und Token-Zuordnungen, Bildplatzierung,
Content-Durchreichung, native Props/Ref/ID, Button-Callbacks, Hover-Eintritt und
-Austritt, sichtbare Tab-Fokusziele, Zeitformatierung und Fehlerfälle nachweisen.
Manuelle Keyboard-, Screenreader-, Kontrast- und Zoom-/Reflow-Prüfungen sowie die
konkreten visuellen Storybook-Nachweise sind vor Fertigstellung erforderlich.
