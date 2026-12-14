## Einsatz

Kalenderliste in der Seitenleiste, gruppiert nach „Meine Kalender“ und „Weitere Kalender“, mit Farbpunkt und Sichtbarkeits-Checkbox.

## Nicht geeignet

Für allgemeine Mehrfachauswahlen ohne Kalenderfarbe.

## Alternativen

Checkbox für einzelne Optionen ohne Farbe.

## Gut kombinierbar

CalendarTimeGrid und CalendarDatePicker; IconButton als Menü-Aktion je Kalender, Button im Footer.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort. Die Anwendung hält den Sichtbarkeitszustand.

```tsx
import '@chayns-ui/core/calendar-source-list.css';
import { CalendarSourceList } from '@chayns-ui/core';

<CalendarSourceList
  groups={[
    {
      id: 'mine',
      label: 'Meine Kalender',
      sources: [{ id: 'work', name: 'Kalender', color: '#2e9e5b', checked: enabled }],
    },
  ]}
  onToggle={(_, checked) => setEnabled(checked)}
/>;
```

## Besonderheiten

Die Farbe ist nur ein Akzent; der Kalendername bleibt die Beschriftung der Checkbox.
