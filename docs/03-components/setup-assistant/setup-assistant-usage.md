## Einsatz

Present a fixed sequence of setup steps with controlled progress.

## Nicht geeignet

Für unabhängige Ansichten oder eine beliebig navigierbare Liste.

## Alternativen

Tabs für gleichrangige Ansichten.

## Gut kombinierbar

Mit TextField und Checkbox innerhalb eines Schritts.

## Verwendung

Die Anwendung definiert Reihenfolge, Abschluss und angezeigten Inhalt.

```tsx
import '@chayns-ui/core/setup-assistant.css';
import { SetupAssistant } from '@chayns-ui/core';

<SetupAssistant steps={[{ id: 'connect', label: 'Konten verbinden', completed: false }]}
  currentId="connect" heading="Konten verbinden" onStepChange={(id) => console.log(id)}
  advance={{ label: 'Fertigstellen', onClick: () => console.log('finish') }}
>
  Verbinde dein Konto mit dem Postfach.
</SetupAssistant>;
```

## Besonderheiten

Abgeschlossene Schritte sind erreichbar. Der Consumer validiert und steuert den Fortschritt.
