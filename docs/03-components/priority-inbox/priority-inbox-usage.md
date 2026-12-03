## Einsatz

Combine independent priority feeds from an application adapter.

## Nicht geeignet

Für eine flache Liste ohne Handlungspriorität.

## Alternativen

List für eine Navigation ohne Gruppen.

## Gut kombinierbar

Mit den Informationen des jeweils verbundenen Postfachs.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/styles.css';
import { PriorityInbox } from '@chayns-ui/business';

<PriorityInbox adapter={{ messages: [], pages: {} }}
  labels={{ urgent: 'Dringend', important: 'Wichtig', info: 'Info', empty: 'Keine Nachrichten',
    loadMore: 'Weitere Nachrichten laden', priorities: 'Priorität ändern', manual: 'Manuell priorisiert' }} />;
```

## Besonderheiten

Jede Gruppe lädt eigenständig nach. Die Anwendung liefert Prioritätsänderungen und Fehler.
