## Einsatz

Diskrete Stufen wie Modellkosten vergleichen.

## Nicht geeignet

Für Nutzerbewertungen zum Anklicken.

## Alternativen

Progress zeigt den Fortschritt eines Vorgangs.

## Gut kombinierbar

Als lesender Wert in einer DataTable-Zelle.

## Verwendung

Drei von fünf Kostenstufen.

```tsx
import '@chayns-ui/core/value-scale.css';
import { ValueScale } from '@chayns-ui/core';

<ValueScale value={3} max={5} aria-label="Kosten" aria-valuetext="3 von 5">€</ValueScale>;
```

## Besonderheiten

Verwende kleine ganzzahlige Stufenzahlen ab null und ein positives Maximum. Nur erreichte Stufen erscheinen. Kinder sind rein dekorativ und enthalten keine IDs oder interaktiven Elemente. Beide Texte lokalisiert die Anwendung.
