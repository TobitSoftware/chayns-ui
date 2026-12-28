# chayns UI

`chayns UI` ist ein modulares UI-System auf Basis von React und TypeScript für
chayns-Anwendungen. Es liefert konsistente, barrierefreie Core-Komponenten auf
Grundlage zentraler Design Tokens – ohne Business-Logik und ohne Laufzeit-Magie.

- **Storybook (Live):** https://tobitsoftware.github.io/chayns-ui/
- **Design-System-Referenz:** https://tappqa.tobit.com/Bodywork/Designsystem/
- **Mitwirken & Releases:** [`CONTRIBUTING.md`](./CONTRIBUTING.md)

## Ziele

- konsistente, wiederverwendbare UI-Komponenten,
- klare Trennung von UI und Business-Logik,
- zentrale Design Tokens und CSS-Variablen,
- Accessibility (WCAG 2.2 AA) von Beginn an,
- perfektes Tree-Shaking dank granularer, seiteneffektfreier Exports,
- eindeutige, maschinenlesbare Regeln für Komponenten und deren Einsatz.

## Aktueller Projektstatus

Das Projekt ist gate-gesteuert. Der aktuelle Core umfasst unter anderem
Buttons, Card, List, Accordion, Avatar, Badge, Banner, ComboBox, Popup und
native Form Controls. Layout enthält AppLayout und Tabs. Jede Komponente besitzt
eine dokumentierte Specification und Readiness-Bewertung unter `docs/`.

## Pakete

| Paket | Inhalt |
|---|---|
| [`@chayns-ui/core`](./packages/core) | React-Core-Komponenten (ESM-only, explizite CSS-Exports) |
| [`@chayns-ui/tokens`](./packages/tokens) | generierte Token-Stylesheets und optionaler Accent-Resolver |
| [`@chayns-ui/layout`](./packages/layout) | AppLayout und Tabs |
| [`@chayns-ui/business`](./packages/business) | SideKickInput, TeamTalkInput, MarkdownEditor und acht Adapter-basierte Produktmuster |

## In einem Projekt verwenden

```sh
pnpm add @chayns-ui/core @chayns-ui/tokens react react-dom
```

```tsx
import { Button, IconButton, SplitButton } from '@chayns-ui/core';

// Einmal pro App die Token-Basis laden:
import '@chayns-ui/tokens/baseline.css';
import '@chayns-ui/tokens/patch.css';

// Einmal pro App das CSS aller Core-Komponenten laden:
import '@chayns-ui/core/styles.css';

export function Example() {
  return (
    <>
      <Button icon="fa-floppy-disk" variant="primary">
        Speichern
      </Button>
      <IconButton aria-label="Optionen" icon="fa-ellipsis" variant="ghost" />
      <SplitButton
        items={[{ icon: 'fa-clock', text: 'Später senden', onClick: () => undefined }]}
        variant="primary"
      >
        Senden
      </SplitButton>
    </>
  );
}
```

Der globale Import von `@chayns-ui/tokens/baseline.css` (Alias `@chayns-ui/tokens/token.css`) lädt Roboto und Font Awesome 7 vom chayns-CDN. Er setzt auf `html` die vererbbare Basisgröße aus `--fs-body`: S 12,6 px, M 14 px und L 15,75 px. Komponentenspezifische Textrollen verwenden weiterhin ihre eigenen Tokens. Importiere zusätzlich einmal `@chayns-ui/core/styles.css`.

Komponenten-CSS importiert keine anderen Stylesheets. Lade `styles.css` einmal pro
App und kombiniere es nicht mit Einzeldateien, sonst wird CSS doppelt geladen.
`@chayns-ui/layout/styles.css` und `@chayns-ui/business/styles.css` enthalten nur ihr
eigenes CSS und werden nach dem Core-CSS geladen. Wer nur einzelne Dateien lädt, muss
deren Abhängigkeiten selbst importieren; die
[Zuordnung](./packages/core/README.md#enthaltene-komponenten) nennt sie.

Der Anwendungseinstieg setzt Farbmodus und Dichte gemeinsam auf dem Dokumentelement, zum Beispiel `<html class="theme-light theme-density-m">`. Die Baseline enthält Skala, Motion und Farben. Die Komponentenbeispiele in Storybook zeigen ihre öffentlichen CSS-Imports. Die [Core-Paketdokumentation](./packages/core/README.md) enthält die vollständige Zuordnung sowie die Diagnose bei abweichender Button-Höhe.

Der [Bodywork-Abgleich vom 03.12.2026](./docs/03-components/bodywork-audit-2026-12-03.md) dokumentiert die Browsermessungen und offenen Designentscheidungen. Die [Business-Spezifikationen](./docs/03-components/business-pattern-specifications.md) beschreiben die acht Produktmuster und ihre Consumer-Adapter.

Die [Business-Beispiele](./docs/03-components/business-pattern-specifications.md) umfassen Prioritäts-Postfach, Mehrkanal-Composer, KI-Freigaben, TeamTalk, Kontaktakte, Kalender, Aufgaben und Notizen.

## Lokal entwickeln

Voraussetzungen: Node 24.19.0 und das über `packageManager` gepinnte pnpm 11.22.0.

```sh
corepack enable
corepack pnpm install --frozen-lockfile
corepack pnpm storybook   # Storybook unter http://localhost:6006
corepack pnpm verify      # komplette Qualitätskette
```

Anpassungen am Package, Namenskonventionen und der Release-Ablauf sind in
[`CONTRIBUTING.md`](./CONTRIBUTING.md) beschrieben.

## Logische Bereiche

- Core UI
- Business Components
- Layout Components
- Design Tokens / CSS
- Documentation & AI Specifications

## Eingebettete Anwendungen

Importiere am App-Einstieg `@chayns-ui/tokens/scoped.css` anstelle der globalen Baseline. Roboto und Font Awesome stellt der Host bereit oder lädt einmal `@chayns-ui/tokens/fonts.css`. Der Font-Awesome-Import wirkt dokumentweit und ist daher ausdrücklich separat.

ThemeScope ersetzt den bisherigen div-Wrapper und übernimmt die Schriftgröße aus dem chayns-CSS des Hosts. Die Abstände folgen der M-Skala. Setze colorMode auf light, dark oder auto. accessibilityMode ist standard, high-contrast oder color-deficiency. Übergib `themeColors={resolveThemeColors(accent)}` aus dem Tokens-Paket. Geöffnete Portale übernehmen Änderungen ohne neuen Mount.

Das interne Portalziel bleibt im Wrapper. Lege scrollende oder transformierte Bereiche darunter an. Transform, Filter und Containment an Vorfahren können die feste Positionierung einschränken. Der nächste Scope gewinnt. Ohne Scope bleibt das Portalziel document.body. In separat gemounteten createDialog-Ansichten dieselben Theme-Werte erneut übergeben und bei eigenen Dokumenten die Styles dort laden. In Module Federation müssen Anbieter und Nutzer dieselbe Core-Instanz teilen.

```tsx
import '@chayns-ui/tokens/scoped.css';
import '@chayns-ui/core/styles.css';
import { resolveThemeColors } from '@chayns-ui/tokens';
import { ThemeScope, Popup } from '@chayns-ui/core';

export function EmbeddedApp() {
  return (
    <ThemeScope colorMode="dark" themeColors={resolveThemeColors("#005EB8")}>
      <Popup>
        <Popup.Trigger>Details</Popup.Trigger>
        <Popup.Content>Informationen zum Modell</Popup.Content>
      </Popup>
    </ThemeScope>
  );
}
```
