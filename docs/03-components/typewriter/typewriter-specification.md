---
{
  "name": "Typewriter",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "blocked",
  "useWhen": ["Consumer-owned text or synchronous React content should appear progressively, including during streaming."],
  "doNotUseWhen": ["Content must be present in server-rendered HTML or work without JavaScript."],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "typewriter-contract-draft.md",
    "typewriter-technical-contract.md",
    "typewriter-readiness-assessment.md"
  ],
  "checkedOn": "2026-12-11",
  "stories": [],
  "preImplementation": {
    "plan": "typewriter-contract-draft.md",
    "decision": "TYPEWRITER-055"
  }
}
---

# Typewriter

**BLOCKED — nicht implementiert und nicht öffentlich exportiert.**
Der [technische Vertrag](typewriter-technical-contract.md) und der
[Klärungsentwurf](typewriter-contract-draft.md) sind Teil dieser Specification.
TYPEWRITER-002 und die [Readiness-Bewertung](typewriter-readiness-assessment.md)
benennen die verbleibenden implementierungsrelevanten technischen Prüfungen.

## Purpose and composition

Typewriter stellt synchron übergebene, von der Anwendung bereitgestellte
React-Inhalte schrittweise dar. Bei einem Stream ersetzt die Anwendung
fortlaufend die vollständigen Children. Transport, Stream-Fehler, Übersetzungen,
Statusmeldungen und eine gegebenenfalls erforderliche Skip-Aktion liegen
außerhalb der Komponente. Eigene React-Komponenten sind undurchsichtige,
unanimierte Einheiten; native Controls und weitere dokumentierte Sonderfälle
werden atomar behandelt. Der technische Vertrag enthält die Positivliste,
Marker und Fehlergrenzen. Es sind keine Compound Parts vorgesehen.

## API and ownership

Der technische Vorschlag ist `children: ReactNode`, `locale: string`,
`isStreaming?: boolean` und `instant?: boolean`; beide booleschen Props
standardmäßig `false`. Der Root ist ein `div`; kompatible native Props und Ref
gehen an diesen Root. `children` gehört dem Typewriter, und
`dangerouslySetInnerHTML` ist am Root wegen dieser Kollision ausgeschlossen.
Native Events werden unverändert durchgereicht. Es gibt keine eigene Rolle,
Live-Region oder Fokusbewegung. Die Fehler-, Iterable-, Locale- und
`contentEditable`-Verträge stehen im technischen Entwurf.

Die Anwendung signalisiert Stream-Ende, auch nach Fehler oder Abbruch. Ein
neuer React-Key startet eine neue Nachricht. Beim Wechsel des editierbaren
Root-Zustands ist ein neuer Key erforderlich. Der interne Queue-Zustand und
die Animation werden nicht als Business State persistiert.

## Motion, states and accessibility

Einzelne Wörter und atomare Einheiten starten gemäß `--motion-stagger`
zeitversetzt; Opacity blendet über `--dur-short` und `--ease-enter` ein.
Eigene React-Komponenten und dokumentierte atomare Ausnahmen erscheinen ohne
Animation. Reduced Motion und `instant` geben empfangenen Inhalt einschließlich
Teilwörtern ohne künstlichen Takt frei. Präferenz- oder Prop-Wechsel und
unterbrochene Animationen folgen dem technischen Vertrag.

Noch nicht freigegebene Inhalte sind für Screenreader nicht zugänglich.
Interaktive native Controls werden erst nach Ende ihrer Einblendung
fokussierbar und zugänglich; Consumer-`inert`, `hidden`, `disabled` und
`aria-hidden` bleiben erhalten. Bereits sichtbare Controls behalten bei stabiler
React-Identität während eines textbedingten Neustarts State und Fokus. Die
Anwendung stellt jederzeit den erforderlichen Accessible Name sicher und
verantwortet Ankündigungen. Geschützte Labels und IDs, einschließlich ihrer
Ausnahmen bei Strukturänderung, sind im technischen Vertrag spezifiziert.
Manuelle Keyboard-, Screenreader-, Kontrast-, Zoom- und Reflow-Prüfungen bleiben
verpflichtend.

## Content, layout and dependencies

Typewriter erfindet keine Texte, Translation Infrastructure, Farben, Typografie,
Abstände, lokalen Größenvarianten oder Density-Berechnungen. Children behalten
ihre inhaltliche und native Semantik; die Anwendung stellt gültiges HTML und
lokalisierte Inhalte bereit und markiert kritische Layout-Container als atomar.
Zusätzliche Text-Spans können selektor- und layoutrelevant sein. Die Locale wird
ausdrücklich für `Intl.Segmenter` übergeben; es gibt keinen stillen Fallback.
Lange Texte sollen entsprechend dem Consumer-Layout umbrechen; Reflow und
Zoom sind zu prüfen.

Server und erster Client-Render liefern einen leeren Root, der nach Mount Inhalt
erhält. Ohne JavaScript wird der Inhalt nicht ausgegeben. Die Komponente löst
keine Datenbeschaffung, Statusanzeige, Formularlogik oder Screenreader-
Ankündigungen.

## Design and verification evidence

Die Bodywork-Startseite lieferte am 2026-12-11 HTTP 404. Der Nutzer bestätigte
die festgelegte Animation mit vorhandenen Motion-Tokens vorläufig als
Typewriter-Referenz statt Bodywork; eine Prüfung weiterer Bodywork-Zustände oder
Token-Mappings ist damit nicht behauptet. Die geplanten Stories und die
Abnahmematrix stehen im Klärungsentwurf; es existieren noch keine
Typewriter-Stories. TYPEWRITER-055 erlaubt diese Vorabplanung als Evidenz für
die erste READY-Bewertung, sobald der technische Vertrag geklärt ist. Sie
ersetzt keine ausgeführten Prüfungen zum Implementierungsabschluss.

## AI usage and readiness

**Use when:** progressively revealing application-owned synchronous content.
**Do not use when:** server-rendered or no-JavaScript content is required.
**Required context:** explicit locale, stream completion, accessible names,
skip ownership, stable React identities and atomic layout boundaries.
**Forbidden assumptions:** no implicit locale, screenreader announcement,
stream source, unconfirmed wrappers or inferred Bodywork values.
**Related decisions:** TYPEWRITER-001–082, CORE-007, CORE-010, MOTION-008.

**BLOCKED:** Die allgemeine Reconciliation- und Accessibility-Umsetzbarkeit
einschließlich verschachtelter ReactNodes und nachträglicher Graphemerweiterung
ist nicht nachgewiesen. Die verbleibenden TECH-REVIEW-Punkte und die
eingeschränkte Spike-Evidenz sind in der Readiness-Bewertung dokumentiert.
