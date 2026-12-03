## Einsatz

Show attachments in a small grid or a variable-aspect gallery.

## Nicht geeignet

Für Inhalte mit einer festen Lesereihenfolge im Masonry-Layout.

## Alternativen

Ein einzelnes, rein informatives Bild kann direkt als img eingebunden werden.

## Gut kombinierbar

Mit Anhängen einer Nachricht oder als Abschnitt in einer Card.

## Verwendung

Die Anwendung liefert Alt-Texte, zugängliche Aktionsnamen und öffnet das ausgewählte Bild.

```tsx
import '@chayns-ui/core/image-gallery.css';
import { ImageGallery } from '@chayns-ui/core';

<ImageGallery
  images={[{ id: 'sunrise', src: '/images/sunrise.jpg', alt: 'Sonnenaufgang am See', label: 'Sonnenaufgang öffnen' }]}
  onOpen={(id) => console.log(id)}
  formatRemaining={(count) => `+${count}`}
/>;
```

## Besonderheiten

Das letzte sichtbare Rasterbild zeigt die restliche Anzahl. Der Callback meldet die tatsächlich aktivierte Kachel.

Mit `detail.imageId` und `detail.render` kann die Anwendung das gewählte Bild und die benachbarten Bilder in derselben Reihenfolge anzeigen. Die Anwendung liefert die Bedienelemente der Detailansicht. [Laufzeitbeispiel](?path=/story/core-imagegallery--with-details).
