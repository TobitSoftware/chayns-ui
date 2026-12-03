## Einsatz

Compose a draft for one or more channels from a typed application adapter.

## Nicht geeignet

Für schnelle Prompts an Sidekick oder kurze TeamTalk-Kommentare.

## Alternativen

SideKickInput und TeamTalkInput für deren eigene Kontexte.

## Gut kombinierbar

Mit der Suche und dem Entwurfsdienst deiner Anwendung.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/styles.css';
import { MultiChannelComposer } from '@chayns-ui/business';

<MultiChannelComposer adapter={{
  draft: { id: 'draft', revision: '1', recipients: [], subject: '', body: '' },
  query: '', suggestions: [], changeQuery: () => undefined, changeDraft: () => undefined,
}} labels={{
  heading: 'Neue Nachricht', recipients: 'Empfänger hinzufügen', remove: (name) => `${name} entfernen`, subject: 'Betreff',
  body: 'Nachricht', send: 'Senden', retry: 'Fehlgeschlagene Kanäle erneut versuchen', discard: 'Verwerfen',
  addAttachment: 'Anhang hinzufügen', requestProposal: 'Entwurf von Sidekick', acceptProposal: 'Entwurf übernehmen', rejectProposal: 'Vorschlag verwerfen',
}} />;
```

## Besonderheiten

Der Adapter kontrolliert Inhalt und Zustände. Ein Retry enthält nur fehlgeschlagene Kanäle.
