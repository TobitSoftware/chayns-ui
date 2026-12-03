## Einsatz

Adjust a minimum and maximum on a shared scale.

## Nicht geeignet

Für exakte Beträge mit direkter Zahleneingabe.

## Alternativen

Slider für einen Grenzwert. Stepper für exakte, schrittweise Eingaben.

## Gut kombinierbar

Mit TextFields für eine exakte Eingabe derselben Grenzwerte.

## Verwendung

Die Anwendung kontrolliert beide Werte und formatiert ihre sichtbare und gesprochene Darstellung.

```tsx
import '@chayns-ui/core/range-slider.css';
import { RangeSlider } from '@chayns-ui/core';

<RangeSlider
  label="Preisbereich"
  lowerInputProps={{ 'aria-label': 'Mindestpreis' }}
  upperInputProps={{ 'aria-label': 'Höchstpreis' }}
  value={[20, 65]}
  min={0}
  max={100}
  formatValue={(value) => String(value)}
  formatRange={(value) => value.join(' – ')}
  onValueChange={(value) => console.log(value)}
/>;
```

## Besonderheiten

Minimum und Maximum behalten ihre Reihenfolge. Beide benannten Griffe lassen sich unabhängig mit der Tastatur bedienen.
