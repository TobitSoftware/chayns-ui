# Typewriter

## Einsatz

Für Consumer-Inhalte, die einschließlich Stream-Updates schrittweise erscheinen
sollen. Die Anwendung liefert jeweils die vollständigen aktuellen Children.

## Nicht geeignet

Nicht für Inhalte verwenden, die ohne JavaScript oder unmittelbar im
serverseitigen HTML verfügbar sein müssen: Der geplante Root ist bis zum Mount
leer.

## Alternativen

Ohne Animation kann die Anwendung ihre Inhalte direkt mit nativem HTML und
React rendern; dadurch entfällt die Typewriter-Warteschlange.

## Gut kombinierbar

Die Anwendung kann Typewriter mit ihren eigenen Nachrichten und zugänglichen
Skip-Aktionen kombinieren. Die Anzeige selbst übernimmt keine Datenbeschaffung
oder Screenreader-Ankündigung.

## Verwendung

Die Anwendung lädt die globale Token-Baseline und den Komponentenstil.

```tsx
import '@chayns-ui/core/typewriter.css';
import { Typewriter } from '@chayns-ui/core';

<Typewriter locale="de-DE">Hallo Welt</Typewriter>;
```

Bei Streams signalisiert die Anwendung deren Ende über den
`isStreaming`-Prop. Für eine neue Nachricht ist ein neuer React-Key vorgesehen.

## Besonderheiten

Locale, Accessible Names und erforderliche Ankündigungen verantwortet die
Anwendung. Eigene React-Komponenten werden als Ganzes ohne Animation angezeigt;
interaktive Controls und markierte kritische Layout-Container bleiben atomar.
Bei Reduced Motion oder aktivem `instant` erscheinen empfangene Inhalte sofort.
Bei 40 ms pro Wort benötigen 500 Wörter knapp 20 Sekunden. Für lange
Antworten eine zugängliche Aktion zum Überspringen anbieten. Vorhandene
Nachrichten mit `instant` anzeigen. Die Anwendung liefert einen vollständigen
Accessible Name ab Freigabe und setzt bei einem Wechsel von `contentEditable`
einen neuen Key. Eigene Komponenten müssen synchron rendern. Einmalige
Iteratoren vorher materialisieren. Portale und Promises sind nicht zulässig.
