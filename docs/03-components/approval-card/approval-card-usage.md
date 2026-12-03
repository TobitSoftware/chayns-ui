## Einsatz

Present a controlled approval request and its current status.

## Nicht geeignet

Bei statischen Hinweisen ohne Statuswechsel.

## Alternativen

MessageBox für einen statischen Hinweis.

## Gut kombinierbar

Mit den nativen Button-Aktionen im Action-Slot.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/approval-card.css';
import { ApprovalCard } from '@chayns-ui/core';

<ApprovalCard state="proposed" title="Termin eintragen" origin="Sidekick" status="Vorgeschlagen">
  Freitag um 10 Uhr.
</ApprovalCard>;
```

## Besonderheiten

Sichtbarer Zustand und zugängliche Rückmeldung kommen aus der Anwendung.
