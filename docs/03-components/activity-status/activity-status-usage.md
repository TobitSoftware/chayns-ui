# ActivityStatus

## Einsatz

Während der Vorbereitung einer Antwort den aktuellen Schritt anzeigen.

## Nicht geeignet

Kein Verlauf, keine Steuerung und keine Prozentanzeige.

## Alternativen

Progress für messbaren Fortschritt, ActivityDisclosure für erledigte Arbeit.

## Gut kombinierbar

Vor der Antwort anzeigen und bei Abschluss durch die Nachricht mit Verlauf ersetzen.

## Verwendung

Die aktuelle Aktion mit stabiler ID und lokalisiertem Text übergeben.

```tsx
import { ActivityStatus } from '@chayns-ui/core';
import '@chayns-ui/core/activity-status.css';

<ActivityStatus action={{ id: 'report', label: 'Daten werden ausgewertet' }} />;
```

## Besonderheiten

Die Komponente bei einem Wechsel der Aktion montiert lassen, damit das Logo
weiterläuft. Bei reduzierter Bewegung steht das Logo still. Der aktuelle
Volltext wird unabhängig vom visuellen Übergang höflich angekündigt.

Dieselbe ID behalten, wenn der Text einer Aktion erst später geladen wird. Der
neue Text erscheint dann ohne Überblendung. Eine neue ID blendet über.

Die Lichtwelle ist bei kurzen und langen Texten gleich breit. Sie hellt dunklen Text auf und dunkelt hellen Text ab. Das Theme
steuert sie automatisch. Bei erhöhtem Kontrast, reduzierter Bewegung oder erzwungenen Systemfarben
bleibt der Text ohne Lichtwelle lesbar.
