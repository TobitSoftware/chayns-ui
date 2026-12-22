---
{
 "name":"ActivityDisclosure",
 "package":"@chayns-ui/core",
 "category":"Core",
 "status":"implemented",
 "useWhen":["Disclose completed steps and optional details below a response."],
 "doNotUseWhen":["A percentage, editable workflow or application data source is needed."],
 "alternatives":["Progress","Accordion"],
 "combinations":["MessageBubble"],
 "sourceReferences":["design-review.md","activity-disclosure-readiness-assessment.md"],
 "checkedOn":"2026-12-15",
 "stories":["Core/ActivityDisclosure:Completed","Core/ActivityDisclosure:Sequence","Core/ActivityDisclosure:Details"]
}
---

# ActivityDisclosure

ACTIVITY-002 bis -005. Der [Designabgleich](design-review.md) und die
Nutzerentscheidung vom 15.12.2026 ersetzen die kombinierte Fassung.

## API und Zustand

`actions: readonly ActivityAction[]` enthält abgeschlossene Schritte in Zeitfolge.
Eindeutige stabile `id: string` und aufgelöstes `label: string` sind Pflicht.
`completedLabel: string` ist die vollständige lokalisierte Zusammenfassung
inklusive Plural. Optionales durationLabel (string) enthält die bereits
lokalisierte Dauer. Leere oder fehlende Dauer entfällt, sonst trennt ein
Mittelpunkt wie in der Referenz. Beides gehört zum Button-Namen. Keine leeren IDs oder Labels. Leere Liste
ergibt keine Ausgabe. Verstöße in Laufzeitdaten werfen nicht (ACTIVITY-007),
sondern warnen in der Entwicklung ohne Inhalte. Schritte mit doppelter oder
fehlender ID bleiben sichtbar und nach Reihenfolge getrennt. Ein Schritt ohne
Text entfällt samt Details. Ohne completedLabel oder ohne benannten Schritt
gibt es keine Ausgabe, weil der Schalter keinen Namen hätte (ACTIVITY-008). Die Anwendung verantwortet Platzierung, Zeit und Fehler.

`details?: ReactNode` liegt unter dem jeweiligen Text außerhalb des Buttons.
Ohne Inhalt (null, undefined, Boolean oder leerer String) bleibt der Schritt
reiner Text. Sonst schaltet sein Text mit Chevron den Detailbereich wie ein
eigenständiges Accordion. Kein Auswerten oder Formatieren der Inhalte.
Die Anwendung verantwortet Semantik, Fokus und Reflow ihres Inhalts.
Alle Schalter sind initial geschlossen. Die Schritte bleiben über ihre IDs
unabhängig geöffnet, auch beim Schließen und Wiederöffnen des Verlaufs.
Neue Nachricht per neuem React-Key. Keine öffentlichen Compound Parts.

## Semantik und Bedienung

Der native Zusammenfassungsbutton erhält Ref und kompatible Button-Props
inklusive disabled. type, children, dangerouslySetInnerHTML, aria-expanded
und aria-controls sind intern. onClick zuerst, preventDefault bricht ab.
Alle Schalter haben type=button, aria-expanded und aria-controls mit eigener ID.
Enter, Leertaste oder Klick schalten um. Der Fokus bleibt am auslösenden
Button. DOM-Reihenfolge zuerst Zusammenfassung, dann geordnete Liste mit
Schaltern und Inhalten. Geschlossene Panels sind inert und aria-hidden.
Keine Live-Region. Ohne Sterne und Shimmer.

## Darstellung

Der Kopf öffnet nach unten. --fs-caption, --k16 Zeilenhöhe, --text-3,
bei Hover --hover und --text für die Anzahl, Dauer immer --text-3.
Radius 10, --sp-1 und --sp-2 Innenabstand. Links steht der --k10 Chevron
auf --k12 Breite mit --k6 Abstand, Drehung von rechts nach unten.
Zeitleiste darunter in --fs-meta, --k20 Zeilenhöhe und --text-2.
Achse mittig unter dem Chevron, --k7 Punkte an der ersten Zeile in --accent
(Fallback der Referenz), Verbindung mit 35 % Deckkraft. --k8 Zeilenabstand
inklusive der vergrößerten Klickflächen. Der Chevron eines Schritts bleibt
rechts vom Text. Wie im Kopf nutzt er fa-chevron-right auf --k12 Breite
in --k10 und dreht sich beim Öffnen um 90° nach unten (ACTIVITY-006).
Schritte ohne Details haben keinen Chevron.
Alle Schalter mindestens 24 CSS-Pixel, Umbruch auch in langen Wörtern.
Globale Dichte. Kein Rahmen. Fokus über --focus-ring-size und --accent.
Beide Ebenen nutzen die bisherige Chevron-Drehung mit --dur-spring und
--spring-default sowie grid-template-rows und opacity mit --dur-short und
--ease-enter. Reduced Motion deaktiviert alle Übergänge.
