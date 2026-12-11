# Typewriter – Readiness-Bewertung

**NOT READY — 2026-12-11.** Die bestätigten Anforderungen und verbleibenden
Punkte stehen im [Klärungsentwurf](typewriter-contract-draft.md) und im
[technischen Vertragsentwurf](typewriter-technical-contract.md). Dieser
konkretisiert inzwischen Strukturpfade, geschützte Bereiche, Segmentierung,
Queue-Timing und prüfbare Beispiele; ein vollständiger Umsetzbarkeitsnachweis
und eine freigegebene Component Specification fehlen weiterhin.

Die bisherige SSR-Entscheidung wurde durch TYPEWRITER-048 ersetzt: Weder auf
dem Server noch beim ersten Client-Render werden Children ausgegeben; ohne
JavaScript bleiben sie unsichtbar (TYPEWRITER-051). Die Anwendung
verantwortet einen beim Einblenden vorhandenen Accessible Name und kennzeichnet
kritische Layout-Container als atomar. Details stehen im Klärungsentwurf.

Der Abruf der Bodywork-DesignSystem-Startseite lieferte am 2026-12-11 HTTP 404;
Zustände und Token-Mapping konnten dort nicht geprüft werden. Der Nutzer hat
die gemeinsam festgelegte Animation mit vorhandenen Tokens vorläufig als
Designreferenz anstelle von Bodywork bestätigt. Die konkrete Zuordnung und
Reduced Motion sind im Klärungsentwurf festgehalten.

Es existieren keine Typewriter-Stories oder ausgeführten komponentenspezifischen
Accessibility-Prüfungen. TYPEWRITER-055 erlaubt für die erste READY-Bewertung
einen verbindlichen Story- und Testplan als Vorab-Evidenz, sobald der technische
Vertrag vollständig ist; die Stories und Prüfungen bleiben zum
Implementierungsabschluss verpflichtend. Der geplante Prüfumfang steht im
Klärungsentwurf; die vollständige Specification und der technische Nachweis
stehen noch aus. Blockierend ist, ob der detaillierte Strukturpfad-Vorschlag
unter React 18 und 19, bei Arrays, wiederholbaren Iterables, Fragmenten,
geschützten Bereichen und Struktur-Updates die zugesagten Identitäten,
Fokus, Labels und gültiges HTML gleichzeitig erhält. Weiterhin offen ist die
nahtlose Ergänzung bereits sichtbarer Grapheme über Inline-Grenzen.

Ein autorisierter nicht produktiver Spike hat einzelne React-/jsdom-Beispiele
für Focus-/State-Erhalt, Segmentierung und Hydrierung geprüft. Er implementiert
jedoch keinen allgemeinen Typewriter-Transform und ist keine Browser- oder
Screenreader-Evidenz; Einzelheiten und Grenzen stehen im Klärungsentwurf.

Der weitere Spike prüfte eine manuell konstruierte Freigabe über
`Hel<strong>lo</strong>`, geschützte Labels und `aria-labelledby`, Fokus, State,
Ref sowie exemplarische Listen-/Tabellenstruktur. Auch dies ist kein Nachweis
für die allgemeine Verarbeitung von ReactNodes. Die aktualisierten Regeln und
verbleibenden technischen Lücken stehen im
[technischen Vertragsentwurf](typewriter-technical-contract.md).

Weitere isolierte Untersuchungen prüfen einen begrenzten React-Transform und
Chrome-Verhalten für `inert`, Fokus und animierte Inline-Fragmente. Sie sind
kein vollständiger Typewriter und keine Screenreader- oder Release-Evidenz.
Der Vorab-Plan muss insbesondere die Traversierung, Identität bei Struktur-
Updates und zeitgleiche Wahrung von Fokus und Accessible Names nachweisen,
bevor TYPEWRITER-002 geschlossen werden kann.
