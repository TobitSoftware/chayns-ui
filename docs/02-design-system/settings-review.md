# Settings-Prüfung vom 22.12.2026

Ausgangspunkt ist Core 0.33.0 auf main. Der [Bodywork-Leitfaden](https://tappqa.tobit.com/Bodywork/Designsystem/#/leitfaeden/settings) trägt den Stand Entwurf. Die Zeile verwendet `--k16` Abstand, `--k12` vertikales Padding, `--border-soft` und `--fs-body` mit Gewicht 400. Ein separates Gewichtstoken fehlt. Der Hilfetext nutzt `--fs-meta` und `--text-3`, weil `--muted` auf Weiß im Storybook nur 4:1 erreicht.

## Einbindung

```tsx
import '@chayns-ui/tokens/baseline.css';
import '@chayns-ui/core/accordion.css';
import '@chayns-ui/core/button.css';
import '@chayns-ui/core/combo-box.css';
import '@chayns-ui/core/context-menu.css';
import '@chayns-ui/core/data-table.css';
import '@chayns-ui/core/switch.css';
import '@chayns-ui/core/text-field.css';
import '@chayns-ui/core/radio-group.css';
import '@chayns-ui/core/color-picker.css';
import { Accordion, AccordionGroup, Button, ComboBox, ContextMenu, DataTable,
  Switch, TextField, RadioGroup, ColorPicker } from '@chayns-ui/core';
```

- [SettingsRows](../../packages/core/stories/examples/SettingsRows.tsx) und [CSS](../../packages/core/stories/examples/SettingsRows.css) sind eine Storybook-Komposition. Bis 560 px Containerbreite steht das Control unter dem Text. Lange Wörter dürfen umbrechen. Der vollständige Mehrfachwert steht zusätzlich in der Beschreibung. TextField verwaltet eigene Beschreibungen über `helpText`. Im Beispiel hat es nur ein externes Label. ColorPicker erhält denselben Namen über `aria-label` und die Zuordnung über `htmlFor`. Switch bringt sein Label selbst mit.
- [SavedCategories](../../packages/core/stories/examples/SavedCategories.tsx) zeigt kontrolliertes Speichern mit sofortiger Anzeige, seriellen Anfragen und Rücknahme bei Fehlern. Siehe [ComboBox](../03-components/combo-box/combo-box-usage.md).
- [AddEntry](../../packages/core/stories/examples/AddEntry.tsx) zeigt Kurzform und Compound Head. Beide verwenden `Accordion.Content` für identischen Einzug und einen Button in Inhaltsbreite. Mit `add` bleibt das Plus auch geöffnet statisch. `leading` ergänzt ein Symbol und ersetzt das Chevron nicht.
- [ModelActions](../../packages/core/stories/DataTable.stories.tsx) verwendet `actionLabel="Aktiv"` mit optionalem `showActionLabel` und `<Switch hideLabel>Aktiv – GPT-5</Switch>`. Der vollständige Name bleibt im kompakten Layout ohne Tabellenkopf nötig.

## Chrome und Toolkit

Mit Formularfeldern und danach zwei geschlossenen Unterpunkten, direkt oder gruppiert, ergibt `font: inherit` am Header in 0.33.0 bei einem Vorfahren mit Gewicht 700 ebenfalls 700. Das geöffnete Elternpanel allein erzeugt den Fehler nicht. Der Titel setzt jetzt explizit 400. Die bestehenden offenen Gewichte bleiben erhalten.

Minimale Reproduktion im Consumer mit chayns-toolkit 4.2.5 und `prefixCss: true` ausführen.

```js
const postcss = require('postcss');
const prefix = require('postcss-prefix-selector');
const css = '.card:focus-within { > .actions { opacity: 1 } }';
console.log(postcss([prefix({ prefix: '.host', exclude: [':root', 'html', 'body'] })])
  .process(css, { from: undefined }).css);
```

Das Plugin präfigiert auch die innere Regel. Sie verlangt dadurch einen zweiten Host. Das Toolkit sollte verschachtelte Regeln auslassen oder vor dem Präfixieren auflösen. Core liefert beide betroffenen Selektoren flach aus. Mit dem Plugin auf `dist/accordion.css` blieb die Deckkraft bei Tastaturfokus, offenem Menü, Escape und Befehlsausführung bei 1 statt 0. Der Trigger hatte nach beiden Schließwegen sichtbaren Fokus. Nach dem Update kann der lokale Sichtbarkeitsfix für diese Regeln entfallen. Kein vollständiger Build der Host-Anwendung.

## Bestätigte Entscheidungen

ACC-023, ADMIN-013, ADMIN-014 und COMBO-008 wurden am 22.12.2026 bestätigt. Die Settings-Zeile bleibt eine dokumentierte Komposition. Bei Tab und Shift+Tab fokussiert die ComboBox kurz den Trigger mit `preventScroll`, damit der Browser aus dem Portal in der richtigen Formularreihenfolge weiternavigiert.

```tsx
<Accordion add title="Hinzufügen">
  <Accordion.Content>{form}</Accordion.Content>
</Accordion>

<Accordion>
  <Accordion.Head add>
    <Accordion.Head.Content title="Hinzufügen" />
  </Accordion.Head>
  <Accordion.Content>{form}</Accordion.Content>
</Accordion>

<DataTable caption="Modelle" columns={columns} rows={rows}
  actionLabel="Eingeblendet" showActionLabel />
```

Ohne `showActionLabel` bleibt der Spaltentitel nur für assistive Technik verfügbar. Bis einschließlich 520 px entfällt der Kopf wie bisher. Die Aktion benötigt in jeder Zeile einen vollständigen Namen mit Modellbezug.

## Abnahme und Version

Das Minor-Changeset sieht ausgehend von 0.33.0 Core 0.34.0 vor. Die neue Version muss vor dem Einsatz in der Anwendung veröffentlicht sein.

- 53 Komponententests und 56 Storybook-Tests für die betroffenen acht Komponenten bestanden. Die Dokumentationsprüfung umfasst 85 Spezifikationen und 106 typisierte Beispiele.
- Google Chrome mit statischem Storybook, 1280 px, 412 px und 260 px im Split-Container, hell mit Motion und dunkel mit Reduced Motion. Beide Plus-Formulare verwenden dieselbe Titel- und Inhaltskante. Native Tab-Tasten erreichen das Nachbarfeld in beiden Richtungen.
- Die Aktionsspalte teilt sich ein Raster mit den Zeilen. Der Titel darf bis zur Hälfte der Breite belegen und bricht bei Platzmangel um. Bei 524, 720, 762 und 1200 px stimmten die Spaltenkanten für „Aktiv“, „Eingeblendet“ und eine lange Übersetzung überein. Bei 412 und 260 px blieb der Schalter mit Modellname zugänglich.
- Die Maus- und Touch-Prüfung mit 35 Optionen im Core-Build behielt die Scrollposition und die aktive Option. Das Beispiel zum Speichern simuliert die Rückmeldung des Servers. Die Prüfung umfasst keine manuelle Screenreader-Abnahme.
