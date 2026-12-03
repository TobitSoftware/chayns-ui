## Einsatz

Display a conversation entry, author, significance and reactions.

## Nicht geeignet

Für chronologische Ereignisse ohne Gesprächsbezug.

## Alternativen

Timeline für Ereignisse und systemseitige Aktivitäten.

## Gut kombinierbar

Mit ReactionChip in einer List.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/conversation-entry.css';
import { ConversationEntry, List } from '@chayns-ui/core';

<List><ConversationEntry author="Eva Fischer" dateTime="2026-12-03T09:30:00+01:00" timeLabel="09:30">
  Ich bin beim Projektmeeting dabei.
</ConversationEntry></List>;
```

## Besonderheiten

Uhrzeit und Lesetext werden getrennt übergeben.
