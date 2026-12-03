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
| Freie Eingabe | TextField, TextArea | Ruhe, Fokus, Wert, Readonly, Fehler, Disabled und Hilfe/Zähler. Label-Position folgt dem Feldpadding, die beiden Hälften des schwebenden Labels können unterschiedliche Oberflächenfarben haben. Die Mindesthöhe des TextArea beträgt konstante 84 px. Einheiten-Suffix und laufende Feldvalidierung haben noch keinen bestätigten Slot-/Statusvertrag. |
| Personensuche und Auswahl | SearchBox, ComboBox | Die ComboBox übernimmt die aktuellen Bodywork-Timings für Eintritt und Austritt (COMBO-011). Externe Treffer, Einzelauswahl und Mehrfachauswahl mit vorhandenen Stories. Kleine Hilfs- und Vorschlagstexte brauchen lesbaren Kontrast auch auf der aktiven Zeile. Bodyworks reine Suchpille und der Empfänger-Chip-Container haben unterschiedliche Anatomie. |
| Datum/Zeit | DateTimePicker | Der bestehende Wheel-Picker folgt PICKER-008. Bodyworks Monatsraster hat zusätzlich Tagesnavigation und andere Fokusziele. PICKER-013 bestätigt das zusätzliche Monatsraster. Die Einbettung und der Wochenbeginn stehen im [Design Review](date-time-picker/month-grid-design-review.md). |
| Form-Controls | Checkbox, RadioGroup, Switch, Slider, Stepper | Checkbox-Markierung und Radiopunkt folgen Micro-Motion; Radio-Ring k20, Punkt k10. Switch-Track 42 × 24 px, Knopf k18, Verschiebung 18 px. Slider-Thumb folgt der neuen Hover-Skalierung. Der öffentliche Slider hat einen Griff. Zwei Griffe und das rollende Zahlenwerk sind zusätzliche Verträge. |
| Listen und Flächen | Card, List | Vorhanden sind Card-Header und kompositionelle Listeneinträge mit Aktion, Beschreibung, Status oder Avatar. Lift, Icon und Hover verwenden die Referenz-Timings. Eine klickbare Card ist durch CARD-003 als eigenständige Variante ausgeschlossen. Weitere Muster sind begrenzter Inhalt mit Aufklappen und die Objekt-Timeline. |
| Medien | Avatar, AvatarGroup | Bild/Initialen, Größenvarianten, optionale Kennzeichnung, gestapelte Gruppe und Überlauf. Bildraster mit bis zu vier Kacheln, Masonry und Detailbetrachtung sind zusätzliche Muster. |
| Daten | DataTable, Progress, Spinner, Skeleton | Neue native Tabelle mit appgesteuerter Sortierung, Auswahl der geladenen Seite, Pagination und Detailansichten bei 760/520 px. Fortschritt, unbestimmtes Laden und Layout-Platzhalter haben eigene Semantik. Der Skeleton-Shimmer bewegt eine Ebene linear per Transform (SKEL-005). Die Bewegung einer Kennzahl bleibt eigenständig. |
| Disclosures | Accordion, AccordionGroup | Standalone, Grouped, Wrapped, Liste und verschachtelte Gruppe sind als Stories vorhanden. Die kontrollierte Suche sitzt im aktiven Kopf als Geschwisterelement des nativen Triggers. Der Consumer behält den Wert. Der aktualisierte Disclosure-Effekt nutzt eine Feder auf der sichtbaren Bewegung (ACC-005). |
| Navigation | Breadcrumb, Pagination | Breadcrumb für Hierarchie und Pagination für seitenweises Laden. Bereichs-/Seitengrößenbeschriftung liegt bei DataTable. Setup-Assistent und Command Palette sind eigene Interaktionsmuster. |
| Status | Badge, Banner, MessageBox | Statisches Badge, persistentes Banner und drei MessageBox-Töne. Statische MessageBox hat Hinweis-Semantik; ein explizit dringender dynamischer Hinweis darf ein Alert sein. Entfernbare Tags, Reaktionen und Verifizierungskennzeichen haben andere Bedeutung. |
| Overlays und Feedback | Popup, PopupList, Tooltip | Popup und Dropdown sind benutzbar. Tooltip ergänzt die Referenz um bestätigte Fokus-/Touch-Bedienung. Context Menu und Toast-Warteschlange benötigen eigene Fokus- und Lebenszyklusverträge. Dialoge und Drawer wurden vom Nutzer zurückgestellt. |
| KI-Eingabe und Editoren | RichTextEditor, MessageComposer, SideKickInput, MarkdownEditor | Ein-/zweizeilige Eingabe, gefüllte und leere Zustände, Fokus, Expansion, Zehn-Zeilen-Grenze, Anhänge, Vorschläge, Diktat und Sprachaufnahme. SideKick übernimmt Core-Geometrie. Ein vollständiger Mail-Composer hat zusätzliche Versand- und Entwurfszustände. Für MarkdownEditor existiert in Bodywork keine identische Toolbar als Vergleichsobjekt. |
| Zusammenarbeit und Layout | TeamTalkInput, AppLayout | Teilnehmerwahl und Eingabe sind verfügbar. Die TeamTalk-Seitenfläche ist ein eigenes Produktmuster. AppLayout besitzt einen bestätigten Navigation-/Footer-Vertrag. Die vierteilige Bodywork-Arbeitsansicht enthält daneben fachliche Listen-, Lese- und Kontextinhalte. |

