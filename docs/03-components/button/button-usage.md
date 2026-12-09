## Einsatz

Eine sichtbar benannte Aktion auslösen, etwa Speichern, Antworten oder Löschen. Primary betont die wichtigste Aktion eines abgeschlossenen Bereichs, Outline gleichwertige Alternativen, Ghost Nebenaktionen und Danger destruktive Aktionen.

## Nicht geeignet

Keine Navigation oder dauerhafte Auswahl als Button-Aktion verkleiden. Die Beschriftung soll die Aktion erkennen lassen. Pro abgeschlossenem Aktionsbereich höchstens eine Primary-Aktion verwenden.

## Alternativen

[IconButton](?path=/docs/core-iconbutton--docs) ist für vertraute Icon-Aktionen ohne sichtbares Textlabel geeignet. Native Links verwenden, wenn ein Ziel geöffnet statt eine Aktion ausgeführt wird.

## Gut kombinierbar

[Card](?path=/docs/core-card--docs) und Formular-Controls geben den Aktionskontext. [Tooltip](?path=/docs/core-tooltip--docs) kann eine bereits verständliche Aktion ergänzend erklären. Button ist außerdem Teil von [SplitButton](?path=/docs/core-splitbutton--docs): Für eine Hauptaktion mit verwandten Varianten dessen API verwenden, statt die internen Controls zusätzlich zu komponieren.

## Verwendung

`variant` ausdrücklich wählen und die sichtbare Beschriftung über `children` setzen. Der Handler `save` im Beispiel übernimmt die Anwendung; Button beschafft oder speichert selbst keine Daten.

```tsx
import '@chayns-ui/core/button.css';
import { Button, ButtonVariants } from '@chayns-ui/core';

<Button variant={ButtonVariants.Primary} onClick={save}>
  Speichern
</Button>;
```

`radius` bestimmt die Ecken. Standard ist `pill` (999 px), für kompakte Dialog-/Formularaktionen gibt es `md` (10 px) und für Tabellen oder Toolbars `sm` (6 px). Alle drei Formen folgen derselben globalen Dichte. [Formen vergleichen](?path=/story/core-button--radii).

## Besonderheiten

Alle Varianten haben bei gleichem Inhalt und gleicher Density dieselbe Höhe
und Breite wie Ghost. Outline-Ränder vergrößern die Außenmaße nicht.

`disableHoverLift` verhindert nur die Positionsverschiebung beim Hover.
Farbe, Icon-Wechsel und der Druck-/Klick-Effekt bleiben erhalten.
Ohne diese Prop gilt das variantenspezifische Hover-Verhalten. Ghost hat immer
keinen Hover-Lift und keinen dekorativen Schatten; der Tastatur-Fokusring bleibt.

Ghost-Buttons können mit `isActive` als kontrollierter Toggle dienen.
`isActive={true}` hält Accent-Farbe und Solid-Icon aktiv, ohne einen gedrückten
Transform zu erzwingen. `onClick` aktualisiert den State in der Anwendung;
`aria-pressed` wird bei gesetztem `isActive` automatisch daraus abgeleitet und
hat Vorrang vor einem expliziten `aria-pressed`. Ohne `isActive` bleibt die
native Weitergabe unverändert. Andere Varianten unterstützen diese Prop nicht.
Die Beschriftung sollte beim Umschalten stabil bleiben.

Standard ist `type="button"`; zum Absenden eines Formulars `type="submit"` setzen. `loading` erhält die Beschriftung und deaktiviert die Aktion. Native Props und Ref adressieren den Button.
