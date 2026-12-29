## Einsatz

Ein Theme für alle Controls und Overlays einer App setzen.

## Nicht geeignet

Für die Gestaltung eines einzelnen Controls.

## Alternativen

Auf einer selbst kontrollierten Seite reicht die globale Baseline.

## Gut kombinierbar

Popup, Tooltip, ComboBox und alle anderen Core-Portale.

## Verwendung

Beispiel für einen dunklen Anwendungsbereich.

```tsx
import '@chayns-ui/core/styles.css';
import { ThemeScope, Popup } from '@chayns-ui/core';

export function EmbeddedApp() {
  return (
    <ThemeScope colorMode="dark">
      <Popup>
        <Popup.Trigger>Details</Popup.Trigger>
        <Popup.Content>Informationen zum Modell</Popup.Content>
      </Popup>
    </ThemeScope>
  );
}
```

## Besonderheiten

Importiere am App-Einstieg `@chayns-ui/tokens/scoped.css` anstelle der globalen Baseline. Roboto und Font Awesome stellt der Host bereit oder lädt einmal `@chayns-ui/tokens/fonts.css`. Der Font-Awesome-Import wirkt dokumentweit und ist daher ausdrücklich separat.

ThemeScope ersetzt den bisherigen div-Wrapper. Setze colorMode auf light, dark oder auto. accessibilityMode ist standard, high-contrast oder color-deficiency. Übergib `themeColors={resolveThemeColors(accent)}` aus dem Tokens-Paket. Geöffnete Portale übernehmen Änderungen ohne neuen Mount.

Der Wrapper erbt Schriftfamilie und Basisgröße aus dem globalen chayns-CSS. Textrollen skalieren relativ zu dieser Größe. Die Abstände folgen der M-Skala. Normaler Text verwendet `--text`, Überschriften (`h1` bis `h6`) verwenden `--accent`. Beide überschreiben die Farben aus dem chayns-CSS. Entferne beim Update die bisherige `density`-Prop und aktualisiere Core und Tokens gemeinsam.

Das interne Portalziel bleibt im Wrapper. Lege scrollende oder transformierte Bereiche darunter an. Transform, Filter und Containment an Vorfahren können die feste Positionierung einschränken. Der nächste Scope gewinnt. Ohne Scope bleibt das Portalziel document.body. In separat gemounteten createDialog-Ansichten dieselben Theme-Werte erneut übergeben und bei eigenen Dokumenten die Styles dort laden. In Module Federation müssen Anbieter und Nutzer dieselbe Core-Instanz teilen.