## Offene Implementierungsentscheidungen

| Fehlendes Muster | Bereits aus der Referenz bestimmt | Vor Freigabe zu entscheiden |
| --- | --- | --- |
| Numerische Einheit, Validierungsstatus | Position der Einheit sowie Busy-Markierung und Hilfetext | Welche Einheiten als zugängliche Beschreibung dienen, Verhältnis von Prüfstatus zu Error/Counter |
| Bereichsslider, rollende Zahl | Zwei Grenzwerte; Ziffern rollen auf kürzestem Weg, ohne Animation bei Reduced Motion | Überkreuzen der Griffe und Tastaturschritte; Übergabe bereits formatierter Zahlen, Vorzeichen und Trennzeichen |
| Datei-Upload | Auswahlbutton plus Drop-Zone; je Datei Name, Größe und Zustand | Kontrollierte Dateiidentität, Prüfung, Abbruch, Retry und Zuständigkeit für Transport |
| Expandable Content, Timeline | Ghost-Auslöser, Ereignis mit Akteur und Zeitpunkt | Kürzungsgrenze und Fokus beim Schließen; Link-/Actor-Vertrag eines Eintrags |
| Bildraster, Masonry, Bilddetail | Raster bis vier Bilder; Masonry für freie Bildreihenfolge | Accessible Names, Zählweise verdeckter Bilder und Navigation im Detail |
| Setup-Assistent, Command Palette | Feste Schrittfolge; globaler Schnellzugriff mit sichtbaren Alternativen | Rücksprung zu abgeschlossenen Schritten; Ownership von Tastenkürzel, Befehlen und Navigation |
| Status- und Reaktionschips | Verifikation bei bestätigter Identität; Tags mit Entfernen; Reaktion mit Zähler | Änderungsvorschläge, Identitätsnachweis und zugängliche Namen der einzelnen Aktionen |
| Bereichszustände, Toast, Context Menu | Empty/Loading/Error/Partial/Offline; drei sichtbare Toasts, Pause bei Hover/Fokus/inaktivem Fenster; destruktive Menüaktion zuletzt | Öffentliche Zusammensetzung und Retry-Vertrag; Timer-/Ankündigungsregeln; Kontextauslöser und Fokus-Rückgabe |
| Produktmuster | Acht Spezifikationsentwürfe mit typisierten Consumer-Adaptern | Fachliche Entscheidungen und komponentenspezifische Abnahme gemäß [Business-Spezifikationen](business-pattern-specifications.md) |

Die Build- und Browserprüfungen decken die ausführbaren Stories ab. Für eine allgemeine Paritätsfreigabe fehlen unter anderem die offenen Muster, ein vollständiger Vergleich aller visuellen Zustände bei identischen Daten und Themen sowie manuelle Screenreader- und Geräteabnahmen.

## Ableitbare Technik und fachliche Entscheidungen

- **Bereichsslider.** Zwei separat benannte Griffe mit konstanter Tab-Reihenfolge
  lassen sich aus dem zugänglichen Slider-Muster ableiten. Einfache Pointer-Bedienung
  muss auch ohne Ziehen möglich sein. Die fachliche Wahl zwischen begrenzten,
  überkreuzbaren oder getauschten Griffen bestimmt den Wertevertrag.
  [WAI-ARIA Slider mit mehreren Griffen](https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/)
  · [WCAG 2.2 zu Ziehbewegungen](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
- **Dateiauswahl.** Ein zugänglich beschriftetes natives Dateifeld mit sichtbarem
  Auswahlknopf bietet denselben Einstieg wie die Drop-Zone. Das Produkt entscheidet,
  wann übertragen wird, welche Daten geprüft werden und wer Fehler, Abbruch oder
  Wiederholung verantwortet. Die bestätigten Consumer-Adapter sind der Ausgangspunkt
  für die Vertragsentwürfe.
- **Rollende Zahl.** Bodywork bestimmt Ziffernfolge, Bewegungsrichtung und Timing.
  Das bestehende Lokalisierungsprinzip legt nahe, formatierten Text vom Consumer
  zu erhalten und den identischen Endwert zugänglich auszugeben. Der Umfang der
  Animation für Vorzeichen, Gruppen und Zahlensysteme bleibt im Design Review.
- **Business-Muster.** Bodywork bestimmt sichtbare Zustände und ihre Anordnung.
  Native Semantik, Fokus, Texte und technische Adapter sind im Rahmen der
  bestätigten Regeln spezifizierbar. Versand, Rollen, Freigaben, Fristen und
  Konfliktauflösung brauchen fachlich bestätigte Zustandswechsel.
