# Bodywork-Abgleich vom 03.12.2026

## Referenz und Verfahren

Geprüft wurden die neun Foundation-, elf Komponenten- und neun Musterabschnitte der [Bodywork-Dokumentation](https://tappqa.tobit.com/Bodywork/DesignSystem/), der öffentliche Paketumfang und die 39 Komponentenspezifikationen. Die Referenz enthält sowohl CSS-Klassen als auch wirksame Inline-Regeln und zustandsabhängige Werte im HTML. Ein häufiger Unterschied sind konstante Pixelmaße neben dichteabhängigen k-Tokens im selben Control.

| Datei beim Abruf | SHA-256 |
| --- | --- |
| index.html | 1d7d1fffe6a490a89cfc74b335f3f4254b2d27dc202c0efc7564dd52c7014fff |
| tobit-ds.css | 0f8eb4c12ae325e7c6318f3a24995614248aac0baa4ae2a3398bbbb94e7c606a |
| site.css | 18988e702be386de3e15f4252380eb47a87ee19bc1427eb3d853a5d12cfe70fa |

Der statische Storybook-Lauf öffnet jede Story in Chromium und WebKit. Die Interaktionssuite prüft die definierten Play-Schritte und die aktivierten Accessibility-Regeln. Der separate Vergleich unter `tooling/compare-bodywork.mjs` misst die dort einzeln aufgeführten Eigenschaften an korrespondierenden DOM-Elementen mit abgerufenem Original-HTML, Inline-Styles und Original-CSS. Er läuft bei S/M/L mit 1280 × 900 CSS-Pixeln und DPR 1. Er bewertet weder alle Pixel noch die Inhalte dynamischer Geschäftsdaten. Die Storybook-Akzentfarbe ist konfigurierbar; themeabhängige Farben müssen bei identischen Eingaben verglichen werden.

Reproduktion mit einem gebauten und laufenden Storybook und zwei lokal abgelegten Referenzdateien:

```sh
node tooling/compare-bodywork.mjs http://localhost:6006/ /path/to/index.html /path/to/tobit-ds.css
```

## Messergebnisse

Chromium 151.0.7922.34 und WebKit 26.5 lieferten für **34 Referenzpaare × 3 Dichten × 2 Engines = 204 Vergleiche** identische Werte für die jeweils aufgeführten CSS-Eigenschaften. Ein Vergleich umfasst beispielsweise Schriftgröße, Zeilenhöhe, Padding und Radius eines Buttons oder die Höhe einer Tabellenzeile. Die Einzelzuordnung steht im Vergleichsskript. Die visuellen Stichproben umfassten außerdem gefüllte und fokussierte SideKick-Eingaben, Tabellen mit Daten in drei Breiten und die farbigen Hinweise.

In WebKit bei Dichte S ist die editierbare zweizeilige SideKick-Fläche sowohl im Live-Bodywork als auch im Storybook **88,734375 px** hoch. Die statische Bodywork-Karte verwendet als Platzhalter einen Span. Dessen Zeilenbox ergibt eine um **1/64 px** geringere Gesamthöhe. Für den Vergleich mit dem bedienbaren Feld verwendet der Test deshalb Bodyworks originale Textarea. Es gibt keine numerische Toleranz für abweichende CSS-Werte.

Die Browser-Schriftprüfung lädt alle vier Roboto-Schnitte und die Regular-/Solid-Glocke aus Font Awesome 7. Sie kontrolliert außerdem die vererbte Schriftgröße an normalem Absatztext für alle drei Dichten. Der ausführbare Consumer-Test verwendet die gepackten Artefakte. Darin und im Storybook messen die Standard-Buttons bei M **37,390625 px** (Primary) und **39,390625 px** (Outline). Die Installation beim Kollegen war wegen ihres lokalen Backends nicht zugänglich. Die bekannte Höhe ist mit einer ungeschichteten Hostregel reproduzierbar.

## Komponentenbestand

| Bodywork | Öffentliche Komponenten | Befund und Grenze |
| --- | --- | --- |
| Buttons und Aktionen | Button, IconButton, SplitButton | Primär, Outline, Ghost, Danger, Disabled und Loading sind dargestellt. Pill/MD/SM gelten für Button. Bei M misst ein textbasierter Primary 37,390625 px und Outline 39,390625 px bei DPR 1. Der IconButton ist 42 × 42 px. Separater SplitButton-Import bringt das Popup mit. Die Menü-Hälfte übernimmt die Button-Typografie. |
| Ansichtswahl | SegmentedControl, Tabs | Schieber nutzt die Bodywork-Feder. Tabs behalten die bestätigten Layout-Varianten einschließlich Underline. Semantik und Tastaturvertrag der beiden Controls sind getrennt. |
| Freie Eingabe | TextField, TextArea | Ruhe, Fokus, Wert, Readonly, Fehler, Disabled und Hilfe/Zähler. Label-Position folgt dem Feldpadding, die beiden Hälften des schwebenden Labels können unterschiedliche Oberflächenfarben haben. Die Mindesthöhe des TextArea beträgt konstante 84 px. TextField zeigt Einheiten und den Prüfstatus mit Vorrang für Fehler. |
| Personensuche und Auswahl | SearchBox, ComboBox | Die ComboBox übernimmt die aktuellen Bodywork-Timings für Eintritt und Austritt (COMBO-011). Externe Treffer, Einzelauswahl und Mehrfachauswahl mit vorhandenen Stories. Kleine Hilfs- und Vorschlagstexte brauchen lesbaren Kontrast auch auf der aktiven Zeile. Bodyworks reine Suchpille und der Empfänger-Chip-Container haben unterschiedliche Anatomie. |
| Datum/Zeit | DateTimePicker | Der bestehende Wheel-Picker folgt PICKER-008. Bodyworks Monatsraster hat zusätzlich Tagesnavigation und andere Fokusziele. CalendarDatePicker ergänzt ein dauerhaft sichtbares Gregorianisches Raster mit vom Consumer vorgegebenem Wochenbeginn. [Spezifikation](calendar-date-picker/calendar-date-picker-specification.md). |
| Form-Controls | Checkbox, RadioGroup, Switch, Slider, Stepper | Checkbox-Markierung und Radiopunkt folgen Micro-Motion; Radio-Ring k20, Punkt k10. Switch-Track 42 × 24 px, Knopf k18, Verschiebung 18 px. Slider-Thumb folgt der neuen Hover-Skalierung. RangeSlider ergänzt zwei begrenzte Griffe. AnimatedNumber animiert Ziffern in formatierten Werten. |
| Listen und Flächen | Card, List | Vorhanden sind Card-Header und kompositionelle Listeneinträge mit Aktion, Beschreibung, Status oder Avatar. Lift, Icon und Hover verwenden die Referenz-Timings. Eine klickbare Card ist durch CARD-003 als eigenständige Variante ausgeschlossen. ExpandableContent und Timeline decken diese Muster ab. |
| Medien | Avatar, AvatarGroup | Bild/Initialen, Größenvarianten, optionale Kennzeichnung, gestapelte Gruppe und Überlauf. ImageGallery ergänzt ein Raster mit bis zu vier Kacheln, Masonry und einen kontrollierten Detail-Slot mit geordneter Navigation. |
| Daten | DataTable, Progress, Spinner, Skeleton | Neue native Tabelle mit appgesteuerter Sortierung, Auswahl der geladenen Seite, Pagination und Detailansichten bei 760/520 px. Fortschritt, unbestimmtes Laden und Layout-Platzhalter haben eigene Semantik. Der Skeleton-Shimmer bewegt eine Ebene linear per Transform (SKEL-005). Die Bewegung einer Kennzahl bleibt eigenständig. |
| Disclosures | Accordion, AccordionGroup | Standalone, Grouped, Wrapped, Liste und verschachtelte Gruppe sind als Stories vorhanden. Die kontrollierte Suche sitzt im aktiven Kopf als Geschwisterelement des nativen Triggers. Der Consumer behält den Wert. Der aktualisierte Disclosure-Effekt nutzt eine Feder auf der sichtbaren Bewegung (ACC-005). |
| Navigation | Breadcrumb, Pagination | Breadcrumb für Hierarchie und Pagination für seitenweises Laden. Bereichs-/Seitengrößenbeschriftung liegt bei DataTable. SetupAssistant und CommandPalette haben getrennte, dokumentierte Bedienverträge. |
| Status | Badge, Banner, MessageBox | Statisches Badge, persistentes Banner und drei MessageBox-Töne. Statische MessageBox hat Hinweis-Semantik; ein explizit dringender dynamischer Hinweis darf ein Alert sein. Tag, ReactionChip und VerificationBadge decken ihre jeweiligen Bedeutungen ab. |
| Overlays und Feedback | Popup, PopupList, Tooltip | Popup und Dropdown sind benutzbar. Tooltip ergänzt die Referenz um bestätigte Fokus-/Touch-Bedienung. ContextMenu und ToastQueue haben eigene Fokus- und Lebenszyklusverträge. Der generische Dialog und Drawer bleiben zurückgestellt. |
| KI-Eingabe und Editoren | RichTextEditor, MessageComposer, SideKickInput, MarkdownEditor | Ein-/zweizeilige Eingabe, gefüllte und leere Zustände, Fokus, Expansion, Zehn-Zeilen-Grenze, Anhänge, Vorschläge, Diktat und Sprachaufnahme. SideKick übernimmt Core-Geometrie. Ein vollständiger Mail-Composer hat zusätzliche Versand- und Entwurfszustände. Für MarkdownEditor existiert in Bodywork keine identische Toolbar als Vergleichsobjekt. |
| Zusammenarbeit und Layout | TeamTalkInput, AppLayout | Teilnehmerwahl und Eingabe sind verfügbar. Die TeamTalk-Seitenfläche ist ein eigenes Produktmuster. AppLayout besitzt einen bestätigten Navigation-/Footer-Vertrag. Die vierteilige Bodywork-Arbeitsansicht enthält daneben fachliche Listen-, Lese- und Kontextinhalte. |

## Bestätigte Erweiterungen

Die zuvor als offen geführten Fragen sind in
[Entscheidungen A1–C8](bodywork-implementation-decisions-2026-12-03.md)
festgehalten. Für die neu ausgelieferten Bausteine liegen die
Spezifikationen, Readiness-Bewertungen und Storybook-Verweise unter
`docs/03-components/`. Die [Business-Spezifikationen](business-pattern-specifications.md)
verlinken alle acht Adapter und ihre jeweiligen UI-Verträge.

Der erweiterte Vergleich misst 42 Referenzpaare bei drei Dichten in Chromium
und WebKit. Alle 252 Vergleiche der dokumentierten CSS-Eigenschaften stimmen
überein. Dazu gehören die Schaltfläche für die Dateiauswahl und der numerische
Suffix. Der historische 34-Paare-Lauf oben bezieht sich auf den vorherigen
Arbeitsstand. Der vollständige statische Storybook-Lauf enthält 223 Stories.

Der eigenständig gestaltete Medienviewer hat in Bodywork keine belegte
Detailfläche. ImageGallery löst Auswahl, Anzahl und Navigation auf und
stellt den Detailinhalt über einen Slot bereit. Die Anwendung liefert
dessen Oberfläche. Der generische Dialog und der Drawer waren ausgenommen.
Eine vollständige Pixelparität für alle Zustände und manuelle Prüfungen mit
Screenreader und Mobilgeräten bleiben eigene Abnahmeschritte.
