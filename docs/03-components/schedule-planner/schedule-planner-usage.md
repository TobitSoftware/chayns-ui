## Einsatz

Compose a day agenda and shared availability from the application adapter.

## Nicht geeignet

Für einen lokalen Datumswert ohne Kalender- oder Einladungslogik.

## Alternativen

CalendarDatePicker für ein einzelnes Datum.

## Gut kombinierbar

Mit dem Kalender- und Einladungsdienst der Anwendung.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/styles.css';
import { SchedulePlanner } from '@chayns-ui/business';

<SchedulePlanner adapter={{ dayLabel: 'Donnerstag, 3. Dezember', events: [] }}
  labels={{ proposal: 'Terminvorschlag', invite: 'Einladung senden', followUp: 'Aufgabe anlegen', empty: 'Keine Termine' }} />;
```

## Besonderheiten

Vor Versand prüft der Adapter die Verfügbarkeit zur übergebenen Revision.
