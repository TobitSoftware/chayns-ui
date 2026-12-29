## Einsatz

Eine Farbe frei oder aus einer Palette wählen, zum Beispiel die Hauptfarbe einer Oberfläche.

## Nicht geeignet

Für Bildbearbeitung oder Farbverläufe.

## Alternativen

Für reine Texteingabe genügt TextField.

## Gut kombinierbar

Popup, ComboBox und TextField sind bereits integriert. In Einstellungen steht der Auslöser rechts neben Titel und Erklärung.

## Verwendung

Beispiel mit eigenen Farben.

```tsx
import '@chayns-ui/core/styles.css';
import { useState } from 'react';
import { ColorPicker } from '@chayns-ui/core';

export function AccentColor() {
  const [color, setColor] = useState('#0f6d7e');
  const [saved, setSaved] = useState<string[]>([]);
  return (
    <ColorPicker
      label="Hauptfarbe"
      value={color}
      onValueChange={setColor}
      savedColors={saved}
      onSavedColorsChange={setSaved}
      labels={{
        color: 'Sättigung und Helligkeit',
        saturation: 'Sättigung',
        brightness: 'Helligkeit',
        hue: 'Farbton',
        format: 'Farbformat',
        hex: 'Hex-Wert',
        rgb: 'RGB-Wert',
        invalid: 'Ungültiger Farbwert',
        saveColor: 'Farbe zur Auswahl hinzufügen',
      }}
    />
  );
}
```

## Besonderheiten

Mit `alpha` gilt #RRGGBBAA, sonst #RRGGBB. Vorgaben und gespeicherte Farben nutzen dasselbe Format. `alpha` benötigt zusätzlich `labels.opacity` und `labels.formatOpacity`, das einen Wert von 0 bis 255 erhält.

Beim Ziehen ändert sich zuerst nur die Vorschau. `onValueChange` folgt beim Loslassen. Eine Farbe aus der Palette übernimmt und schließt.

Ohne `presets` erscheint die Standardpalette, mit `presets={[]}` keine. Höchstens neun eigene Farben bleiben erhalten. Das Speichern übernimmt die Anwendung.
