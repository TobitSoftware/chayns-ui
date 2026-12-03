## Einsatz

Make a changed numeric metric visible with rolling digits.

## Nicht geeignet

Für laufende Texte, Eingabefelder oder kritische Meldungen ohne lesbaren Endwert.

## Alternativen

Für statische Werte genügt normaler Text.

## Gut kombinierbar

Mit Kennzahlen in einer Card.

## Verwendung

Übergib den fertig formatierten Wert inklusive Vorzeichen und Trennzeichen.

```tsx
import '@chayns-ui/core/animated-number.css';
import { AnimatedNumber } from '@chayns-ui/core';

<AnimatedNumber value="−1.234,56" />;
```

## Besonderheiten

Bei Reduced Motion erscheint der Wert sofort. Die Anwendung kann für andere Zahlensysteme die zehn Ziffern in ihrer Reihenfolge übergeben.
