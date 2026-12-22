## Einsatz

Viele vergleichbare Einträge in einer vertikalen Folge zeigen, etwa Nachrichten oder Projekte. Titel, optionale Identität und kurze Vorschau helfen beim schnellen Erfassen; eine Zeile kann navigieren oder eine Aktion auslösen. Die dreizeilige Darstellung passt zu Posteingängen, wenn Absender, Betreff und Vorschau gemeinsam wichtig sind.

## Nicht geeignet

Für mehrere gleichzeitig vergleichbare Eigenschaften ist eine Tabelle geeigneter. Eine List-Zeile ist kein Aufklapper und kein Ersatz für eigenständigen umfangreichen Inhalt.

## Alternativen

[Accordion](?path=/docs/core-accordion--docs) klappt Inhalt unter einem Eintrag auf. Eine native Tabelle stellt mehrere Eigenschaften spaltenweise gegenüber. [Card](?path=/docs/core-card--docs) bündelt einen eigenständigen Inhalt.

## Gut kombinierbar

[Avatar](?path=/docs/core-avatar--docs) passt in den Leading-Slot. [Badge](?path=/docs/core-badge--docs) beschreibt den Eintrag. Separate [IconButton](?path=/docs/core-iconbutton--docs)-Aktionen gehören in Trailing, außerhalb der primären Zeilenaktion.

## Verwendung

`List.Item` unter List und die Inhalts-Parts unter dem jeweiligen Item einsetzen. `List.Item.Action` mit `href` ist ein Link; ohne `href` ein Button für einen Handler.

```tsx
import '@chayns-ui/core/list.css';
import { List } from '@chayns-ui/core';

<List>
  <List.Item>
    <List.Item.Action href="/details">
      <List.Item.Title>Projekt</List.Item.Title>
    </List.Item.Action>
  </List.Item>
</List>;
```

Für die dreizeilige Darstellung liefert Body die benannten Slots; die Vorschau
wird nach zwei Zeilen gekürzt. Zeit und Beschriftungen kommen bereits lokalisiert
von der Anwendung.

```tsx
import '@chayns-ui/core/list.css';
import { List, ListItemAppearances } from '@chayns-ui/core';

<List>
  <List.Item
    appearance={ListItemAppearances.ThreeLine}
    hoverActions={[
      { id: 'complete', icon: 'fa-check', title: 'Erledigen', onClick: () => {} },
    ]}
  >
    <List.Item.Action href="/messages/42" aria-current="true">
      <List.Item.Body
        sender="Thomas Dahm"
        info={<time dateTime="09:12">09:12</time>}
        status={<List.Item.Status label="Ungelesen" />}
      >
        <List.Item.Title>Anlieferung für den Partnerabend</List.Item.Title>
        <List.Item.Description>
          Die Anlieferung ist bestätigt. Sarah braucht noch die finale Gästeliste.
        </List.Item.Description>
      </List.Item.Body>
    </List.Item.Action>
  </List.Item>
</List>;
```

## Besonderheiten

`<List.Item active>` hebt den Eintrag mit `var(--accent-201)` hervor, auch
beim Hover und bei eingeblendeten Hover-Aktionen. Deren Hintergrund folgt dem
aktiven Eintrag. Ohne `active` bleibt die Darstellung unverändert. Die Prop
setzt keine ARIA-Auswahl; `aria-current` wird bei Navigation weiterhin passend
am Item oder an dessen Action gesetzt.

`hoverActions` am Item zeigt Icon-Aktionen animiert rechts über der ersten
Textzeile. Metadaten und bei Bedarf der Absender werden dabei überdeckt.
Die Buttons sind per Tab erreichbar und werden bei Tastaturfokus eingeblendet;
sie lösen nicht die primäre Zeilenaktion aus. `title` liefert den lokalisierten
Tooltip und Accessible Name. Mit Reduced Motion entfällt die Einblendanimation.
Der Hintergrund der Action-Zeile folgt automatisch der aktuellen
Hintergrundfarbe des Items, auch bei Consumer-Styling und Zustandswechseln.

Für Popup-Aktionen steht zusätzlich `popup: ({ close }) => ReactNode` bereit:

```tsx
import { List } from '@chayns-ui/core';
import '@chayns-ui/core/list.css';

<List>
  <List.Item
    appearance="three-line"
    hoverActions={[
      {
        id: 'more',
        icon: 'fa-ellipsis',
        title: 'Weitere Aktionen',
        popup: ({ close }) => <button onClick={close}>Fertig</button>,
      },
    ]}
  >
    <List.Item.Action>
      <List.Item.Body sender="Anna">
        <List.Item.Title>Kundenreport</List.Item.Title>
      </List.Item.Body>
    </List.Item.Action>
  </List.Item>
</List>;
```

