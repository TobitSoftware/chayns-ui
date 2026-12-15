# ActivityDisclosure

## Einsatz

Den aktuellen SideKick-Arbeitsschritt anzeigen und den bisherigen Ablauf
auf Wunsch aufklappen. Die Anwendung liefert die Aktionen in Zeitfolge.

## Nicht geeignet

Keine Prozentanzeige und keine Steuerung des eigentlichen Vorgangs.

## Alternativen

Progress für messbaren Fortschritt, Accordion für beliebige Inhalte.

## Gut kombinierbar

Neben einer MessageBubble kann die Zeile die Schritte vor der Antwort zeigen.

## Verwendung

Der letzte Eintrag ist aktiv. Nach Abschluss ergänzt die Anwendung
`completedLabel`, zum Beispiel „2 Aktionen ausgeführt“.

```tsx
import { ActivityDisclosure } from '@chayns-ui/core';
import '@chayns-ui/core/activity-disclosure.css';

<ActivityDisclosure
  actions={[
    { id: 'calendar', label: 'Kalender geprüft' },
    { id: 'answer', label: 'Antwort wird generiert' },
  ]}
/>;
```

## Besonderheiten

Stabile IDs auch bei wiederholten Texten verwenden. Die Anwendung kann
die Texte abgeschlossener Aktionen aktualisieren und liefert den lokalisierten
Abschlusstext passend zur Gesamtzahl. Bei einer neuen Anfrage einen neuen
React-Key setzen. Ohne frühere Schritte ist die laufende Zeile nicht bedienbar.
Bei reduzierter Bewegung steht das Logo still.
