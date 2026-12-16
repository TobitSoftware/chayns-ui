## Einsatz

Farben für Oberflächen direkt auswählen.

## Nicht geeignet

Für Bildbearbeitung oder Farbverläufe.

## Alternativen

Für reine Texteingabe genügt TextField.

## Gut kombinierbar

Popup und Slider sind bereits integriert.

## Verwendung

Beispiel mit optionaler Transparenz.

```tsx
import '@chayns-ui/core/color-picker.css';
import { useState } from 'react';
import { ColorPicker } from '@chayns-ui/core';

export function HeaderColor() {
  const [hex,setHex] = useState('#005EB8FF');
  return <ColorPicker label="Kopfleiste" alpha value={hex} onValueChange={setHex}
    presets={['#005EB8FF', '#FFFFFF80']} labels={{color:'Farbe wählen',hex:'Hex-Wert',invalid:'Ungültiger Farbwert',opacity:'Deckkraft',formatOpacity:(n:number)=>Math.round(n*100/255)+' %'}} />;
}
```

## Besonderheiten

Mit alpha gilt #RRGGBBAA, sonst #RRGGBB. Vorgaben nutzen dasselbe Format. formatOpacity erhält einen Wert von 0 bis 255. Der Trigger benennt Feld und Wert. Gültige Eingaben wirken sofort. Escape verwirft nur einen ungültigen Zwischenstand.
