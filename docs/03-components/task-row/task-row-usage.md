## Einsatz

Present a task, completion control and its due date within a list.

## Nicht geeignet

Für reine Statusanzeigen ohne Aufgabenbezug.

## Alternativen

List.Item für eine gewöhnliche Zeile.

## Gut kombinierbar

Innerhalb einer Core List.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/task-row.css';
import { List, TaskRow } from '@chayns-ui/core';

<List><TaskRow title="Angebot versenden" completionLabel="Angebot als erledigt markieren" completed={false}
  onCompletionChange={(value) => console.log(value)} priority="urgent" priorityLabel="Dringend"
  deadline={{ dateTime: '2026-12-03', label: 'Heute' }} /></List>;
```

## Besonderheiten

Checkbox und Quelllink haben getrennte Fokusziele.
