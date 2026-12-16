## Einsatz

Show empty, loading, error, partial or offline status within a page section.

## Nicht geeignet

Für die Validierung einzelner Felder oder für kurze globale Rückmeldungen.

## Alternativen

MessageBox für einen Hinweis in einem ansonsten verfügbaren Bereich.

## Gut kombinierbar

Mit geladenen Listeneinträgen, wenn der Datenbestand nur teilweise verfügbar ist.

## Verwendung

Die Anwendung bestimmt den Status. Übergib eine Aktion, wenn tatsächlich ein nächster Schritt verfügbar ist.

```tsx
import '@chayns-ui/core/section-state.css';
import { SectionState } from '@chayns-ui/core';

<SectionState state="offline" title="Offline">Änderungen werden bei bestehender Verbindung übernommen.</SectionState>;
```

## Besonderheiten

Laden bleibt als Text verständlich. Teilweise oder offline verfügbare Daten bleiben separat bedienbar.

Bei bekanntem Layout ohne sichtbaren Ladetext verwende [Skeleton](?path=/docs/core-skeleton--docs)
in einem benannten Bereich mit `aria-busy`. Der Ladezustand von SectionState
benötigt weiterhin einen sichtbaren Titel.
