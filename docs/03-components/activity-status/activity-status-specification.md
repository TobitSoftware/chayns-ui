---
{
 "name":"ActivityStatus",
 "package":"@chayns-ui/core",
 "category":"Core",
 "status":"implemented",
 "useWhen":["Show the current SideKick action while preparing a response."],
 "doNotUseWhen":["A percentage, editable workflow or application data source is needed."],
 "alternatives":["Progress","Accordion"],
 "combinations":["MessageBubble"],
 "sourceReferences":["../activity-disclosure/design-review.md","activity-status-readiness-assessment.md"],
 "checkedOn":"2026-12-23",
 "stories":["Core/ActivityStatus:Running","Core/ActivityStatus:ImageGeneration","Core/ActivityStatus:LongLabels"]
}
---

# ActivityStatus

ACTIVITY-001 bis -005. Nur der aktuelle Schritt während der Vorbereitung.
`action: { id: string, label: string }` übernimmt die stabile ID und den
vollständig lokalisierten Text der bisherigen Aktion. Beide sind nicht leer.
Fehlende oder leere Laufzeitdaten werfen nicht (ACTIVITY-007). Ohne Text bleiben
die Sterne stehen, bis er eintrifft. Ohne ID dient der Text als Identität.
In der Entwicklung erscheint dafür eine Konsolenwarnung ohne Inhalte.
Keine Chronik, kein Abschlusszustand, keine Bedienung und kein Tab-Stopp.
Ein div mit role=status und aria-atomic=true erhält Ref und native Props außer
role, aria-atomic, children und dangerouslySetInnerHTML. Der Volltext wird
höflich angesagt, die animierte Kopie und das Bild sind dekorativ.

Der [Designabgleich](../activity-disclosure/design-review.md) bestätigt die
Statuszeile mit --k10, --k44, --k6, --sp-2, --fs-body Regular,
--text und --accent in globaler Dichte. Keine lokale Größe. Gemischte Runden
ohne direkte Wiederholung mit zwei bis vier Durchläufen je Motiv. Neue Texte
starten die Sterne nicht neu. Beim Entfernen enden alle Timer.

Referenz für den Kopf ist textB der Galerie mit Ausblenden, 28 ms Versatz
je Graphem, 450 ms Eintritt aus 5 px und anschließender Lichtwelle
(100 Grad, 250 %, 2,2 s linear). ACTIVITY-009 vom 23.12.2026 behält die
1.5em-Sterne, Richtung und Dauer bei. Die Welle ist unabhängig von der
Textlänge immer `--k64` breit (64 px bei M). Sie läuft einmal vollständig
von links nach rechts über den Text. Der Grundton ist `--text`. Die Welle läuft
über `--text-3` bei 24 % und 76 % in ein helles beziehungsweise dunkles
Zentrum bei 43–57 %. Dort mischen sich in sRGB 45 % `--text-3` mit 55 %
`--surface`. Referenz ist die linke obere Variante des Nutzervergleichs vom
23.12.2026 ohne Kontur. Ausdrückliche Nutzerfreigabe vom 23.12.2026
für Core 0.35.1: Nur die bewegte Spitze darf kurzzeitig unter 4,5:1 fallen
(auf Weiß etwa 2:1). Bei erhöhtem Systemkontrast und in `.theme-high-contrast`
bleibt der Text einfarbig ohne Shimmer. Die Akzentfarbe der Sterne bleibt unabhängig.
Keine animierte Breite oder
Unschärfe. Der Shimmer verwendet die referenzierte Hintergrundbewegung
als spezifische Ausnahme mit lesbaren Theme-Farben. Bei schnellen Änderungen
gewinnt der neueste Stand.
Die 15 unveränderten isolierten SVGs inklusive SMIL folgen der bestätigten
Galerie. Motiv und Wiederholungszahl hängen nicht vom Aktionstext ab.
Reduced Motion unterbindet alle Übergänge und zeigt das statische Logo.
Forced Colors erhält lesbaren Text ohne Verlaufseffekt.

Beim Eintritt bestimmt der unsichtbare Volltext Breite und Umbruch. Die
animierten Zeichen liegen deckungsgleich darüber, inklusive Kerning. Beim
Wechsel zum Shimmer ändern sich deshalb weder Maße noch Zeichenpositionen.
Für verbundene arabische und syrische Schrift, mehr als 80 UTF-16-Codeeinheiten
oder fehlenden Intl.Segmenter erscheint das Label als Ganzes. Der Shimmer
bleibt aktiv. Bei einer laufenden Ausblendung ersetzt ein neuer Stand das Ziel
ohne die Wartezeit zu verlängern. Kehrt die sichtbare Aktion vor dem Ende der
Ausblendung zurück, blendet sie von der aktuellen Deckkraft aus wieder ein.
Nur eine neue ID blendet über. Ein später aufgelöster Text derselben ID
ersetzt den sichtbaren Text direkt, ein laufender Eintritt läuft dabei weiter.
