## Einsatz

Einen Abschnitt, ein Formular oder eine Einstellung mit einem bleibenden Hinweis erklären. Die drei Darstellungen sind neutral, administrativ und warnend.

## Nicht geeignet

Feldfehler stehen am betroffenen Control. Eine kurzlebige Bestätigung oder ein schließbarer Hinweis für den gesamten Bereich benötigt ein anderes Muster.

## Alternativen

[Banner](?path=/docs/core-banner--docs) meldet einen Zustand für einen ganzen Bereich.

## Gut kombinierbar

Ein [Button](?path=/docs/core-button--docs) kann über den Slot `action` eine Folgeaktion auslösen. Native Links eignen sich für weiterführende Informationen.

## Verwendung

Die Überschrift bestimmt standardmäßig den zugänglichen Namen. Mit headingLevel passt sich die semantische Ebene an den umgebenden Abschnitt an.

```tsx
import '@chayns-ui/core/message-box.css';
import { MessageBox } from '@chayns-ui/core';

<MessageBox heading="Hinweis zur Aufbewahrung" headingLevel={2}>
  Gelöschte Nachrichten bleiben 30 Tage im Papierkorb.
</MessageBox>;
```

## Besonderheiten

Eine statische Warnung bleibt eine Notiz. Nur eine neu eingeblendete, dringende Warnung erhält ausdrücklich `tone="warning" role="alert"`. Alle Texte und Folgeaktionen kommen von der Anwendung. Das optionale Icon ist dekorativ.
