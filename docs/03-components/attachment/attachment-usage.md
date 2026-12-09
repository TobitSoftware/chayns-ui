## Einsatz

Eine Datei kompakt mit Name, Typ und Größe darstellen. Eine Preview, ein
Download-Link und eine Remove-Aktion sind optional; Auswahl und Upload bleiben
Aufgabe der Anwendung.

```tsx
import '@chayns-ui/core/attachment.css';
import { Attachment } from '@chayns-ui/core';

<Attachment
  name="Tagesbericht.txt"
  mimeType="text/plain"
  size={2458}
  locale="de-DE"
  downloadUrl="/files/tagesbericht.txt"
  downloadLabel="Tagesbericht.txt herunterladen"
  onRemove={() => removeFile()}
  removeLabel="Tagesbericht.txt entfernen"
/>;
```

Ohne `preview` zeigt die Komponente ein zum MIME-Type passendes Datei-Icon.
`size` wird als Bytezahl übergeben und mit `locale` in dezimalen Einheiten
formatiert. Download- und Remove-Beschriftungen sind erforderlich, wenn die
jeweilige Aktion angezeigt wird.

Das gesamte Attachment ist maximal 24rem breit und passt sich schmaleren
Containern an. Lange Dateinamen werden einzeilig mit Ellipsis gekürzt; der
vollständige Name bleibt im DOM und wird zusätzlich per nativem `title`
angezeigt. Preview und Aktionen werden nicht mitgekürzt.

`MessageComposer` rendert dieselbe Komponente direkt aus `attachments`;
`SideKickInput` akzeptiert dieselben Datei-Daten.
