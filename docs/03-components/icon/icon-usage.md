## Einsatz

Ein einzelnes Icon ohne Button-Hintergrund anzeigen. Farbe und Schriftgröße
werden geerbt; eigene Hover-Zustände wechseln von Regular zu Solid.

## Nicht geeignet

Eine Aktion benötigt weiterhin einen nativen Button oder Link. Für eine
Icon-Aktion mit Control-Darstellung IconButton verwenden.

## Alternativen

IconButton für Aktionen, ein natives Bild für eine Bildvorschau.

## Gut kombinierbar

Button und IconButton sowie die Core-, Layout- und Business-Komponenten nutzen
dieselbe Icon-Basis; die jeweilige Komponente bleibt für Interaktion zuständig.

## Verwendung

Dekorative Icons brauchen keinen Accessible Name. Informative Icons erhalten
bei Bedarf einen aufgelösten lokalisierten Namen und bleiben Regular.

```tsx
import '@chayns-ui/core/icon.css';
import { Icon } from '@chayns-ui/core';

<Icon icon="fa-circle-info" interactive={false} aria-label="Information" />;
```

## Besonderheiten

`active={true}` erzwingt Solid, `active={false}` Regular. Ohne `active` schaltet
das Icon beim direkten Hover um; `interactive={false}` deaktiviert das.
Controls geben ihren Zustand über ihre bestehenden CSS-Verträge oder `active`
weiter. Brands- und Custom-Icons wechseln nicht ihre verfügbare Darstellung.
Es gibt keine eigene Größen- oder Farb-Prop; native `className`, `style`,
Span-Props und Ref bleiben verfügbar.
