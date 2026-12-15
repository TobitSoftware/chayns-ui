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

Für getrennte An-/Cc-/Bcc-Zeilen setzt die Anwendung zusätzlich `addressing` und
liefert eigene Suchzustände sowie `labels.addressing`. Bestehende Aufrufer ohne
`addressing` behalten die gemeinsame Empfängersuche. `draft.recipients` enthält
An, `draft.cc` und `draft.bcc` die weiteren Empfänger. Jeder Eintrag und jeder
Suchvorschlag benötigt eine stabile `item.personId`; ausgewählte Einträge
benötigen außerdem `channelIcon` und `channelColor` als `#RRGGBB`. Eine Person
darf insgesamt nur einmal vorkommen. Die Anwendung übernimmt die über
`changeDraft` vorgeschlagenen Änderungen einschließlich des Entfernens beim
Schließen einer Zeile und liefert lokalisierte Beschriftungen.

```tsx
import '@chayns-ui/core/styles.css';
import { MultiChannelComposer } from '@chayns-ui/business';
import type { MultiChannelComposerAdapter, MultiChannelComposerLabels } from '@chayns-ui/business';

declare const adapter: MultiChannelComposerAdapter;
declare const labels: MultiChannelComposerLabels;
declare const ccQuery: string;
declare const bccQuery: string;
declare const ccSuggestions: MultiChannelComposerAdapter['suggestions'];
declare const bccSuggestions: MultiChannelComposerAdapter['suggestions'];
declare const setCcQuery: (value: string) => void;
declare const setBccQuery: (value: string) => void;

<MultiChannelComposer
  adapter={{
    ...adapter,
    addressing: {
      cc: { query: ccQuery, suggestions: ccSuggestions, changeQuery: setCcQuery },
      bcc: { query: bccQuery, suggestions: bccSuggestions, changeQuery: setBccQuery },
    },
  }}
  labels={{
    ...labels,
    addressing: {
      to: 'An',
      toPlaceholder: 'Empfänger hinzufügen',
      cc: 'Cc',
      ccPlaceholder: 'Empfänger in Kopie',
      bcc: 'Bcc',
      bccPlaceholder: 'Empfänger in Blindkopie',
      subjectPlaceholder: 'Betreff hinzufügen',
    },
  }}
/>;
```

Optional ersetzen `children` das Standard-Textfeld. Die Anwendung verantwortet
die zugängliche Beschriftung sowie Format und Synchronisierung des Editorwerts
mit `draft.body`. So können Markdown- oder HTML-Inhalte verwendet werden:

```tsx
import '@chayns-ui/core/styles.css';
import '@chayns-ui/business/styles.css';
import { MarkdownEditor, MultiChannelComposer } from '@chayns-ui/business';
import type { MultiChannelComposerAdapter, MultiChannelComposerLabels } from '@chayns-ui/business';

declare const adapter: MultiChannelComposerAdapter;
declare const labels: MultiChannelComposerLabels;

<MultiChannelComposer adapter={adapter} labels={labels}>
  <MarkdownEditor
    aria-label={labels.body}
    value={adapter.draft.body}
    onValueChange={(body) => adapter.changeDraft({ ...adapter.draft, body })}
  />
</MultiChannelComposer>;
```

`HtmlEmailEditor` wird entsprechend zusammengesetzt; `draft.body` enthält dann
HTML. Für E-Mail-spezifische Ausgabe und deren serverseitige Bereinigung gelten
die Hinweise in der HtmlEmailEditor-Dokumentation.

Die Stories `Business/MultiChannelComposer:MarkdownContent` und
`Business/MultiChannelComposer:HtmlContent` zeigen beide Editoren zusammen mit
den Empfängerzeilen und dem Betreff.
