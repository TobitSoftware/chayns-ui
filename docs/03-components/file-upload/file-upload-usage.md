## Einsatz

Select files or propose dropped files for an application-owned upload.

## Nicht geeignet

Wenn nur eine vorhandene Datei verlinkt oder angezeigt werden soll.

## Alternativen

Button für reine Aktionen und ImageGrid für Bildanhänge.

## Gut kombinierbar

Mit TextField in Formularen. Die Anwendung kontrolliert den Upload.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/file-upload.css';
import { FileUpload } from '@chayns-ui/core';

<FileUpload
  heading="Dateien ablegen"
  chooseLabel="Dateien auswählen"
  requirements="PDF oder PNG bis 20 MB"
  accept=".pdf,.png"
  multiple
  onFiles={(files) => console.log(files)}
/>;
```

## Besonderheiten

Die Komponente meldet Dateien und rendert ihre Zustände. Gültigkeit und Transport liegen beim Consumer.
