## Einsatz

Compose an AI proposal with explicit approval and a typed service adapter.

## Nicht geeignet

Für Anfragen, die keine ausdrückliche Freigabe benötigen.

## Alternativen

ApprovalCard für eine präsentationale Karte ohne Business-Adapter.

## Gut kombinierbar

Am jeweiligen Objekt zusammen mit dem TeamTalk-Protokoll.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/styles.css';
import { AiApproval } from '@chayns-ui/business';

<AiApproval adapter={{
  record: { objectId: 'message', proposalId: 'proposal', operationKey: 'operation', state: 'proposed',
    title: 'Termin eintragen', origin: 'Sidekick', status: 'Vorgeschlagen', details: 'Freitag um 10 Uhr' },
  approve: () => Promise.resolve(),
}} labels={{ approve: 'Eintragen', reject: 'Ablehnen', retry: 'Erneut versuchen', pending: 'Wird ausgeführt', failure: 'Die Anforderung ist fehlgeschlagen' }} />;
```

## Besonderheiten

Der Dienst des Adapters verhindert eine doppelte Ausführung und behält die Protokollreferenz.
