## Einsatz

Display an item with its textual priority, origin and time.

## Nicht geeignet

Für reine Navigation ohne Prioritätsinformation.

## Alternativen

List.Item für eine gewöhnliche Zeile.

## Gut kombinierbar

Innerhalb einer Core List.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/priority-row.css';
import { List, PriorityRow } from '@chayns-ui/core';

<List><PriorityRow priority="urgent" priorityLabel="Dringend" subject="Vertrag freigeben" origin="Postfach" timeLabel="09:14" dateTime="2026-12-03T09:14:00+01:00" href="/mail/1" /></List>;
```

## Besonderheiten

Uhrzeit und Priorität werden textlich beschrieben.
