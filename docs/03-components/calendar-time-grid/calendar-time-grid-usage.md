## Einsatz

Tages-, Arbeitswochen- und Wochenansicht eines Kalenders mit Stundenraster, ganztägigen Terminen und Jetzt-Linie.

## Nicht geeignet

Für Monatsübersichten und reine Terminlisten ohne Zeitachse.

## Alternativen

DayAgenda für eine chronologische Terminliste je Tag.

## Gut kombinierbar

CalendarDatePicker und CalendarSourceList in der Seitenleiste, Button und SegmentedControl in der Werkzeugleiste.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort. Die Anwendung liefert die sichtbaren Tage als lokale Daten, die Kalenderwoche als Text und alle Formatierer.

```tsx
import '@chayns-ui/core/calendar-time-grid.css';
import { CalendarTimeGrid } from '@chayns-ui/core';

<CalendarTimeGrid
  aria-label="Kalender, Woche 51"
  days={[new Date(2026, 11, 14)]}
  events={[
    {
      id: 'standup',
      title: 'Standup',
      start: new Date(2026, 11, 14, 9),
      end: new Date(2026, 11, 14, 9, 30),
      color: '#3180dc',
    },
  ]}
  now={new Date(2026, 11, 14, 13, 7)}
  weekLabel="KW 51"
  labels={{
    allDay: 'Ganztägig',
    formatHour: (hour) => `${hour}:00`,
    formatDayHeader: (day) => ({ weekday: 'Montag', date: String(day.getDate()) }),
    formatNow: () => '13:07',
    formatTimeRange: () => '09:00 – 09:30',
    eventAriaLabel: (event) => `${event.title}, 09:00 bis 09:30`,
  }}
  onSelectEvent={() => undefined}
/>;
```

## Besonderheiten

Ganztägige Termine enden exklusiv um Mitternacht nach dem letzten Tag. Die Anwendung aktualisiert `now`, die Komponente startet keinen Timer. `eventAriaLabel` muss Titel, Zeit, Ort und Status nennen, weil Status nur visuell markiert wird.
