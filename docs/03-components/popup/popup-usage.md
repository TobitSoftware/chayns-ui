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
import '@chayns-ui/core/styles.css';
import { Popup } from '@chayns-ui/core';

<Popup>
  <Popup.Trigger>Details</Popup.Trigger>
  <Popup.Content>Weitere Informationen</Popup.Content>
</Popup>;
```

### Ausrichtung und sichere Bildschirmränder

Mit `alignment="bottom-left"` liegen die rechten Kanten von Popup und
Auslöser bündig. Ohne Angabe öffnet das Popup wie bisher linksbündig unter
dem Auslöser. `top-*` bevorzugt die Fläche darüber, `bottom-*` die darunter.
`-left` öffnet nach links, `-right` nach rechts und `-center` zentriert.
Du kannst dafür auch `ContextMenuAlignments.BottomLeft` und die übrigen
Werte des Enums verwenden. Rolle und Fokus bestimmt weiterhin
`interactiveContent`.

Die Positionierung verwendet an jeder Seite `env(safe-area-inset-*, 0px)`.
Setze die folgenden CSS-Variablen auf dem Dokument oder im Bereich des
Auslösers, wenn die Host-App eigene Abstände liefert. Jede Seite lässt
sich einzeln überschreiben. Auch CSS-Ausdrücke sind möglich.

```css
:root {
  --chayns-safe-area-top: env(safe-area-inset-top, 0px);
  --chayns-safe-area-right: max(90px, env(safe-area-inset-right, 0px));
  --chayns-safe-area-bottom: 34px;
  --chayns-safe-area-left: 0px;
}
```

Die Abstände gelten auch im Portal und im Top Layer. Reicht der Platz
nicht aus, wechselt das Popup die Seite oder rückt in den sicheren Bereich.
Hohe Popups scrollen. Untermenüs ohne seitlichen Platz klappen inline auf.
Die [SafeArea-Story](?path=/story/core-popup--safe-area) zeigt die Wirkung.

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
import '@chayns-ui/core/styles.css';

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
import '@chayns-ui/core/styles.css';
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

### Interaktive Popups im ThemeScope und im nativen Modal

Bei `interactiveContent` bestimmt der verbundene Trigger das Portalziel.
Ein vorhandener `ThemeScope` mit `@chayns-ui/tokens/scoped.css` gilt auch
für Popups in einem zweiten React-Root, solange ihr Trigger im DOM unter
dem Scope liegt. Innerhalb von `dialog.showModal()` bleibt die Fläche im
innersten Modal und verwendet dort den nächstgelegenen ThemeScope. Ein
unabhängiger Root ohne Theme-Kontext und passendes DOM-Umfeld fällt auf
`ownerDocument.body` zurück.

Wenn der Portalpfad Fixed-Positionierung an einen Vorfahren bindet, nutzt
Popup bei Browserunterstützung ein manuelles Popover auf derselben Fläche.
CSS-basierte Host-Overlays können dann darunter liegen. Im CSS-Fallback
kann ein transformierter Vorfahr die Positionierung beeinflussen oder die
Fläche abschneiden. Zusätzliche ThemeScopes und Portal-Workarounds für
diese Browser bleiben möglich.

### Einzug im Untermenü

Bei einem führenden `Icon` im Trigger beginnen die Icons der Untereinträge inline auf Höhe des Titelanfangs. Verwende dafür gleich gepolsterte Zeilen wie in [ResponsiveAccount](?path=/story/core-popup--responsive-account). Ohne Icon bleibt der bisherige Einzug erhalten. Die seitliche Liste hat ihre eigenen Innenabstände. Die Anwendung setzt `aria-current` auf die aktuelle Auswahl und kann lange Namen lokal per Ellipsis kürzen. Lass dabei den vollständigen Namen im DOM.
