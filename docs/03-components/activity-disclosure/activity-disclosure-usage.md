# ActivityDisclosure

## Einsatz

Am Ende einer fertigen Antwort die erledigten Schritte zusammenfassen.
Die Liste öffnet unterhalb des Schalters.

## Nicht geeignet

Für den aktuellen Schritt während der Vorbereitung ActivityStatus verwenden.

## Alternativen

Accordion für beliebige Abschnitte außerhalb eines Verlaufs.

## Gut kombinierbar

Unter dem Antworttext in einer MessageBubble platzieren. Die Anwendung
kann in den Details Quellen, Code, Text oder eigene Komponenten einsetzen.

## Verwendung

Die Anwendung liefert die abgeschlossenen Schritte in Zeitfolge sowie
eine lokalisierte Zusammenfassung mit Anzahl und optionaler Dauer.

```tsx
import { ActivityDisclosure } from '@chayns-ui/core';
import '@chayns-ui/core/activity-disclosure.css';

<ActivityDisclosure
  completedLabel="2 Arbeitsschritte"
  durationLabel="11 Sek."
  actions={[
    { id: 'read', label: 'Kampagnen_2026.xlsx gelesen' },
    { id: 'sum', label: 'Daten ausgewertet', details: <code>sum(umsatz)</code> },
  ]}
/>;
```

## Besonderheiten

Nur Schritte mit Details sind selbst aufklappbar. Stabile IDs erhalten ihren
Zustand auch bei neuer Reihenfolge. Eine neue Nachricht bekommt einen neuen
React-Key. Bei der Migration laufende Aufrufe ohne completedLabel durch
ActivityStatus mit der aktuellen Aktion ersetzen und dessen CSS importieren.

Bei Verlauf und Details zeigt der Chevron geschlossen nach rechts und
geöffnet nach unten. Schritte ohne Details bleiben reine Textzeilen.