Listen, ein `DateTimePicker` mit `inline` und eigene Formular-Komponenten sind
mögliche Inhalte. Hooks gehören in eine gerenderte React-Komponente, nicht in
den Render-Callback. Ohne Popup bleibt `onClick` erforderlich; mit Popup ist es
optional und kann das Umschalten per `preventDefault()` verhindern.
Das Popup fokussiert den ersten Control oder seinen Container. Tab bedient den
Inhalt, Verlassen schließt es. Escape und `close()` stellen den Trigger-Fokus
wieder her; Außenklick schließt ohne Fokusverschiebung. Die Actions bleiben
währenddessen sichtbar. Auswahl und Schließen nach einer Auswahl verantwortet
die Anwendung.

Eine Zeile besitzt eine primäre Aktion; zusätzliche Buttons oder Links bleiben Geschwister dieser Aktion, keine interaktiven Kinder. `Title` und `Description` strukturieren den Inhalt. Die Slots `sender`, `info` und `status` sind nicht interaktiv und für die dreizeilige Darstellung vorgesehen. Ein Status-Punkt benötigt seine lokalisierte `label`-Beschreibung. `aria-current="true"` kennzeichnet den aktuellen Eintrag, ohne ein eigenes Auswahlmodell einzuführen. Liste und Einträge beschaffen keine Daten oder Router-Zustände selbst.

### Große Listen mit react-virtuoso

Die Anwendung besitzt das Scrollfenster. Für die ungruppierte Virtuoso-Liste
(Vertrag von react-virtuoso 4.18.11) registriere stabile Adapter außerhalb des
Renderns unter `components.List` und `components.Item`. Der Listenadapter
leitet den Mess-Ref an das echte `ul` von List sowie Style, Test-ID und
Children weiter. Virtuoso typisiert seinen Mess-Ref in dieser Version für ein
div. Grenze diese Typanpassung auf den Listenadapter ein. Der Item-Adapter
rendert genau ein `List.Item`, übernimmt Style und alle data-Attribute und
filtert die Virtuoso-Props `item` und `context` vor dem DOM-Spread heraus.
`itemContent` liefert nur den Inhalt, etwa eine List.Item.Action. Ein
zusätzliches div zwischen ul und li würde die Listensemantik zerstören.

Verwende `computeItemKey` mit der stabilen fachlichen ID. Bei bekanntem
Umfang erhält jedes li `aria-setsize` mit der gefilterten Gesamtzahl und
`aria-posinset` mit der absoluten Position ab eins. Bei unbekannter
Gesamtzahl verwende -1 für die Größe. Aktualisiere Positionen nach Filterung.
Beispiel für das gerenderte Fenster innerhalb dieser Adapter:

```tsx
import '@chayns-ui/core/list.css';
import { List } from '@chayns-ui/core';

export function MemberWindow({ rows, start, total, label }: {
  rows: { id: string; name: string; href: string }[];
  start: number;
  total: number;
  label: string;
}) {
  return (
    <List aria-label={label}>
      {rows.map((row, i) => (
        <List.Item key={row.id} aria-setsize={total} aria-posinset={start + i + 1}>
          <List.Item.Action href={row.href}>
            <List.Item.Title>{row.name}</List.Item.Title>
          </List.Item.Action>
        </List.Item>
      ))}
    </List>
  );
}
```

Tab erreicht nur gemountete Aktionen. Für den Wechsel über den Fensterrand
halte die nächste Zeile in beiden Richtungen per Overscan bereit. Falls das
Ziel noch fehlt, merke die Ziel-ID, rufe `scrollToIndex` auf und fokussiere
die Zielaktion erst nach dem Mount über ihren Ref. Respektiere Shift+Tab
und lasse Tab am echten Listenende aus der Liste herausführen. Bei Filterung
den Fokus auf der Suche erhalten. Wenn der Container fokussierte Zeilen beim
Scrollen entfernt und keine Fokuswiederherstellung leisten kann, verwende
stattdessen seitenweise Navigation mit Pagination. Prüfe Vorwärts- und
Rückwärtsnavigation an beiden Fenstergrenzen in der Anwendung.

So verbindet die Anwendung die Adapter mit Virtuoso für eine zusammenhängende
Liste ab Index 0. Der umgebende Scrollbereich benötigt eine definierte Höhe.
Das Beispiel zeigt die DOM-Anbindung. Die oben beschriebene Fokussteuerung
an den Fenstergrenzen gehört in die jeweilige Anwendung.

