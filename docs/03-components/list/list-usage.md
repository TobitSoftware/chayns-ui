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
