## Einsatz

Show controlled calendar rows, overlapping events and all-day items.

## Nicht geeignet

Für die Eingabe eines einzelnen Datums.

## Alternativen

CalendarDatePicker für eine Datumsauswahl.

## Gut kombinierbar

Neben dem Terminvorschlag einer Kalenderansicht.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/day-agenda.css';
import { DayAgenda } from '@chayns-ui/core';

<DayAgenda dayLabel="Donnerstag, 3. Dezember" groups={[]} />;
```

## Besonderheiten

Die Anwendung liefert Zeiten, Quellen und lokalisierte Beschriftungen. Für eine Listenansicht über mehrere Tage werden mehrere DayAgendas ohne `previous`/`next` gestapelt. `onSelect` öffnet einen Termin in der Anwendung; `statusLabel` nennt den Status als Text, `recurringLabel` benennt das Serien-Icon.

Für einen Header nur mit Icon und Text setzt du `icon` und lässt `sources`, `previous` und `next` weg. Ohne `sources` entfällt die Legende komplett.
