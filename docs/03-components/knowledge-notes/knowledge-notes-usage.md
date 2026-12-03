## Einsatz

Compose linked Markdown notes, explicit document approvals and search results.

## Nicht geeignet

Für kurze TeamTalk-Kommentare.

## Alternativen

TeamTalkThread für ein Gespräch.

## Gut kombinierbar

Mit dem Speicher- und Suchdienst der Anwendung.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/styles.css';
import { KnowledgeNotes } from '@chayns-ui/business';

<KnowledgeNotes adapter={{ note: { id: 'notes', revision: 'r1', title: 'Projekt-Kickoff', markdown: 'Budget prüfen.' }, results: [], query: '' }}
  labels={{ body: 'Notiz', save: 'Speichern', dictate: 'Diktieren', attach: 'Anhang hinzufügen',
    knowledge: 'Wissensdatenbank', search: 'Suchen', empty: 'Keine Treffer',
    summarize: 'Thread zusammenfassen', document: 'Mail-zu-Dokument', documentText: 'Dokument',
    accept: 'Übernehmen', share: 'Freigeben' }} />;
```

## Besonderheiten

Der Adapter kontrolliert Revisionen, Suchergebnisse und dokumentierte Freigaben.
