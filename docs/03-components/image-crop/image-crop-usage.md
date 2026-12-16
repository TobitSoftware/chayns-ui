## Einsatz

Ein App-Icon mit festem Bildverhältnis erstellen.

## Nicht geeignet

Für komplexe Bildbearbeitung mit mehreren Ebenen.

## Alternativen

FileUpload genügt für unveränderte Dateien.

## Gut kombinierbar

In einem bereits geöffneten Dialog verwenden.

## Verwendung

Beispiel für ein quadratisches App-Icon.

```tsx
import '@chayns-ui/core/image-crop.css';
import { ImageCrop } from '@chayns-ui/core';

export function AppIcon({saveIcon,cancel}:{saveIcon:(blob:Blob)=>void;cancel:()=>void}) {
  return <ImageCrop outputSize={{width:1024,height:1024}} onConfirm={saveIcon}
    onCancel={cancel} labels={{heading:'Bild ablegen',chooseLabel:'Bild auswählen',requirements:'Bilddatei',preview:'Ausschnitt',instructions:'Ziehen, Punkt antippen oder Pfeiltasten verwenden. Plus und Minus zoomen.',zoom:'Zoom',formatZoom:(n:number)=>n+'×',formatPosition:(x:number,y:number)=>'X '+x+', Y '+y,loading:'Lädt …',error:'Bild konnte nicht verarbeitet werden',confirm:'Übernehmen',cancel:'Abbrechen'}} />;
}
```

## Besonderheiten

outputSize legt das Rechteck und die Pixelmaße der PNG-Datei fest. Die Anwendung liefert optional source als File oder URL. Remote-Bilder benötigen CORS-Freigabe. Eine neue Datei ersetzt die Vorschau. Verschiebe das Bild mit den Pfeiltasten oder dem Zeiger. Tippen zentriert einen Bildpunkt. formatPosition erhält den Versatz in Zielpixeln. Der Slider zoomt von 1 bis 4. In createDialog übernimmt die Anwendung Schließen, Speichern und Fokusrückgabe.
