## Einsatz

Freien einzeiligen Text eingeben, etwa E-Mail-Adresse oder Titel. Floating Label und optionale Hilfe, Fehleranzeige oder Zähler halten Beschriftung und Eingaberückmeldung direkt am Control.

## Nicht geeignet

Für bekannte Antwortmöglichkeiten, mehrzeiligen Inhalt oder gezielte Datumsauswahl sind spezialisierte Controls geeigneter. Das TextField übernimmt keine fachliche Validierung oder Datenbeschaffung.

## Alternativen

[ComboBox](?path=/docs/core-combobox--docs) wählt bekannte Werte, [TextArea](?path=/docs/core-textarea--docs) erfasst mehrere Zeilen. [DateTimePicker](?path=/docs/core-datetimepicker--docs) bietet die bestätigte Datum-/Uhrzeitauswahl.

## Gut kombinierbar

[Checkbox](?path=/docs/core-checkbox--docs), [RadioGroup](?path=/docs/core-radiogroup--docs) und [Button](?path=/docs/core-button--docs) ergänzen ein Formular. Ein umgebender Container verantwortet die Abstände zwischen den Controls.

## Verwendung

`placeholder` liefert die Floating-Beschriftung, nicht eine neue `label`-Prop. Den passenden nativen `type` und Formularattribute wie `name` oder `autoComplete` übergeben.

```tsx
import '@chayns-ui/core/styles.css';
import { TextField } from '@chayns-ui/core';

<TextField
  placeholder="E-Mail-Adresse"
  type="email"
  helpText="Für wichtige Nachrichten."
/>;
```

## Besonderheiten

Native `value`/`defaultValue` und `onChange` bleiben erhalten. `error` setzt Fehlerzustand und zugängliche Beschreibung; `helpText` bleibt auch bei einem Fehler sichtbar. `counter` ist bereits formulierter Inhalt, kein automatisch berechneter Zeichenzähler. Die Anwendung liefert Texte, Validierung und Wert; Passwortfelder haben keine zusätzliche Sichtbarkeits-Toggle-API.

### Listen filtern

Für die kompakte Suche ohne Vorschläge verwende `<TextField type="search" aria-label="Modelle suchen" value={query} onValueChange={setQuery} clearLabel="Suche löschen" />`. Escape bei Inhalt und der Löschbutton melden den leeren String. Der Fokus bleibt im Suchfeld. Bei leerem Feld bleibt Escape für den Dialog verfügbar. Native Handler laufen zuerst und können mit preventDefault abbrechen. Für Vorschläge und Chips verwende weiterhin SearchBox.

### Credit-Limits in Listen

`size="compact"` verwendet die Feldhöhe des ColorPicker (32 px in Dichte M).
Ohne Angabe oder mit `size="default"` bleibt die Standardhöhe erhalten.
Zahlen für das native `size`-Attribut werden weiterhin an das Eingabefeld weitergereicht.

```tsx
import '@chayns-ui/core/styles.css';
import { TextField } from '@chayns-ui/core';

<TextField
  aria-label="Credit-Limit"
  size="compact"
  inputMode="numeric"
  defaultValue="250.000"
  unit={{ symbol: 'von 5.000.000 Credits', label: 'von fünf Millionen Credits' }}
/>
```

Die Anwendung formatiert den Wert und liefert beide Texte der Einheit.
`unit.symbol` steht einzeilig am Feldende und wird bei Platzmangel gekürzt.
`unit.label` bleibt vollständig als Beschreibung verknüpft. Klick oder Tap
auf den Zusatz fokussiert das Feld. Das Beispiel [CreditLimits](?path=/story/core-textfield--credit-limits)
zeigt beide Breiten.
