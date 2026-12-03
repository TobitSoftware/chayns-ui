## Einsatz

Show a chronological activity history for one object.

## Nicht geeignet

Für frei umsortierbare Listen oder einen Gesprächsverlauf.

## Alternativen

List für Navigation, TeamTalk für Gespräche am Objekt.

## Gut kombinierbar

In einer Kontaktakte oder als Inhalt eines Accordion.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/timeline.css';
import { Timeline } from '@chayns-ui/core';

<Timeline items={[{
  id: 'm1', icon: 'fa-paper-plane', dateTime: '2026-12-03T09:30:00+01:00',
  timeLabel: 'Heute um 09:30 Uhr', content: 'Eva hat die Einladung gesendet.',
  source: { href: '/messages/m1', label: 'Einladung öffnen' },
}]} />;
```

## Besonderheiten

Die Reihenfolge der Einträge folgt dem Consumer. Zeitstempel und sichtbare Zeittexte werden getrennt übergeben.
