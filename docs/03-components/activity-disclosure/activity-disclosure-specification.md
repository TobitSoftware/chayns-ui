---
{
 "name":"ActivityDisclosure",
 "package":"@chayns-ui/core",
 "category":"Core",
 "status":"implemented",
 "useWhen":["Show the current SideKick action and disclose earlier actions."],
 "doNotUseWhen":["A percentage, editable workflow or application data source is needed."],
 "alternatives":["Progress","Accordion"],
 "combinations":["MessageBubble"],
 "sourceReferences":["design-review.md","activity-disclosure-readiness-assessment.md"],
 "checkedOn":"2026-12-15",
 "stories":["Core/ActivityDisclosure:Running","Core/ActivityDisclosure:Completed","Core/ActivityDisclosure:Sequence","Core/ActivityDisclosure:LongLabels"]
}
---

# ActivityDisclosure

ACTIVITY-001 und -002. Der am 15.12.2026 bestätigte [Entwurf](design-review.md)
und die dort verlinkte SideKick-Galerie ersetzen die fehlende Bodywork-Vorlage.
Die Komponente zeigt Daten an. Sie verarbeitet keine Anfragen oder fachlichen
Ereignisse. Keine Compound Parts, lokalen Größen oder Ereignistypen.

## API und Zustand

`actions: readonly ActivityAction[]` enthält chronologisch sortierte Einträge
mit eindeutiger stabiler `id: string` und aufgelöstem `label: string`.
Der letzte Eintrag ist aktuell, die davor stehen in einer geordneten Liste.
Mit `completedLabel?: string` liefert die Anwendung den vollständig übersetzten
Abschlusstext einschließlich Anzahl und Pluralform. Dann stehen alle Aktionen
in der Liste, die Sterne ruhen und der Shimmer endet. Die Anwendung entscheidet
über Abschluss, Abbruch, Fehler und Texte. Leere Liste ergibt keine Ausgabe.
Keine leeren Labels oder doppelten IDs. Neue Sequenz per React-Key.

Der intern geschlossene Aufklapper behält beim Ergänzen und Abschließen den
Öffnungszustand. Ohne Historie bleibt die Zeile ohne Chevron und ohne
Bedienung. Der native Button ist das primäre Control für Ref, className,
id, Events, disabled und kompatible native Props. Type, children, HTML,
aria-expanded und aria-controls gehören der Komponente. Consumer-onClick
zuerst, preventDefault bricht ab. Die umgebende div dient nur dem Layout.
Enter und Leertaste schalten um, keine Fokusbewegung. Die Liste enthält
nur Text und ist geschlossen aria-hidden. Der aktuelle Volltext ist als
zugänglicher Name und höfliche Statusmeldung verfügbar. Keine Ankündigung
von Einzelbuchstaben, Verlauf, Shimmer oder Sternen.

## Darstellung und Motion

Die Zeile nutzt --k26 für das Logo, --k10 Abstand, --k44 Mindesthöhe,
--fs-bodyl, --text und --accent, die History --fs-body und --text-2.
Dichte global über --u. Umbruch auch in langen Wörtern, keine Breitenmessung.
Hover mit --hover, Radius 10, Fokus über sichtbare Outline. Chevron wie bei
ExpandableContent mit --dur-spring und --spring-default. Dynamische Höhe
über grid-template-rows, Opacity mit --dur-short und --ease-enter.
Neue Listeneinträge erscheinen an ihrer Position, vorhandene IDs bleiben
stabil. Vollständige Liste bei erneutem Öffnen ohne gestaffelte Wiederholung.

Referenz für den Kopf ist textB der Galerie mit Ausblenden, 28 ms Versatz
je Graphem, 450 ms Eintritt aus 5 px und anschließender Lichtwelle
(100 Grad, 40/50/60 %, 250 %, 2,2 s linear). Keine animierte Breite oder
Unschärfe. Der Shimmer verwendet die referenzierte Hintergrundbewegung
als spezifische Ausnahme mit lesbaren Theme-Farben. Bei schnellen Änderungen
gewinnt der neueste Stand. Der Abschluss blendet ohne Shimmer ein.
Die 15 unveränderten isolierten SVGs inklusive SMIL folgen der bestätigten
Galerie. Motiv und Wiederholungszahl hängen nicht vom Aktionstext ab.
Reduced Motion unterbindet alle Übergänge und zeigt das statische Logo.
Forced Colors erhält lesbaren Text ohne Verlaufseffekt.

Beim Eintritt hält ein temporärer Wortcontainer zusammengehörige Zeichen in
derselben Zeile, solange Platz ist. Für verbundene arabische und syrische
Schrift, mehr als 80 UTF-16-Codeeinheiten oder fehlenden Intl.Segmenter
erscheint das Label als Ganzes. Der Shimmer bleibt aktiv. Bei einer laufenden
Ausblendung ersetzt ein neuer Stand das Ziel ohne die Wartezeit zu verlängern.
