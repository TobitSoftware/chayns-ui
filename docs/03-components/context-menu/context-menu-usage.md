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
