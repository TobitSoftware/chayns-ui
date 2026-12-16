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