```jsx
import { forwardRef } from 'react';
import { Virtuoso } from 'react-virtuoso';
import { List } from '@chayns-ui/core';
import '@chayns-ui/core/list.css';

const components = {
  List: forwardRef(function MemberList({ context, ...props }, ref) {
    return <List {...props} ref={ref} aria-label={context.label} />;
  }),
  Item({ context, item, ...props }) {
    return (
      <List.Item {...props} aria-setsize={context.total}
        aria-posinset={props['data-item-index'] + 1} />
    );
  },
};

export function Members({ rows, label }) {
  return (
    <Virtuoso
      data={rows}
      minOverscanItemCount={1}
      context={{ label, total: rows.length }}
      components={components}
      computeItemKey={(_, row) => row.id}
      itemContent={(_, row) => (
        <List.Item.Action href={row.href}>
          <List.Item.Title>{row.name}</List.Item.Title>
        </List.Item.Action>
      )}
    />
  );
}
```

### Statische Zeilen mit Aktionen

Mit `appearance="responsive"` oder `ListItemAppearances.Responsive` liegen `Leading`, `Body` und `Trailing` direkt in `List.Item`. Lasse `Action` und `hoverActions` weg. Titel und Beschreibung dürfen mehrzeilig werden. Die Zeile stellt die Innenabstände bereit. Im Trailing-Slot stehen Badge, Menü und Switch in DOM-Reihenfolge. Bis einschließlich 320 px Zeilenbreite wechseln sie rechtsbündig in eine weitere Zeile. Verwende einen eindeutigen Namen pro Control, etwa „Zugriff für Alexandra Mustermann“.

Bei asynchronen Änderungen behält die Anwendung die Zeile und ihre Controls unter stabilen Schlüsseln im DOM. `aria-busy` meldet die laufende Anfrage. Bei Fensterung verwaltet die Anwendung `aria-posinset` und `aria-setsize`, misst die tatsächliche Höhe über den li-Ref nach Änderungen und hält die fokussierte Zeile im gerenderten Ausschnitt. Keine feste Zeilenhöhe voraussetzen. Siehe [Aktionen](?path=/story/core-list--responsive-actions) und [257 px](?path=/story/core-list--narrow-actions).

```tsx
import '@chayns-ui/core/list.css';
import '@chayns-ui/core/avatar.css';
import '@chayns-ui/core/badge.css';
import '@chayns-ui/core/context-menu.css';
import '@chayns-ui/core/switch.css';
import { Avatar, Badge, ContextMenu, List, Switch } from '@chayns-ui/core';

<List aria-label="Mitglieder">
  <List.Item appearance="responsive">
    <List.Item.Leading><Avatar name="Eva Sommer" /></List.Item.Leading>
    <List.Item.Body>
      <List.Item.Title>Eva Sommer</List.Item.Title>
      <List.Item.Description>Unternehmenskommunikation</List.Item.Description>
    </List.Item.Body>
    <List.Item.Trailing>
      <Badge size="sm" tone="success">Admin</Badge>
      <ContextMenu aria-label="Aktionen für Eva Sommer"
        items={[{ id: 'copy', text: 'Adresse kopieren', icon: 'fa-copy', onClick: copy }]} />
      <Switch hideLabel>Zugriff für Eva Sommer</Switch>
    </List.Item.Trailing>
  </List.Item>
</List>;
```

Für die Verbrauchsliste die Sprache am Dokument oder am Listenelement setzen.
Chrome kann dann verfügbare Trennwörterbücher nutzen. Fehlt ein Wörterbuch,
bleibt der Umbruch innerhalb langer Einzelwörter möglich. Bei variablen
Zeilenhöhen muss eine virtualisierte Liste nach Breitenänderungen neu messen.

```tsx
import '@chayns-ui/core/list.css';
import '@chayns-ui/core/avatar.css';
import { Avatar, List } from '@chayns-ui/core';

<List lang="de">
  <List.Item appearance="responsive">
    <List.Item.Leading><Avatar name="Ada" size="small" aria-hidden /></List.Item.Leading>
    <List.Item.Body>
      <List.Item.Title>Erstellung des Erinnerungsprofils</List.Item.Title>
      <List.Item.Description>Heute</List.Item.Description>
    </List.Item.Body>
    <List.Item.Trailing>12.345,67 Credits</List.Item.Trailing>
  </List.Item>
</List>;
```
