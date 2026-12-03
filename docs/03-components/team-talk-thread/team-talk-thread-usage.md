## Einsatz

Show the object conversation with controlled paging, new entries and reactions.

## Nicht geeignet

Für freie Chats ohne zugehöriges Objekt.

## Alternativen

ConversationEntry für repräsentative Einträge ohne Datenadapter.

## Gut kombinierbar

Mit TeamTalkInput als Eingabeslot.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/styles.css';
import { TeamTalkThread } from '@chayns-ui/business';

<TeamTalkThread adapter={{ objectId: 'message', entries: [] }}
  labels={{ title: 'Gespräch', empty: 'Noch keine Beiträge', older: 'Ältere Beiträge laden', reveal: 'Neue Beiträge anzeigen', revoked: 'Beitrag zurückgezogen' }} />;
```

## Besonderheiten

Der Adapter kontrolliert Paging, neue Beiträge, Rechte und Reaktionen.
