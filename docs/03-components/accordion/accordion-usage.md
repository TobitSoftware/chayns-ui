## Einsatz

Inhalt bei Bedarf ein- und ausklappen, etwa zusätzliche Details oder Erläuterungen. Einzelne Accordions öffnen unabhängig voneinander. Die List-Darstellung eignet sich für Einträge mit Titel und Vorschau, bei denen ein Klick Inhalt öffnet statt in eine andere Ansicht zu führen.

## Nicht geeignet

Informationen, die jeder unmittelbar sehen muss, gehören nicht hinter einen Aufklapper. Accordions bilden weder Navigation noch eine verbindliche Schrittfolge ab. Gleichwertige Inhalte bleiben möglichst auf einer Ebene statt unnötig verschachtelt zu werden.

## Alternativen

[Tabs](?path=/docs/layout-tabs--docs) wechseln zwischen gleichrangigen Ansichten. [Card](?path=/docs/core-card--docs) hält zusammengehörigen Inhalt dauerhaft sichtbar. [List](?path=/docs/core-list--docs) eignet sich, wenn ein Eintrag navigiert statt sich aufzuklappen.

## Gut kombinierbar

[AccordionGroup](?path=/story/core-accordion--grouped) verbindet mehrere Accordions zu einer gemeinsamen Fläche und sorgt dafür, dass höchstens eines geöffnet ist. Im aufgeklappten Inhalt können [TextField](?path=/docs/core-textfield--docs), [List](?path=/docs/core-list--docs) und [Button](?path=/docs/core-button--docs) stehen.

## Verwendung

Den Abschnitt mit `title` benennen und normale Inhalte in genau ein direktes `Accordion.Content` setzen. Dieser Part stellt die passenden Innenabstände und die Typografie bereit; das gilt auch für `AccordionAppearances.List`. `defaultOpen` öffnet ihn anfangs; für extern gesteuertes Öffnen gemeinsam `open` und `onOpenChange` verwenden.

```tsx
import '@chayns-ui/core/accordion.css';
import { Accordion } from '@chayns-ui/core';

<Accordion title="Details" defaultOpen>
  <Accordion.Content>
    <p>Weitere Informationen</p>
  </Accordion.Content>
</Accordion>;
```

Ausnahme: Verschachtelte Accordions, AccordionGroups und Listen direkt einsetzen, ohne zusätzliches `Accordion.Content` darum. Bei gemischtem Inhalt stehen diese Strukturen neben dem Content-Part für Text/Controls. Umgekehrt stehen Accordions/Groups direkt unter `List.Item`, außerhalb dessen Action und Text-Parts. So kommt keine zusätzliche Inhaltseinrückung hinzu; das semantische Panel bleibt erhalten.

## Besonderheiten

In einer AccordionGroup besitzt die Gruppe den Öffnungszustand. Verschachtelung im Inhalt erzeugt automatisch die kompakte Wrapped-Darstellung, ohne eigene Prop; Gruppierung und Verschachtelung sind unabhängig. `appearance={AccordionAppearances.List}` ergänzt die List-Darstellung. Der Header ist per Enter und Leertaste bedienbar. Eigene Header-Slots enthalten keine zusätzlichen Buttons oder Links.

`Accordion.Head` unterstützt ein kontrolliertes Suchfeld neben dem Disclosure-Button. Übergib in `search` einen lokalisierten zugänglichen Namen, `value` und `onChange`. Die Anwendung filtert den Inhalt. Der Suchtext bleibt beim Zuklappen erhalten. [Beispiel mit Tastatur- und Interaktionsprüfung](?path=/story/core-accordion--with-search).

Für Aktionen wie „Mitglied hinzufügen“ steht eine Aktionszeile mit Button in `Accordion.Content`. Eine anschließende Liste steht direkt daneben im selben Panel. Die separate Kopf-Suche ist keine Freigabe für weitere Bedienelemente im Header.
