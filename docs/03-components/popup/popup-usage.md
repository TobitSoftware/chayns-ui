## Einsatz

Eine nicht modale, am Auslöser verankerte Fläche für kurze kontextbezogene Informationen oder Controls öffnen. Die Fläche ergänzt den aktuellen Kontext, ohne die übrige Oberfläche als Dialog zu sperren.

## Nicht geeignet

Keine modale Bestätigung oder komplexen eigenständigen Workflow darin verstecken. Ein generisches Popup bekommt nicht automatisch die Semantik und Fokusführung eines Aktionsmenüs.

## Alternativen

[Tooltip](?path=/docs/core-tooltip--docs) liefert eine kurze, nicht interaktive Erklärung. Ein Dialog wäre für modale Entscheidungen geeignet, ist jedoch noch keine verfügbare Library-Komponente.

## Gut kombinierbar

[PopupList](?path=/story/core-popup--action-list) baut auf Popup auf und ergänzt dessen Fläche um Aktionsmenü, Keyboard-Bedienung und Fokusführung. [Button](?path=/docs/core-button--docs) und [Card](?path=/docs/core-card--docs) können im generischen Popup eigene Inhalte darstellen.

## Verwendung

`Popup.Trigger` und `Popup.Content` unter demselben Popup zusammensetzen. Der Trigger öffnet die Fläche; `open`/`onOpenChange` kann den Zustand extern steuern, `defaultOpen` setzt den Anfang.

```tsx
import '@chayns-ui/core/popup.css';
import { Popup } from '@chayns-ui/core';

<Popup>
  <Popup.Trigger>Details</Popup.Trigger>
  <Popup.Content>Weitere Informationen</Popup.Content>
</Popup>;
```

## Besonderheiten

Escape und Außenklick schließen standardmäßig; beide Verhaltensweisen sind abschaltbar. Content wird in einem Portal positioniert. Das generische Popup setzt keinen Menüfokus und keine Menürolle: Für ein Aktionsmenü PopupList verwenden. Trigger- und Content-Props sowie Refs adressieren ihre jeweiligen nativen Elemente.

Für mehrere Aufklapper, Nutzungsanzeigen und Aktionen `interactiveContent`
setzen und der Fläche einen lokalisierten Namen geben. Der Fokus springt
zum ersten bedienbaren Element, ersatzweise auf die Fläche selbst. Tab und
Shift+Tab bewegen sich durch die Inhalte. Beim Verlassen schließt die Fläche.
Escape setzt den Fokus zurück. Aktionen innerhalb der Fläche schließen diese
nur auf Veranlassung der Anwendung, etwa über einen kontrollierten Open-State.
Trennlinien lassen sich als native `hr` zwischen Gruppen einfügen.

```tsx
import { Accordion, Popup, Progress } from '@chayns-ui/core';
import '@chayns-ui/core/popup.css';
import '@chayns-ui/core/accordion.css';
import '@chayns-ui/core/progress.css';

<Popup interactiveContent>
  <Popup.Trigger>Marketing</Popup.Trigger>
  <Popup.Content aria-label="Konto">
    <Accordion title="Workspace">
      <Accordion.Content>Marketing</Accordion.Content>
    </Accordion>
    <hr />
    <Progress label="Nutzung" value={25} />
    <hr />
    <a href="/settings">Einstellungen</a>
  </Popup.Content>
</Popup>;
```

### Verschachtelte Kontobereiche

In einem benannten interaktiven Dialog öffnet `Popup.Submenu` eine Gruppe von
Bedienelementen. Auf schmalen Geräten und bei Touch bleibt sie in der Liste.
Verwende einen nicht interaktiven Titel. Markiere die aktuelle Auswahl etwa mit
`aria-pressed` und einem Häkchen. Die Anwendung entscheidet nach Auswahl über
das Schließen. Siehe Core/Popup → ResponsiveAccount.

```tsx
import '@chayns-ui/core/popup.css';
import { Popup } from '@chayns-ui/core';

export function Account() {
  return (
    <Popup interactiveContent>
      <Popup.Trigger>Konto</Popup.Trigger>
      <Popup.Content aria-label="Konto">
        <Popup.Submenu label="Server">
          <a href="/server">Server verwalten</a>
        </Popup.Submenu>
      </Popup.Content>
    </Popup>
  );
}
```
