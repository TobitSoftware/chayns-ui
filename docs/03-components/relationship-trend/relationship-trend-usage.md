## Einsatz

Show an ordered relationship history as proportional bars with an accessible text equivalent.

## Nicht geeignet

Für detaillierte Analyse mit Filterung oder Bearbeitung.

## Alternativen

Eine beschriftete Liste für rein textliche Verläufe.

## Gut kombinierbar

Mit ContactProfile als Nebeninformation.

## Verwendung

Die Anwendung liefert Skala, Verlauf, Beschriftungen und den zusammenfassenden Text.

```tsx
import '@chayns-ui/core/contact-profile.css';
import { RelationshipTrend } from '@chayns-ui/core';

<RelationshipTrend title="Beziehungsradar" trendLabel="Steigend" increasing firstLabel="Vor vier Wochen" lastLabel="Heute"
 summary="Die Beziehungsaktivität stieg in vier Wochen von 32 auf 60." low={0} high={100}
 samples={[{ id: 'first', value: 32, label: 'Vor vier Wochen: 32' }, { id: 'today', value: 60, label: 'Heute: 60' }]} />;
```

## Besonderheiten

Die proportionale Darstellung ist dekorativ. Alle Werte bleiben als Text verfügbar.
