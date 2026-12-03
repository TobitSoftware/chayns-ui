## Einsatz

Show a short preview with an optional full version.

## Nicht geeignet

Wenn alle Informationen unmittelbar sichtbar sein müssen oder ein Link in eine andere Ansicht führt.

## Alternativen

Accordion für mehrere längere Abschnitte mit eigenen Überschriften.

## Gut kombinierbar

Innerhalb einer Card oder einer Textzusammenfassung.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/expandable-content.css';
import { ExpandableContent } from '@chayns-ui/core';

<ExpandableContent preview="Die Zusammenfassung in Kürze." moreLabel="Mehr anzeigen" lessLabel="Weniger anzeigen">
  <p>Die vollständige Zusammenfassung enthält Details.</p>
</ExpandableContent>;
```

## Besonderheiten

Beim Einklappen hält der Auslöser den Fokus. Die Vorschau enthält nur Text.
