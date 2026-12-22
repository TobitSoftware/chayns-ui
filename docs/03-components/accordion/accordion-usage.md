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

Verschachtelte Accordions und AccordionGroups gehören zusammen mit Texten und
Controls in dasselbe `Accordion.Content` des Elternpanels. Ihre Außenkante
fluchtet immer mit dessen normalem Inhalt. Den Einzug übernimmt die Komponente
auf jeder Ebene, auch mit Leading und bei bestehender direkter Verschachtelung.
Das umgebende Layout lässt nach vorangehendem Inhalt `var(--k12)` Platz
und trennt benachbarte Wrapped-Rahmen mit `var(--k8)`. Beginnt das Panel direkt
mit der Untergruppe, entfällt der obere Abstand. Für unabhängige Accordions
auf der obersten Ebene gilt im Stapel `gap: var(--k10)`.
Die Inhaltskante beginnt direkt unter dem Anfang des Leading-Slots. Ohne
Leading liegt dort der Titel. Icons oder Avatare im Kopf ändern den Einzug
nie. Die Komponente berücksichtigt das auf jeder Ebene automatisch.
Listen können zwischen den Inhaltsblöcken stehen. Direkt platzierte Listen
behalten ihre bisherige Position. Innerhalb von `List.Item` stehen Accordions
und Gruppen außerhalb der Action und der Text-Parts.

```tsx
import '@chayns-ui/core/accordion.css';
import { Accordion } from '@chayns-ui/core';

<Accordion title="Erweiterte Einstellungen">
  <Accordion.Content>
    <div>Passe hier grundlegende Optionen an.</div>
    <div style={{ marginBlockStart: 'var(--k12)' }}>
      <Accordion title="Benachrichtigungen">
        <Accordion.Content>Lege fest, worüber du informiert werden möchtest.</Accordion.Content>
      </Accordion>
    </div>
  </Accordion.Content>
</Accordion>;
```

## Besonderheiten

In einer AccordionGroup besitzt die Gruppe den Öffnungszustand. Verschachtelung im Inhalt erzeugt automatisch die kompakte Wrapped-Darstellung, ohne eigene Prop; Gruppierung und Verschachtelung sind unabhängig. `appearance={AccordionAppearances.List}` ergänzt die List-Darstellung. Der Header ist per Enter und Leertaste bedienbar. Leading, Content und Trailing liegen im Aufklappbutton und dürfen keine Buttons oder Links enthalten.

`Accordion.Head` unterstützt ein kontrolliertes Suchfeld neben dem Disclosure-Button. Übergib in `search` einen lokalisierten zugänglichen Namen, `value` und `onChange`. Die Anwendung filtert den Inhalt. Der Suchtext bleibt beim Zuklappen erhalten. [Beispiel mit Tastatur- und Interaktionsprüfung](?path=/story/core-accordion--with-search).

Für Aktionen wie „Mitglied hinzufügen“ steht eine Aktionszeile mit Button in `Accordion.Content`. Eine anschließende Liste steht direkt daneben im selben Panel.

### Aktionen und Verschieben

`Accordion.Head` zeigt `actions` und `dragHandle` neben dem Aufklappbutton bei Hover oder Fokus, auf Touch dauerhaft. Das gilt auch geöffnet, verschachtelt und mit Suche. Bei deaktivierten Accordions entfallen die Aktionen. In schmalen Köpfen mit Aktionen nutzt die geöffnete Suche automatisch eine eigene Zeile.

```tsx
import '@chayns-ui/core/accordion.css';
import { Accordion, ContextMenu, type AccordionHeadDragHandleProps } from '@chayns-ui/core';

export function Project({ handle }: { handle: AccordionHeadDragHandleProps }) {
  return (
    <Accordion>
      <Accordion.Head
        actions={<ContextMenu aria-label="Projektaktionen" items={[
          { id: 'copy', text: 'Kopieren', icon: 'fa-copy', onClick: copy },
        ]} />}
        dragHandle={handle}
      >
        <Accordion.Head.Content title="Projekt" />
      </Accordion.Head>
      <Accordion.Content>Projektdetails</Accordion.Content>
    </Accordion>
  );
}
```

Lade für das Menü auch `@chayns-ui/core/context-menu.css`. Übergib in `handle` ein lokalisiertes `aria-label`, optional `ref` sowie die nativen Button-Props für Drag, Klick und Tastatur. Der Griff ist ein eigener Button. Die Anwendung verschiebt das gesamte Accordion mit stabilem React-Key, erhält den Fokus und meldet die neue Position über eine Live-Region. Biete neben Ziehen auch Tastaturbedienung und eine einfache Klickalternative an. Das [Beispiel mit zwei Einträgen](?path=/story/core-accordion--header-actions) zeigt den Tausch per Griff oder Menü.

### Hinzufügen

Mit `<Accordion add title="Hinzufügen">` oder `<Accordion.Head add>` steht ein statisches Plus im Chevron-Slot. Das Panel öffnet und schließt wie gewohnt. Für diesen Zweck kein zusätzliches `leading` setzen. Verwende bei allen Geschwistern `Accordion.Content`, damit Formular und Titel gleich eingerückt sind. Die Beispiele [Kurzform](?path=/story/core-accordion--add-location) und [Compound](?path=/story/core-accordion--add-location-compound) enthalten ein Formular mit einem Button in Inhaltsbreite.
