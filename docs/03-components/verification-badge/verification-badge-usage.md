## Einsatz

Expose confirmed identity status beside a name or avatar.

## Nicht geeignet

Bei unbestätigten Identitäten.

## Alternativen

Badge für andere Statusarten.

## Gut kombinierbar

Direkt neben dem angezeigten Namen.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/verification-badge.css';
import { VerificationBadge } from '@chayns-ui/core';

<span>Eva Fischer <VerificationBadge aria-label="Konto verifiziert" /></span>;
```

## Besonderheiten

Die Anwendung liefert die bestätigte Information und den zugänglichen Namen.
