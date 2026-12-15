# SideKick-Aktivität

**Bestätigter Entwurf · 15.12.2026** · ActivityDisclosure. Für diese
Interaktion gibt es laut Auftrag keine Bodywork-Vorlage. Die bestehende
[Accordion-Komponente](../accordion/accordion-specification.md) ist eine
Referenz für das Aufklappen. Den Umfang legt die [Specification](activity-disclosure-specification.md) fest.

## Getrennte Anzeige · 15.12.2026

Der [SideKick-Klickprototyp](https://tappqa.tobit.com/Bodywork/Sidekick/#/chat/auth)
und die Designeransicht vom 15.12.2026 präzisieren den ursprünglichen Entwurf.
Geprüft wurden die ausgeklappte Antwort in Safari sowie die Abläufe
`runWork`, `workHTML` und `wsHTML` in app.js (20261215k).

Während der Vorbereitung stehen die drei Sterne neben dem aktuellen Text.
Keine Liste, kein Chevron, kein Hover und kein Tab-Stopp. Nur den vollständigen
aktuellen Text höflich ankündigen. Der Wechsel der Aktion darf weder den Fokus
verschieben noch die Sterne neu starten. Bestehende Regeln für Shimmer,
Zeilenumbruch und reduzierte Bewegung bleiben erhalten.

Am Ende der fertigen Antwort steht der zunächst geschlossene Schalter.
Die Anwendung liefert die lokalisierte Anzahl einschließlich Pluralform und
kann später die formatierte Dauer ergänzen. Auch bei einem Schritt gilt die
Anzahl gemäß Auftrag. Der Prototyp zeigt in diesem Sonderfall den Schrittnamen.
Keine zusätzliche Zeitmessung in Core. Keine Uhrzeit oder eigene Nachrichtenblase.

Ein nativer Button mit aria-expanded und aria-controls schaltet per Klick,
Enter oder Leertaste die chronologische Liste darüber um. Der Fokus bleibt
am Schalter. Geschlossene Inhalte sind für Tastatur und Screenreader verborgen.
Linie und Punkte sind dekorativ. Bei mehrzeiligen Einträgen und Quellen
gehört der Punkt zur ersten Textzeile. Die vier Domains der Referenz sind
nicht interaktive Textmarken. Das Stylesheet app.css (20261215l) lieferte
beim separaten Abruf HTTP 404. Aus dem Screenshot wurden keine Pixelwerte abgeleitet.

Die ergänzende Entscheidung vom 15.12.2026 ersetzt die fest dargestellten
Quellen durch frei befüllbare Details. Jeder Schritt mit Details verwendet
den gleichen Chevron und das gleiche Öffnungsverhalten wie der Verlauf.
Die Token-Zuordnung folgt der bestätigten Übernahme der bestehenden
Aktivitätsanzeige mit Body für die Schritte und Meta für den Abschluss.

## Originale aus den Kacheln

Am 15.12.2026 aus der [SideKick-Galerie](https://chayns.space/99820-12167/code/Frontend/index.html?isWidget=true&siteId=99820-12167&translang=de&id=icKff1kP&OS=webshadow&lang=de&customLink=icKff1kP)
ausschließlich die 15 in der Kachelliste referenzierten SVGs aus window.SVGS
dekodiert. Alle Dateien sind unverändert, als XML geprüft und in Chromium als
Bilder dekodiert. Die Dauer in data-dauer entspricht jeweils der Galerie.

| Original | Durchlauf | 2–4 Durchläufe |
| --- | ---: | ---: |
| [01-Funkeln](../../../packages/core/src/components/activity-status/stars/SideKick-01-Funkeln.svg) | 2 s | 4–8 s |
| [02-Puls](../../../packages/core/src/components/activity-status/stars/SideKick-02-Puls.svg) | 2 s | 4–8 s |
| [03-Drehen](../../../packages/core/src/components/activity-status/stars/SideKick-03-Drehen.svg) | 1,6 s | 3,2–6,4 s |
| [04-Umkreisen](../../../packages/core/src/components/activity-status/stars/SideKick-04-Umkreisen.svg) | 2,8 s | 5,6–11,2 s |
| [05-Aufbauen](../../../packages/core/src/components/activity-status/stars/SideKick-05-Aufbauen.svg) | 2,4 s | 4,8–9,6 s |
| [06-Lichtlauf](../../../packages/core/src/components/activity-status/stars/SideKick-06-Lichtlauf.svg) | 1,8 s | 3,6–7,2 s |
| [07-Hüpfen](../../../packages/core/src/components/activity-status/stars/SideKick-07-Hüpfen.svg) | 1,4 s | 2,8–5,6 s |
| [08-Wiegen](../../../packages/core/src/components/activity-status/stars/SideKick-08-Wiegen.svg) | 2,5 s | 5–10 s |
| [09-Formwandel](../../../packages/core/src/components/activity-status/stars/SideKick-09-Formwandel.svg) | 3,2 s | 6,4–12,8 s |
| [10-Verschmelzen](../../../packages/core/src/components/activity-status/stars/SideKick-10-Verschmelzen.svg) | 3,6 s | 7,2–14,4 s |
| [11-Karussell](../../../packages/core/src/components/activity-status/stars/SideKick-11-Karussell.svg) | 4 s | 8–16 s |
| [12-Tausch](../../../packages/core/src/components/activity-status/stars/SideKick-12-Tausch.svg) | 4,5 s | 9–18 s |
| [13-Wenden](../../../packages/core/src/components/activity-status/stars/SideKick-13-Wenden.svg) | 3,3 s | 6,6–13,2 s |
| [14-Umlaufbahn](../../../packages/core/src/components/activity-status/stars/SideKick-14-Umlaufbahn.svg) | 3,6 s | 7,2–14,4 s |
| [15-Punkte](../../../packages/core/src/components/activity-status/stars/SideKick-15-Punkte.svg) | 7 s | 14–28 s |

Der Start ist zufällig. Jede ausgewählte Animation läuft zufällig zwei,
drei oder vier vollständige Zyklen, unabhängig von der Art des Ereignisses.
Die Vorschau der Galerie verwendet drei bis vier und ist dafür keine Vorgabe.
Wechsel am neutralen Endbild, ohne Überblendung oder Zwischenbild. Bei
Abschluss sofort stoppen, auch wenn „Punkte“ sonst noch bis zu 28 s liefe.

Für die Integration die SVGs isoliert halten. Mehrere enthalten gleichnamige
IDs und globale CSS-Selektoren. „Formwandel“ animiert Pfaddaten mit SMIL.
Das Abschalten von CSS-Keyframes allein genügt daher bei Reduced Motion nicht.
Ein statisches Original ohne Animation und ohne Wechsel-Timer vermeidet das.
Die Originalfarbe #208092 bleibt im dekorativen Bild erhalten.
Der bestätigte Entwurf mischt alle 15 Motive je Runde und verhindert
gleiche Motive am Rundenwechsel. Drei Runden wurden in Chromium auf
Vollständigkeit, Wiederholungszahlen und Wechsel geprüft, außerdem Enter und
Reduced Motion. Der Abschluss zeigt die Anzahl mit aufklappbarem Verlauf.
