## Einsatz

Profilbild einer Person oder eines Agents direkt auswählen, ersetzen oder löschen.

## Nicht geeignet

Für mehrere Dateien oder eine Bildbearbeitung mit Zwischenschritten.

## Alternativen

Avatar zeigt eine Identität an. FileUpload bietet eine Ablagefläche für Dateien.
ImageCrop ermöglicht einen festen Ausschnitt vor dem Speichern.

## Gut kombinierbar

Im SideKick-Beispiel stehen zwei TextFields rechts vom Bild. Alter und Job-Titel
teilen die nächste Zeile. Die TextArea darunter nutzt die ganze Breite.

## Verwendung

Die Anwendung übergibt die aktuelle Bildquelle und aktualisiert sie nach
erfolgreichem Speichern oder bestätigtem Löschen.

```tsx
import '@chayns-ui/core/profile-image-picker.css';
import { ProfileImagePicker, type ProfileImagePickerProps } from '@chayns-ui/core';

export function AgentImage(props: Pick<ProfileImagePickerProps, 'src' | 'onUpload' | 'onDelete'>) {
  return (
    <ProfileImagePicker
      {...props}
      name="Agent mit beschränkter Sichtbarkeit"
      labels={{
        add: 'Bild hinzufügen',
        actions: 'Bildaktionen',
        change: 'Ändern',
        remove: 'Löschen',
        busy: 'Bild wird aktualisiert',
        error: 'Das Bild konnte nicht aktualisiert werden.',
      }}
    />
  );
}
```

## Besonderheiten

Plus und Ändern öffnen direkt die Dateiauswahl. Auch dieselbe Datei lässt sich
erneut wählen. Prüfe Dateityp und Größe beim Upload. Bestätige das Löschen in
der Anwendung. Bei Abbruch bleibt die Quelle unverändert. Lehnt ein Callback
sein Promise ab, zeigt der Picker den lokalisierten Fehler. Die
[SideKick-Story](?path=/story/core-profileimagepicker--side-kick) verarbeitet
Dateien nur lokal und gibt temporäre Bild-URLs wieder frei.
