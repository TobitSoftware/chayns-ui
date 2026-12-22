## Einsatz

Bekannte Optionen kompakt in einer aufklappbaren Auswahl anbieten. Für längere Einzelauswahlen oder Mehrfachauswahl ab etwa vier Optionen ist das übersichtlicher als viele dauerhaft sichtbare Controls.

## Nicht geeignet

Wenige unabhängige Optionen nicht unnötig verstecken. ComboBox ist kein Freitext- oder Suchfeld. Eine fachliche Personen-Auswahl mit Avatar-/Kanal-Kontext benötigt eigene Business-Komposition statt nur einer allgemeinen Optionsliste.

## Alternativen

[RadioGroup](?path=/docs/core-radiogroup--docs) macht wenige exklusive Optionen sichtbar, [Checkbox](?path=/docs/core-checkbox--docs) wenige unabhängige Optionen. [TextField](?path=/docs/core-textfield--docs) ist für freien Text geeignet.

## Gut kombinierbar

[TextField](?path=/docs/core-textfield--docs) und [Button](?path=/docs/core-button--docs) ergänzen weitere Formularwerte und Bestätigung. [Card](?path=/docs/core-card--docs) kann den Formularbereich zusammenfassen.

## Verwendung

Optionen als `ComboBox.Option` mit stabilen `value`-Werten und sichtbaren Labels einsetzen. Ohne Auswahl erscheint der Platzhalter einmal im Feld. Nach der Auswahl steht er als Beschriftung über dem Wert. Ohne sichtbare Beschriftung einen zugänglichen Namen bereitstellen.

```tsx
import '@chayns-ui/core/combo-box.css';
import { ComboBox } from '@chayns-ui/core';

<ComboBox aria-label="Kategorie" placeholder="Kategorie" defaultValue="design">
  <ComboBox.Option value="design">Design</ComboBox.Option>
  <ComboBox.Option value="engineering">Entwicklung</ComboBox.Option>
</ComboBox>;
```

## Besonderheiten

Einzelauswahl verwendet Strings in `value`/`defaultValue`/`onValueChange`; `multiple` verwendet Arrays von Option-Elementen. Bei Mehrfachauswahl bleibt die Liste offen. Die Einfachauswahl schließt sie. Pfeiltasten navigieren, Escape schließt und stellt Trigger-Fokus wieder her. Optionen werden nicht automatisch gefiltert; die Anwendung liefert Inhalt und Zustand.

Ein dekoratives `icon` an ComboBox.Option erscheint vor dem Text sowie bei Einfachauswahl im Auslöser. Nutze zum Beispiel `icon={<Icon icon="fa-star" iconStyle="light" />}`. Keine Bedienelemente oder IDs im Slot. Der Text bleibt der Optionsname.

### Mehrfachauswahl im Hintergrund speichern

[AsyncMultiple](?path=/story/core-combobox--async-multiple) übernimmt die ganze Optionsliste aus `onValueChange` sofort in den lokalen State. Identifiziere Optionen über stabile `value`-Strings. Sende komplette Listen in Eingabereihenfolge und übernimm die Serverantwort nur für die neueste Änderung in die Anzeige. Schlägt die letzte Änderung fehl, zeige die letzte bestätigte Liste und einen lokalisierten Fehler. Das Beispiel simuliert den Server mit 300 ms Verzögerung.

Mit `aria-busy` bleibt die Auswahl bedienbar. `disabled` sperrt Änderungen und verhindert nativen Fokus auf dem Trigger. Verwende es nur für eine echte Sperre. Ein externer Titel benennt den Button über `aria-labelledby`. Verknüpfe den aktuellen Wert oder „Keine Auswahl“ über `aria-describedby`. So bleibt die Auswahl auch bei einer Ellipse vollständig lesbar.

[Settings](?path=/story/core-combobox--settings) zeigt die gemeinsame Zeilenkomposition. Bis 560 px Containerbreite stehen die Controls unter dem Text. Switch enthält bereits die ganze Zeile. Bei RadioGroup ersetzt der externe Name die optionale legend.

[Tab und Shift+Tab](?path=/story/core-combobox--tab-order) schließen die Liste und wechseln zum nächsten bzw. vorherigen Feld. Die ComboBox fokussiert dafür kurz den Trigger ohne Scrollen. Escape schließt und lässt den Fokus auf dem Trigger. Ein Außenklick folgt dem angeklickten Ziel.

### Zusammengesetzte Labels

`ComboBox.Option` akzeptiert weiterhin `ReactNode` ohne leere oder rein boolesche Top-Level-Werte. Bei `<ComboBox.Option value="all">{label} ({count})</ComboBox.Option>` zeigt der Trigger beispielsweise „Alle (12)“. Zahlen, Text, Arrays, Fragmente und statische Inline-Kinder bleiben in JSX-Reihenfolge erhalten. Leerzeichen und Satzzeichen liefert der lokalisierte Inhalt. Verwende für dekorative Symbole den `icon`-Slot. Verborgene Inhalte mit `aria-hidden` zählen nicht zum Wert. Die ComboBox führt keine Consumer-Komponenten zur Textermittlung aus. Gib Text als Kinder mit, wenn er sonst erst in einer Komponente entstehen würde.

Der Feldname bleibt stabil. Der ausgewählte Text ergänzt die zugängliche Beschreibung. Siehe [Einzelauswahl](?path=/story/core-combobox--composed-single) und [Mehrfachauswahl](?path=/story/core-combobox--composed-multiple).

```tsx
import '@chayns-ui/core/combo-box.css';
import { ComboBox } from '@chayns-ui/core';

const label = 'Alle';
<ComboBox placeholder="Filter" defaultValue="all">
  <ComboBox.Option value="all">{label} ({count})</ComboBox.Option>
  <ComboBox.Option value="new">Neu</ComboBox.Option>
</ComboBox>;
```
