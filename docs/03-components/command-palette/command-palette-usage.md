## Einsatz

Provide rapid keyboard access to app-owned commands and navigation.

## Nicht geeignet

Als einziger Einstieg zu grundlegenden Funktionen.

## Alternativen

Sichtbare Navigation für alle regulären Wege.

## Gut kombinierbar

Mit der globalen Befehlsregistrierung einer Anwendung.

## Verwendung

Die Anwendung steuert Öffnung, Suchtext, Ergebnisse und Befehle.

```tsx
import '@chayns-ui/core/command-palette.css';
import { CommandPalette } from '@chayns-ui/core';

<CommandPalette open={false} aria-label="Befehlspalette" query="" commands={[]}
  labels={{ search: 'Aktionen suchen', close: 'Schließen', escapeHint: 'Esc', empty: 'Keine Ergebnisse' }}
  onOpenChange={() => undefined} onQueryChange={() => undefined} onCommand={() => undefined} />;
```

## Besonderheiten

Escape schließt die Palette. Die sichtbare Navigation bleibt weiterhin erreichbar.
