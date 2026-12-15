## Einsatz

Kontrollierte Empfänger- und Betreffzeilen in einem Composer anordnen.

## Nicht geeignet

Für eine eigenständige Auswahl ohne Composer.

## Alternativen

SearchBox für eine einzelne Suche.

## Gut kombinierbar

Mit ComposerFrame und einer anwendungsseitigen Empfängersuche.

## Verwendung

Die Anwendung liefert Suchzustände, lokalisierte Beschriftungen und Callbacks.

```tsx
import '@chayns-ui/core/composer-frame.css';
import { ComposerAddressFields, ComposerFrame } from '@chayns-ui/core';
import type { ComposerAddressRow } from '@chayns-ui/core';

declare const to: ComposerAddressRow<string>;
declare const cc: ComposerAddressRow<string>;
declare const bcc: ComposerAddressRow<string>;

<ComposerFrame
  heading="Neue Nachricht"
  fields={<ComposerAddressFields to={to} cc={{ ...cc, visible: false, toggle: () => undefined }} bcc={{ ...bcc, visible: false, toggle: () => undefined }} />}
>
  Nachricht
</ComposerFrame>;
```

## Besonderheiten

Die Anwendung kontrolliert die Sichtbarkeit, Auswahl und den Betreff. Die
Komponente lädt und interpretiert keine Empfänger.
