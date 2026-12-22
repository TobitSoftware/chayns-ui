# SideKick Server – Prüfung vom 16.12.2026

Bestätigte Entscheidungen für die Administration. Die Bodywork-Startseite lieferte HTTP 404. Grundlage sind die Referenzen der Komponenten, die Token-Quellen und die Tests.

| Punkt | Bestand und Grenze | Bestätigter Umfang |
| --- | --- | --- |
| 1 | COLOR-007 und COLOR-008 setzen eine globale Umgebung voraus. Die Token-Baseline setzt Typografie und Skalierung auf dem Dokument. PopupList und ContextMenu verwenden Popup. Eigenständige Portale haben auch Tooltip, ComboBox, SearchBox, DateTimePicker, ComposerMenu und RichTextEditor. | ThemeScope als Anwendungsgrenze mit scoped.css und internem Portalziel. ContextMenu.contentProps erreicht Popup.Content. |
| 2 | EntityPicker in Business 0.7.0 unterstützt lokale Daten, asynchrone Suche mit AbortSignal und Personenfilter. SearchBox zeigt ausgewählte Treffer deaktiviert. TeamTalkInput hat eine interne Auswahl. | Zusätzliche Zuweisung über assignment mit abbrechbarem onAdd, nativem Button pro Treffer, lokalisierten Zuständen und ausgeblendeten Zuordnungen. |
| 3 | Kein dedizierter ColorPicker. | Kontrolliertes Hex-Format mit optionalem abschließendem Alpha-Byte, Outline-Button, Popup, Vorgaben, nativem Farbfeld, validiertem TextField und optionalem Slider. |
| 4 | FileUpload deckt die Dateiauswahl ab. | ImageCrop für Datei oder URL mit aus outputSize abgeleitetem Ausschnitt, Verschieben per Zeiger und Pfeiltasten, Zoom 1–4 über Slider und +/- sowie PNG-Export in Zielgröße. |
| 5 | Badge klassifiziert, Progress zeigt Fortschritt. Die Kosten sind ein Messwert. | Eigenständige ValueScale als meter mit lokalisiertem Namen und Wert sowie wiederholtem Inhalt für erreichte Stufen. |
| 6 | DataTable steuert responsive Sichtbarkeit per priority und detail. Reihenfolge kommt von außen. Switch verlangt standardmäßig sichtbaren Text. | Switch.hideLabel bei weiterhin verpflichtendem Text sowie DataTable.actionLabel für einen visuell verborgenen Spaltenkopf und Platz für die Spur des Schalters auch bei geringer Breite. |
| 7 | SearchBox hat eine Vorschlags- und Mehrfachauswahl. ACC-012 definiert die Suche im Accordion-Kopf. | Pille des Kopfes für ein kontrolliertes TextField mit type=search, Löschaktion und Escape übernehmen. |
| 8 | Icon unterstützt Regular und Solid sowie Marken und eigene Symbole. | Dekoratives ComboBox.Option.icon auch im Einfachauslöser und feste Vorschau per iconStyle für Regular, Solid, Light, Duotone Solid und Sharp Solid. |
| 9 | Bei activeLabelOnly bleiben inaktive Beschriftungen zugänglich. | Lokalisiertes count pro Segment als kleines neutrales Badge einschließlich Null und zugänglicher Ansage. |
| 10 | Header-Slots verbieten eigene Buttons und Links. Accordion.Head.search ist ein separates Geschwisterelement. | Die Kopfregel bleibt bestehen. Aktionen gehören in Accordion.Content. |
| 11 | [Skeleton](skeleton/skeleton-usage.md) ist dekorativ. Ein benannter Bereich hält aria-busy bis zum Daten- oder Fehlerzustand. | Durch das vorhandene Muster abgedeckt. |
| 12 | [List](list/list-usage.md) erlaubt virtuelle Fenster mit nativen ul/li-Elementen und stabilen IDs. | Adapter in der Anwendung. Keine neue Library-Abhängigkeit. |

## Browserprüfung

In Chromium und WebKit wurden zwei unabhängige App-Bereiche mit 360 px
Viewport geprüft. Beim offenen ColorPicker wechselten Farbmodus, Akzent und
Dichte. Der Fokus blieb erhalten. Der zweite Bereich und die Host-Typografie
änderten sich nicht. Für ImageCrop wurden Tippen, Ziehen und PNG-Export mit
1024 × 1024 Pixeln geprüft. Die Integration in die tatsächlichen
createDialog-Hosts und die manuelle Screenreader-Abnahme stehen separat aus.

## Nachprüfung am 22.12.2026

Geprüft mit lokalem Core (Paketversion 0.33.0) und Google Chrome 159.
Die Prüfung verwendet die UI-Bibliothek und die gebauten Styles. Der
SideKick-Server und dessen Speicherpfade sind nicht Teil dieses Repositories.

| Bereich | Anpassung in der Administration | Laufzeitprüfung |
| --- | --- | --- |
| Wissen, Press to Prompt, Systemprompts | [AccordionGroup.reorder](accordion-group/accordion-group-usage.md) pro Gruppe verwenden. Alte Drag-Handler entfernen. Eindeutige IDs und identische Reihenfolge für Props und Kinder liefern. Entwürfe und gesperrte Positionen über canMove schützen. Erst nach Speichererfolg umsortieren. | Im isolierten Altbeispiel kamen dragstart und drop in beiden Richtungen an. Die Ursache des ausgebliebenen Drops in der Anwendung bleibt offen. Der neue Griff nutzt Pointer Capture. Drei Geschwister, offener mittlerer Inhalt, Kontextmenü, beide Richtungen mit echter Mausbewegung, Escape, Scrollrand und emulierte Touch-Eingabe geprüft. |
| Schmale Köpfe | [Aktionen](accordion/accordion-usage.md) als Geschwister des Schalters belassen. Keine feste Kopfhöhe vorgeben. | 207 px Gruppe bei 412 px Fensterbreite, Titel mit sichtbaren und ausgeblendeten Aktionen. |
| Modellkosten | [ValueScale fixedWidth](value-scale/value-scale-usage.md) mit lokalisiertem Wertetext und einheitlichem max. | Bodywork Sidekick #/settings/models, app.js und app.css. 0, 3 und 5 von 5 in DataTable bei Light, Dark und hohem Kontrast. |
| Menü | Bei einer Aktion [IconButton](context-menu/context-menu-usage.md) direkt einsetzen. | Rein destruktives Menü ohne Linie. Die vier Gruppierungen decken Unit-Tests ab. |
| Verbrauchszeitraum | [DateRangePicker](date-range-picker/date-range-picker-usage.md) mit expliziter Locale, lokalisierten Texten und inklusiven lokalen Tagen. Bei Einzelimport date-range-picker.css laden. | Bodywork DesignSystem #/komponenten/auswahl lieferte HTTP 404. Freigegebener Ersatz aus DateTimePicker, CalendarDatePicker und nativem Dialog. Tastatur, Escape, Fokus und Darstellung auf beiden Seiten der 640-px-Grenze geprüft. |
| Verbrauchsliste | [Responsive Item](list/list-usage.md) mit korrektem lang und dynamischer Zeilenhöhe. | 255 px Liste bei 320 und 412 px, helle und dunkle Darstellung, vergrößerte Schrift und nachgestellter Betrag. Automatische Silbentrennung hängt vom Browserwörterbuch ab. |

Die Statusregion und der zugängliche Meter wurden im DOM geprüft.
Eine manuelle Abnahme mit Screenreader und einem physischen Touchgerät steht aus.
