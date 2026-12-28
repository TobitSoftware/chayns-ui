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
import '@chayns-ui/core/styles.css';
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
import '@chayns-ui/core/styles.css';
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

### Zähler am rechten Rand

Setze einen Zähler in `Accordion.Head.Trailing`. Solange die Aktionen ausgeblendet
sind, steht er bündig mit Zählern ohne Aktionen, auch bei separater Aktionszeile.
Der Endabstand beträgt außen `--k16` und verschachtelt `--k12` (ACC-025).

### Aktionen und Verschieben

Ein einzelner `IconButton` direkt in `Accordion.Head.actions` übernimmt die
Maße des Kontextmenü-Auslösers (ACC-027). Bei Dichte M sind das 28 × 28 px
mit 8 px Radius und einem Icon in `--fs-body`. Die Farbe richtet sich weiter
nach der Variante. Ein zusätzlicher Griff behält seine Breite von `--k16`
und den Abstand von `--k10`. Eigene Größenangaben sind nicht nötig.

`Accordion.Head` zeigt `actions` und `dragHandle` neben dem Aufklappbutton bei Hover oder Fokus, auf Touch dauerhaft. Das gilt auch geöffnet, verschachtelt und mit Suche. Bei deaktivierten Accordions entfallen die Aktionen. In schmalen Köpfen mit Aktionen nutzt die geöffnete Suche automatisch eine eigene Zeile.

```tsx
import '@chayns-ui/core/styles.css';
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

Übergib in `handle` ein lokalisiertes `aria-label`, optional `ref` sowie die nativen Button-Props für Drag, Klick und Tastatur. Der Griff ist ein eigener Button. Die Anwendung verschiebt das gesamte Accordion mit stabilem React-Key, erhält den Fokus und meldet die neue Position über eine Live-Region. Biete neben Ziehen auch Tastaturbedienung und eine einfache Klickalternative an. Das [Beispiel mit zwei Einträgen](?path=/story/core-accordion--header-actions) zeigt den Tausch per Griff oder Menü.

### Hinzufügen

Mit `<Accordion add title="Hinzufügen">` oder `<Accordion.Head add>` steht ein statisches Plus im Chevron-Slot. Das Panel öffnet und schließt wie gewohnt. Für diesen Zweck kein zusätzliches `leading` setzen. Verwende bei allen Geschwistern `Accordion.Content`, damit Formular und Titel gleich eingerückt sind. Die Beispiele [Kurzform](?path=/story/core-accordion--add-location) und [Compound](?path=/story/core-accordion--add-location-compound) enthalten ein Formular mit einem Button in Inhaltsbreite.

Für die SideKick-Verwaltung übernimmt [AccordionGroup](../accordion-group/accordion-group-usage.md)
mit `reorder` die Bedienung. Entferne `dragHandle`, `onDragOver` und `onDrop`.
Menü oder IconButton bleiben in `Accordion.Head.actions`. Bis einschließlich
320 px bleiben Aktionen und Griff neben dem Titel, wenn nach Abzug ihrer
Breite samt Abstand mindestens 180 px für den Aufklappbutton übrig sind
(ACC-026). Bei Dichte M passen Menü und Griff bei 286 px daneben, bei 207 px
stehen sie unter dem Titel. Browser ohne CSS `sign()` behalten bis einschließlich
320 px die separate Aktionszeile. Die offene Suche behält bis 320 px ihre
eigene Zeile. Gib die Textsprache für die Silbentrennung an.

```tsx
import '@chayns-ui/core/styles.css';
import { Accordion, AccordionGroup, IconButton, type AccordionReorder } from '@chayns-ui/core';

export function Prompts({ reorder, remove }: { reorder: AccordionReorder; remove: (id: string) => void }) {
  return <AccordionGroup reorder={reorder} lang="de">
    {reorder.order.map(id => <Accordion key={id} id={id}>
      <Accordion.Head actions={<IconButton variant="danger" icon="fa-trash" aria-label="Prompt löschen" onClick={() => remove(id)} />}>
        <Accordion.Head.Content title={id} />
      </Accordion.Head>
      <Accordion.Content>Prompt</Accordion.Content>
    </Accordion>)}
  </AccordionGroup>;
}
```
