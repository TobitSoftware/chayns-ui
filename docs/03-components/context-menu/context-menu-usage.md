## Einsatz

Offer up to six secondary commands on an object.

## Nicht geeignet

Für die primäre Aktion einer Seite oder eine eigene Ansicht.

## Alternativen

Ein sichtbarer Button eignet sich für eine einzelne häufige Aktion.

## Gut kombinierbar

Mit einem Listeneintrag oder einem Dateiobjekt.

## Verwendung

Der Auslöser bleibt sichtbar. Ein optionales Ziel kann dasselbe Menü per Rechtsklick öffnen.

```tsx
import '@chayns-ui/core/context-menu.css';
import { ContextMenu } from '@chayns-ui/core';

<ContextMenu aria-label="Dateiaktionen" items={[
  { id: 'copy', text: 'Kopieren', icon: 'fa-copy', onClick: () => console.log('copy') },
  { id: 'delete', text: 'Löschen', icon: 'fa-trash', destructive: true, onClick: () => console.log('delete') },
]} />;
```

## Besonderheiten

Destruktive Aktionen stehen am Ende. Die Anwendung liefert Texte, Aktionen und angezeigte Tastenkürzel.

Über `contentProps` erreichst du die äußere Popup-Fläche einschließlich `className`, nativer Attribute und Ref. Der Name und die Tastatursteuerung bleiben am Menü.

Beim Öffnen bleibt die Scrollposition erhalten. In transformierten
Containern nutzt das Menü bei Bedarf die native Popover-Funktion des
Browsers. Ohne diese Unterstützung kann der Container das Menü abschneiden.

### Ausrichtung

Ohne `alignment` öffnet das Menü bevorzugt unter dem Auslöser, linksbündig
mit dessen linker Kante. Das gilt auch beim Rechtsklick auf `target`.
Mit `alignment` gibst du die gewünschte Öffnungsrichtung an.

| Nach oben | Nach unten | Gemeinsame Kante mit dem Auslöser |
| --- | --- | --- |
| `top-left` | `bottom-left` | rechts, das Menü öffnet nach links |
| `top-center` | `bottom-center` | mittig |
| `top-right` | `bottom-right` | links, das Menü öffnet nach rechts |

Für eine Aktionsspalte am rechten Rand eignet sich etwa
`alignment="bottom-left"` oder `alignment={ContextMenuAlignments.BottomLeft}`.
Passt das Menü nur auf die andere Seite, wechselt es zwischen oben und unten.
Am Fensterrand verschiebt es sich bei Bedarf in den sichtbaren Bereich.

[Alle sechs Ausrichtungen ausprobieren](?path=/story/core-contextmenu--alignment)

Eine Linie trennt normale von destruktiven Aktionen nur, wenn beide Gruppen vorhanden sind.
Für eine einzelne Löschaktion nutzt die SideKick-Administration direkt den IconButton.
Die Anwendung liefert den lokalisierten Namen und den Handler.

```tsx
import '@chayns-ui/core/styles.css';
import { ButtonVariants, IconButton } from '@chayns-ui/core';

export function DeleteAction({ name, remove }: { name: string; remove: () => void }) {
  return <IconButton variant={ButtonVariants.Danger} icon="fa-trash" aria-label={name} onClick={remove} />;
}
```
