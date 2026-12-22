## Einsatz

Im SideKick-Verbrauch wählt die Anwendung einen vollständigen Zeitraum mit inklusivem Endtag. Das Feld öffnet einen Kalender, bis einschließlich 640 px ein modales Bottom Sheet.

## Nicht geeignet

Für Zeitangaben oder freie Texteingabe.

## Alternativen

CalendarDatePicker für eingebettete Kalender, DateTimePicker für einzelne Werte.

## Gut kombinierbar

Mit einem Accordion über der Verbrauchsliste.

## Verwendung

Für den Verbrauch reicht SideKick die aufgelösten Texte, die lokalen Daten und den Speicherhandler an Core weiter.

```tsx
import '@chayns-ui/core/date-range-picker.css';
import { DateRangePicker, type DateRangePickerProps } from '@chayns-ui/core';

export function ConsumptionPeriod({value, onChange, today, labels}: Pick<DateRangePickerProps, 'value' | 'onChange' | 'today' | 'labels'>) {
  return <DateRangePicker label="Verbrauchszeitraum" locale="de-DE" firstWeekday={1}
    today={today} labels={labels} value={value} onChange={onChange} />;
}
```

## Besonderheiten

Die Anwendung liefert label, locale, today, firstWeekday, die Kalendertexte einschließlich apply und cancel sowie value und onChange. Nur Übernehmen meldet einen geänderten vollständigen Wert. Abbrechen, Escape und externe Änderungen verwerfen die Auswahl. Vergleiche lokale Kalendertage. Über Sommerzeitgrenzen entspricht ein Tag nicht immer 24 Stunden.
