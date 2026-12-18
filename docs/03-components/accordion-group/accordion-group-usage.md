## Einsatz

Mehrere zusammengehörige Accordions als gemeinsame Einheit darstellen, beispielsweise FAQ-Abschnitte. AccordionGroup ergänzt Rahmen und Zustandskoordination: Öffnen eines Eintrags schließt den bisher geöffneten Eintrag derselben Gruppe.

## Nicht geeignet

Keine Gruppe einsetzen, wenn mehrere Abschnitte gleichzeitig und unabhängig offen bleiben sollen. Pflichtinformationen bleiben sichtbar; geordnete Arbeitsschritte benötigen einen dafür vorgesehenen Workflow.

## Alternativen

Für unabhängiges Öffnen mehrere [Accordions](?path=/story/core-accordion--standalone) ohne Gruppe nebeneinander verwenden. [Tabs](?path=/docs/layout-tabs--docs) sind geeignet, wenn vollständige gleichrangige Ansichten wechseln sollen.

## Gut kombinierbar

[Accordion](?path=/docs/core-accordion--docs) ist der erforderliche Inhalt der Gruppe und kein austauschbarer Ersatz für sie. [TextField](?path=/docs/core-textfield--docs) und [Button](?path=/docs/core-button--docs) können innerhalb der geöffneten Accordion-Inhalte verwendet werden.

## Verwendung

Accordions mit stabilen `id`-Werten als Kinder einfügen. Normalen Inhalt jedes Accordions in `Accordion.Content` setzen, damit seine Innenabstände stimmen. `defaultOpenId` benennt den anfangs geöffneten Eintrag. Für kontrollierten Zustand `openId` zusammen mit `onOpenChange` verwenden.

```tsx
import '@chayns-ui/core/accordion.css';
import { Accordion, AccordionGroup } from '@chayns-ui/core';

<AccordionGroup defaultOpenId="details">
  <Accordion id="details" title="Details">
    <Accordion.Content>Inhalt</Accordion.Content>
  </Accordion>
  <Accordion id="history" title="Verlauf">
    <Accordion.Content>Historie</Accordion.Content>
  </Accordion>
</AccordionGroup>;
```

## Besonderheiten

Bei mehreren Gruppen auf einer Seite erhält jede Gruppe eine eigene Überschrift
außerhalb des Rahmens. Das Seitenlayout setzt vor dem Titel `var(--k16)` und
zwischen Titel und Rahmen `var(--k8)`. Titel in Versalien mit `--fs-caption`,
Schriftgewicht 500 und 1,2 px Zeichenabstand setzen. Innerhalb einer Gruppe
bleiben die Einträge durch eine Linie getrennt. Siehe
[Beispiel mit zwei Gruppen](?path=/story/core-accordion--changing-content).

Platziere verschachtelte Gruppen in `Accordion.Content` des Elternpanels
gemeinsam mit dessen gewöhnlichem Inhalt. Der Gruppenrahmen fluchtet immer
mit dessen Inhaltskante, auch bei Leading, bei Listen zwischen Inhaltsblöcken
und bei bestehender direkter Verschachtelung. Jede Ebene übernimmt den Einzug
ihres eigenen Elternpanels. Bei einem Icon oder Avatar beginnt der
Gruppenrahmen unter dessen Slot. Die Breite des Slots und der Abstand zum
Titel kommen nicht zum Einzug hinzu.

```tsx
import '@chayns-ui/core/accordion.css';
import { Accordion, AccordionGroup } from '@chayns-ui/core';

<Accordion title="Konto">
  <Accordion.Content>
    <div>Einstellungen für das Konto</div>
    <div style={{ marginBlockStart: 'var(--k12)' }}>
      <AccordionGroup>
        <Accordion title="Benachrichtigungen">
          <Accordion.Content>E-Mail-Einstellungen</Accordion.Content>
        </Accordion>
      </AccordionGroup>
    </div>
  </Accordion.Content>
</Accordion>
```

`null` bedeutet, dass alle Einträge geschlossen sind. Lokale `open`-/`defaultOpen`-Props der Kinder steuern die Gruppe nicht. Verschachtelte Gruppen koordinieren nur ihre eigenen Einträge; ihr Zustand ist unabhängig von der äußeren Gruppe. Wrapped-Darstellung entsteht durch Verschachtelung im Accordion-Inhalt, nicht allein durch Gruppierung.
