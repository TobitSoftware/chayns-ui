## Einsatz

Show a small label with an optional remove action.

## Nicht geeignet

Für eigenständige Aktionen mit einem Label.

## Alternativen

Badge für Status.

## Gut kombinierbar

Neben dem Titel einer Liste.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/styles.css';
import { Tag } from '@chayns-ui/core';

<Tag remove={{ label: 'Redaktion entfernen', onRemove: () => console.log('remove') }}>Redaktion</Tag>;
```

## Besonderheiten

Entfernen meldet einen Änderungswunsch an die Anwendung.
