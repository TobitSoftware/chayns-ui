## Einsatz

CalendarDatePicker wählt ein Datum oder einen Zeitraum im Monatsraster. Die Anwendung
liefert den Wochenbeginn, lokale Beschriftungen, den heutigen Tag und die
aktuelle Auswahl. Für Uhrzeit und die Wheel-Ansicht verwende DateTimePicker.

## Nicht geeignet

Bei Uhrzeit, kombinierten Datums- und Zeitwerten sowie Zeitzonenwahl.

## Alternativen

DateTimePicker für den bestätigten Wheel-Picker.

## Gut kombinierbar

In einem Formular mit TextField und einer gemeinsamen Beschriftung.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/calendar-date-picker.css';
import { CalendarDatePicker, CalendarWeekdays } from '@chayns-ui/core';

const month = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric' });
const day = new Intl.DateTimeFormat('de-DE', { dateStyle: 'full' });

<CalendarDatePicker
  aria-label="Termin auswählen"
  firstWeekday={CalendarWeekdays.Monday}
  today={new Date(2026, 11, 3)}
  value={null}
  onChange={(date) => console.log(date)}
  labels={{
    previousMonth: 'Vorheriger Monat',
    nextMonth: 'Nächster Monat',
    placeholder: 'Kein Datum gewählt',
    weekdays: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
    shortWeekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
    formatMonth: (value) => month.format(value),
    formatDate: (value) => day.format(value),
  }}
/>;
```

### Zeitraum auswählen

Mit `mode="range"` (oder `CalendarDatePickerModes.Range`) erhält die Anwendung
beim ersten Klick `{ start }`. Ein früherer Tag ersetzt den Start. Derselbe
oder ein späterer Tag ergänzt das inklusive Ende. Danach beginnt ein Klick
einen neuen Zeitraum. Mit `value={null}` setzt du die Auswahl zurück.
Übernimm auch den Zwischenstand in den State. Wenn du einen vollständigen
Zeitraum benötigst, prüfe `range?.end` vor der Weiterverarbeitung.

```tsx
import { useState } from 'react';
import '@chayns-ui/core/calendar-date-picker.css';
import {
  CalendarDatePicker,
  CalendarWeekdays,
  type CalendarDatePickerLabels,
  type CalendarDateRange,
} from '@chayns-ui/core';

function Zeitraum({ labels }: { labels: CalendarDatePickerLabels }) {
  const [range, setRange] = useState<CalendarDateRange | null>(null);
  return (
    <CalendarDatePicker
      aria-label="Zeitraum auswählen"
      mode="range"
      firstWeekday={CalendarWeekdays.Monday}
      today={new Date()}
      value={range}
      onChange={setRange}
      labels={labels}
    />
  );
}
```

Die Pfeiltasten bewegen nur den Fokus. Enter oder Leertaste wählt den Tag.
Du kannst während der Auswahl den Monat oder das Jahr wechseln.
`minDate` und `maxDate` begrenzen beide Endpunkte einschließlich.
Alle Daten beziehen sich auf lokale Kalendertage.

[Zeitraum über den Jahreswechsel ausprobieren](?path=/story/core-calendardatepicker--range-selection)

## Besonderheiten

Ohne `mode` wählst du weiterhin ein einzelnes Datum. In diesem Modus kannst
du mit `highlightedRange` eine Woche farblich hinterlegen. Diese Markierung
ändert die Auswahl nicht.

Das Raster läuft inline. Die Anwendung liefert formatierte Texte und lokale Kalendergrenzen.

[Auswahl und Tastaturnavigation](?path=/story/core-calendardatepicker--date-selection)
