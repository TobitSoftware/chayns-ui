## Einsatz

Genau eine Option aus einer kleinen sichtbaren Auswahl wählen, typischerweise zwei bis fünf Möglichkeiten. Radios eignen sich, wenn Nutzer die Alternativen direkt vergleichen sollen, etwa verschiedene Versandarten.

## Nicht geeignet

Keine unabhängige Mehrfachauswahl, lange Optionsliste oder sofortige Ein/Aus-Einstellung als RadioGroup abbilden. Ein Wertwechsel ist keine Navigation zu einem Tab-Panel.

## Alternativen

[ComboBox](?path=/docs/core-combobox--docs) bietet längere Einzelauswahlen kompakt an. [Checkbox](?path=/docs/core-checkbox--docs) erlaubt unabhängige Entscheidungen; [Switch](?path=/docs/core-switch--docs) schaltet eine binäre Einstellung sofort.

## Gut kombinierbar

[TextField](?path=/docs/core-textfield--docs) ergänzt andere Formularwerte. [Button](?path=/docs/core-button--docs) kann die vollständige Formulareingabe bestätigen.

## Verwendung

`RadioGroup.Radio` mit eindeutigen Werten unter der Gruppe verwenden. `name` verbindet die nativen Radios für Auswahl und Formularübermittlung; `label` erzeugt eine sichtbare Gruppenlegende.

```tsx
import '@chayns-ui/core/radio-group.css';
import { RadioGroup } from '@chayns-ui/core';

<RadioGroup name="delivery" label="Versand" defaultValue="standard">
  <RadioGroup.Radio value="standard">Standard</RadioGroup.Radio>
  <RadioGroup.Radio value="express">Express</RadioGroup.Radio>
</RadioGroup>;
```

## Besonderheiten

`value`/`onValueChange` ist kontrolliert, `defaultValue` bestimmt die Anfangsauswahl. Eine Gruppe benötigt einen zugänglichen Namen, sichtbare Radio-Labels erklären die Optionen. Native Pfeiltastenbedienung bleibt erhalten; die Anwendung interpretiert den ausgewählten Wert und verarbeitet das Formular.

### Im Accordion

Setze die Gruppe direkt in `Accordion.Content`. Bei `default` und `cards` beginnen
Legende und Optionen an der Inhaltskante. Auch mit globalem chayns-Stylesheet
bleibt das Fieldset ohne Abstände und Rahmen. Die Legende nutzt `--text` (RADIO-005).

### Karten

Verwende `appearance="cards"` oder `RadioGroupAppearances.Cards` für vergleichbare Angebote. Das native Radio liegt in der anklickbaren Karte. Der Titel ist das sichtbare Kind. `description`, `quota`, `price`, `period` und `status` enthalten aufgelöste, nicht interaktive Inhalte. Gib den Zeitraum mit dem zur Sprache passenden Trennzeichen an. Der Status beschreibt den bestehenden Vertrag und bleibt beim Auswählen eines anderen Angebots stehen.

Über 743 px Containerbreite stehen drei Karten in einer Zeile, sonst eine. Pfeiltasten ändern die Auswahl innerhalb der Gruppe. Eine Buchung bestätigt die Anwendung separat außerhalb der Labels. Die Beispiele [drei Angebote](?path=/story/core-radiogroup--three-cards) und [fünf Angebote](?path=/story/core-radiogroup--five-cards) formatieren Eurobeträge in der Anwendung mit `Intl.NumberFormat`.

```tsx
import '@chayns-ui/core/radio-group.css';
import { RadioGroup } from '@chayns-ui/core';

const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
<RadioGroup appearance="cards" name="plan" label="Paket" defaultValue="team">
  <RadioGroup.Radio value="basic" quota="1 Mio. Credits" price={euro.format(50)} period="/ Monat">
    Basis
  </RadioGroup.Radio>
  <RadioGroup.Radio value="team" status="Aktueller Tarif" quota="5 Mio. Credits"
    price={euro.format(200)} period="/ Monat">
    Team
  </RadioGroup.Radio>
  <RadioGroup.Radio value="plus" description="Für mehrere Arbeitsbereiche"
    quota="10 Mio. Credits" price={euro.format(350)} period="/ Monat">
    Plus
  </RadioGroup.Radio>
</RadioGroup>;
```
