## Einsatz

Toggle one reaction and display its localized count.

## Nicht geeignet

Für Status oder Navigation.

## Alternativen

Badge für rein statische Anzahlen.

## Gut kombinierbar

In einem Gespräch oder Kommentarverlauf.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/reaction-chip.css';
import { ReactionChip } from '@chayns-ui/core';

<ReactionChip emoji="👍" countLabel="2" aria-label="Gefällt mir, zwei Reaktionen" pressed={false} onClick={() => console.log('toggle')} />;
```

## Besonderheiten

Die Anwendung besitzt Anzahl, Auswahlzustand und Rückmeldung.
