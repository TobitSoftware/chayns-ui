# Typewriter – Readiness-Bewertung

**READY für Implementierung · 15.12.2026** gemäß TYPEWRITER-024 und -055.
Verbindlich sind die [Specification](typewriter-specification.md), der
[technische Vertrag](typewriter-technical-contract.md) und die fünf Stories
und Prüfgruppen im [Vorab-Plan](typewriter-contract-draft.md).

Der isolierte React-/jsdom-Versuch mit 18.3.1 und 19.2.8 prüfte leere
Hydrierung, rekursive Zuordnung in Arrays, Set und keyed Fragment mit
Leerpositionen, Umordnen neben Tabelle und Absatz, verschachtelten ID- und
Label-Schutz, Label-Wechsel bei fokussiertem eigenem Input (derselbe Ref,
DOM-Knoten und Wert), Whitespace und Ablehnung von Portal und Promise.
Der Textlauf über strong und später ergänztes em blieb ein Wort. Die
Grenzprüfung mit Intl.Segmenter erkannte Akzent, ZWJ, Flagge und
Surrogatfortsetzung. Chromium bestätigte am nativen Input fehlenden Fokus
und fehlenden AX-Knoten während inert sowie den Namen nach Freigabe.
Die Versuche prüfen die technischen Bausteine, keine vollständige Queue.

Designreferenz gemäß TYPEWRITER-030 nach Bodywork-404 vom 11.12.2026
ist die bestätigte Wort- und Atom-Einblendung mit --dur-short, --ease-enter,
--motion-stagger sowie Sofortausgabe bei Reduced Motion. Kein offener
Designpunkt für diesen Umfang. Die Freigabe ist keine Release-Abnahme.
Browser, Screenreader, Tastatur, Zoom, Kontrast und Storybook sind am
integrierten Ergebnis zu prüfen.

## Prüfung der Implementierung am 15.12.2026

- Die fünf Stories Static, Streaming, Composition, SkipAndReducedMotion und
  UpdatesAndFocus laufen in Chromium. Erst mit Inhalt gerenderte Container
  vermeiden leere Tabellenköpfe während der Animation.
- Chromium mit React 18.3.1 und 19.2.8, 320 CSS-Pixel Breite, lokale
  Produktionsbundles. Die Web Animations API meldete 220 ms. Ein natives
  Eingabefeld fehlte während inert im Accessibility-Tree und war anschließend
  sichtbar. Fokus und Wert blieben bei neuer Textsequenz erhalten.
  Bei Reduced Motion erschienen drei Wörter sofort ohne laufende Animation.
- Bei 500 Wörtern erzeugte das Überspringen in einem ungeschützten Textlauf
  keine Wort-Spans. Das ist eine lokale Stichprobe, keine Bildratenzusage.
  Bei 40 ms Abstand beginnt das 500. Wort frühestens nach 19,96 Sekunden.
  Zu prüfen bleiben reale Screenreader, visuelle Kontraste, Zoom und längere
  Streams auf mobilen Geräten. Keine Release-Freigabe aus diesen Tests ableiten.

## Historischer Prüfstand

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
