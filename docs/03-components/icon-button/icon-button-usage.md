## Einsatz

Eine vertraute Aktion platzsparend als Icon anbieten, etwa einen Anhang hinzufügen oder ein Kontextmenü öffnen. Geeignet für Werkzeugleisten und separate Zeilenaktionen, deren Bedeutung Nutzer bereits erkennen können.

## Nicht geeignet

Unbekannte oder mehrdeutige Aktionen benötigen sichtbaren Text. IconButton ersetzt keine Navigation und darf nicht nur gewählt werden, um ein eigentlich hilfreiches Label wegzulassen.

## Alternativen

[Button](?path=/docs/core-button--docs) zeigt eine Aktion mit sichtbarer Beschriftung. Native Links verwenden, wenn das Icon zu einem Ziel navigiert.

## Gut kombinierbar

[List](?path=/docs/core-list--docs) und [Card](?path=/docs/core-card--docs) bieten Kontext für Nebenaktionen. [Tooltip](?path=/docs/core-tooltip--docs) ergänzt eine Erklärung, ersetzt aber den zugänglichen Namen nicht.

## Verwendung

`variant`, `icon` und genau eine zugängliche Benennung über `aria-label` oder `aria-labelledby` angeben. Der Handler `remove` ist die Anwendungsaktion; IconButton definiert keine Löschlogik.

```tsx
import '@chayns-ui/core/button.css';
import { ButtonVariants, IconButton } from '@chayns-ui/core';

<IconButton
  variant={ButtonVariants.Ghost}
  icon="fa-trash"
  aria-label="Löschen"
  onClick={remove}
/>;
```

## Besonderheiten

Alle Varianten verwenden dieselben quadratischen Außenmaße wie Ghost,
einschließlich der Outline-Ränder.

`disableHoverLift` verhindert nur die Positionsverschiebung beim Hover.

Ghost hat unabhängig von dieser Prop nie Hover-Lift oder dekorative Schatten.
Farb-/Icon-Feedback, Druckskalierung und Tastatur-Fokusring bleiben erhalten.
Farbe, Icon-Wechsel und der Druck-/Klick-Effekt bleiben erhalten.

Mit `variant="ghost"` und `isActive` wird der IconButton zum kontrollierten
Toggle: Die Anwendung schaltet den State in `onClick` um, die Komponente setzt
`aria-pressed` und hält Accent-Farbe und Solid-Icon aktiv. Ohne `isActive` bleibt
das bisherige Verhalten erhalten. Der Accessible Name sollte stabil bleiben.
Bei gesetztem `isActive` hat dieser Wert Vorrang vor einem eigenen
`aria-pressed`; andere Varianten unterstützen `isActive` nicht.

`loading` und native Button-Props funktionieren wie bei Button. IconButton erhält keine sichtbaren `children`.
