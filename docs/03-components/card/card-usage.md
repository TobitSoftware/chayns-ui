## Einsatz

Zusammengehörigen, eigenständigen Inhalt auf einer klar abgegrenzten Fläche bündeln, etwa eine Projektzusammenfassung. Die Card gibt dem Inhalt einen gemeinsamen Rahmen, ohne seine fachliche Bedeutung oder Aktionen festzulegen.

## Nicht geeignet

Die Fläche selbst nicht als Ersatz für einen Link oder Button anklickbar machen. Card implementiert keine Navigation, Datenbeschaffung oder Business-Logik. Viele gleichartige Einträge müssen nicht jeweils eine eigene Card erhalten.

## Alternativen

[List](?path=/docs/core-list--docs) zeigt viele vergleichbare Einträge untereinander. [Accordion](?path=/docs/core-accordion--docs) hält ergänzenden Inhalt einklappbar statt dauerhaft sichtbar.

## Gut kombinierbar

[Avatar](?path=/docs/core-avatar--docs) und [Badge](?path=/docs/core-badge--docs) ergänzen Identität und Status. [Button](?path=/docs/core-button--docs) oder native Links innerhalb der Card übernehmen Aktionen; Formular-Controls können einen Bearbeitungsbereich bilden.

## Verwendung

Inhalt direkt als `children` einsetzen oder mit den optionalen Bereichen `Card.Header`, `Card.Content` und `Card.Footer` strukturieren. Die Bereiche müssen direkte Children von `Card` sein, nicht innerhalb von Fragmenten oder eigenen Komponenten stehen. Der Header kann ein führendes Icon anzeigen. Header und Footer haben eine durchgehende Trennlinie zum Inhalt; jeder Bereich erhält das übliche Card-Padding.

```tsx
import '@chayns-ui/core/styles.css';
import { Card } from '@chayns-ui/core';

<Card>
  <Card.Header>Projekt</Card.Header>
  <Card.Content>Projektbeschreibung</Card.Content>
  <Card.Footer>Projektaktionen</Card.Footer>
</Card>;
```

Direkte Inhalte ohne Bereiche behalten das Padding der Card. Bei Verwendung eines Bereichs entfällt das Padding am Card-Root; direkte Inhalte außerhalb der Bereiche werden für ihren Abstand automatisch in ein gemeinsames gepolstertes Element je zusammenhängender Gruppe eingefasst. Dadurch ändert sich ihr DOM-Elternknoten. Beim Hinzufügen des ersten oder Entfernen des letzten Bereichs werden direkte Inhalte neu gemountet; für zustandsbehaftete Inhalte den `Card.Content`-Bereich dauerhaft rendern.

## Besonderheiten

Card bleibt eine nicht-interaktive Oberfläche. Aktionen und Navigation gehören in eigene Buttons bzw. Links im Inhalt; ein Hover-Effekt ersetzt diese Semantik nicht.

Wenn eine Card visuell inline bleiben muss, unterdrückt `disableHover` ausschließlich diese dekorative Behandlung. Die Card bleibt dabei weiterhin eine nicht-interaktive Oberfläche.

```tsx
import '@chayns-ui/core/styles.css';
import { Card } from '@chayns-ui/core';

<Card disableHover>
  <Card.Header>Projekt</Card.Header>
  <p>Projektbeschreibung</p>
</Card>
```
