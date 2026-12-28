# @chayns-ui/business

The installed package includes checked examples for coding agents and developers in `dist/usage/<component-name>.md`. Load the global token baseline once at the application entry point and the public component styles shown in the example. React web applications supply matching React and React DOM versions (18 or 19).

Business components compose Core UI with application-controlled product data and actions. Core and React are peers; React 18 and 19 are supported.

## Styles

Business stylesheets do not import Core CSS. Load `@chayns-ui/core/styles.css` once,
then `@chayns-ui/business/styles.css`.

## TeamTalkInput

Load the token baseline once, then import Core and Business styles. Supply the controlled draft, members, search query, search results and localized labels. The component calls `onAddPeople` when the user confirms the temporary selection. `onSend` distinguishes a message from an explicit agreement. The consumer controls membership, transport and draft clearing. The complete checked example ships in `dist/usage/team-talk-input.md`.

## SideKickInput

```tsx
import { useState } from 'react';
import { SideKickInput, type SideKickDraft } from '@chayns-ui/business';
import type { ComposerLabels, RichTextDocument } from '@chayns-ui/core';
import '@chayns-ui/tokens/baseline.css';
import '@chayns-ui/tokens/patch.css';
import '@chayns-ui/core/styles.css';

function ChatInput({ labels, name, retainAndSend }: {
  labels: ComposerLabels;
  name: string;
  retainAndSend: (draft: SideKickDraft) => void;
}) {
  const [value, setValue] = useState<RichTextDocument>({ version: 1, content: [] });
  return <SideKickInput aria-label={name} layout="twoLine" labels={labels}
    value={value} onValueChange={setValue} onSend={retainAndSend} />;
}
```

Resolve all visible/accessibility labels in the application. `onSend` receives a detached snapshot before the controlled clear; retain it synchronously before starting asynchronous work. Keep failed drafts and referenced attachment resources for explicit retry, and update the attachment list yourself. A pending send does not lock new typing.

Actions, attachments, prompt chips, insertion snippets, recents and agent/model identities are supplied by the consumer. Prompt actions are separate from draft submission. Dictation is enabled by default when supported. Use dictation.disabled to hide it; an optional language overrides inherited HTML lang / browser language. Voice is shown only when voice.onStream is provided; state and onEnd are optional. Voice capture emits a live MediaStream; the component owns microphone tracks/mute/end while the application owns connection and transport.

The implementation follows the accepted functional-first design scope. Real-device, screenreader and final design acceptance are still required before release.


## Produktmuster

PriorityInbox, MultiChannelComposer, AiApproval, TeamTalkThread, ContactDossier,
SchedulePlanner, TaskBoard und KnowledgeNotes erwarten typisierte, von der
Anwendung kontrollierte Adapter. Diese Muster komponieren Core-Komponenten.
Importiere `@chayns-ui/core/styles.css` sowie die globale Token-Baseline am
Anwendungseinstieg. Die einzelnen Beispiele liegen im installierten Paket
unter `dist/usage`.

## EntityPicker

Use EntityPicker for controlled single or multiple selection of people and chayns
sites by default. Include `uac` in `kinds` to select UAC groups, or pass
`ENTITY_KINDS` for all three. Supply either local `entries` or an authorized
async `search` adapter. Each entry has a kind, ID (numeric for UAC, string for
people and sites), name and optional image URL. See `dist/usage/entity-picker.md`
for both typed examples, filtering, accessibility and localization.

For direct membership assignments, supply `assignment.onAdd` and update
`value` after saving. Assigned identities are excluded. The usage guide
includes a typed example with per-result feedback and cancellation.
Embedded applications can use Core ThemeScope and scoped token CSS instead
of the global baseline.
