## Einsatz

CalendarDatePicker wählt ein Datum im sichtbaren Monatsraster. Die Anwendung
liefert den Wochenbeginn, lokale Beschriftungen, den heutigen Tag und das
ausgewählte Datum. Für Uhrzeit und die Wheel-Ansicht verwende DateTimePicker.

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

## Besonderheiten

Das Raster läuft inline. Die Anwendung liefert formatierte Texte und lokale Kalendergrenzen.

[Auswahl und Tastaturnavigation](?path=/story/core-calendardatepicker--date-selection)
