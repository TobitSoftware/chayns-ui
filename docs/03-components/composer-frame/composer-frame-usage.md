## Einsatz

Lay out a communication form with a heading, body and footer actions.

## Nicht geeignet

Für eine einzelne Eingabe ohne eigenen Aktionsbereich.

## Alternativen

Card für frei platzierte Inhalte.

## Gut kombinierbar

Mit den Core-Formularelementen.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/composer-frame.css';
import { ComposerFrame } from '@chayns-ui/core';

<ComposerFrame heading="Neue Nachricht" status="Entwurf gespeichert">Nachrichtenfelder</ComposerFrame>;
```

## Besonderheiten

Die Fußzeile enthält die Aktionen für diesen Entwurf.
