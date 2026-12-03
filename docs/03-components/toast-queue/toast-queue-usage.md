## Einsatz

Announce supplemental notifications in a visible queue.

## Nicht geeignet

Für kritische Informationen, die der Benutzer dauerhaft nachlesen können muss.

## Alternativen

Banner oder MessageBox für Informationen im jeweiligen Bereich.

## Gut kombinierbar

Mit einem Button als optionale Folgeaktion.

## Verwendung

Die Anwendung pflegt eine geordnete Liste und entfernt geschlossene Meldungen.

```tsx
import '@chayns-ui/core/toast-queue.css';
import { ToastQueue } from '@chayns-ui/core';

<ToastQueue aria-label="Benachrichtigungen" items={[{ id: 'save', title: 'Gespeichert', tone: 'success', dismissLabel: 'Meldung schließen' }]} onDismiss={(id) => console.log(id)} />;
```

## Besonderheiten

Es sind jeweils bis zu drei Meldungen sichtbar. Meldungen mit einer Aktion bleiben bis zum Schließen.
