## Einsatz

Eine Hauptaktion direkt ausführbar machen und verwandte Varianten im zusätzlichen Menü anbieten, etwa Senden, später Senden und Entwurf speichern. Die Hauptaktion bleibt ohne Öffnen des Menüs erreichbar.

## Nicht geeignet

Gleichwertige unabhängige Aktionen nicht willkürlich in eine Haupt- und Nebenaktion aufteilen. Ein reines Kontextmenü benötigt keinen zusätzlichen Hauptbutton.

## Alternativen

Separate [Buttons](?path=/docs/core-button--docs) mit Outline-Variante zeigen gleichwertige Aktionen. [PopupList](?path=/story/core-popup--action-list) reicht für ein reines sekundäres Aktionsmenü.

## Gut kombinierbar

[Button](?path=/docs/core-button--docs) und [PopupList](?path=/story/core-popup--action-list) bilden intern die beiden Controls; im Verbrauchscode werden sie nicht zusätzlich darum komponiert. [Card](?path=/docs/core-card--docs) kann den gemeinsamen Aktionsbereich bereitstellen.

## Verwendung

Die sichtbare Hauptaktion über `children` und `onClick` angeben. `items` enthält die Varianten mit Icon, lokalisiertem Text und Handler. `send` und `schedule` im Beispiel gehören zur Anwendung.

```tsx
import '@chayns-ui/core/split-button.css';
import { ButtonVariants, SplitButton } from '@chayns-ui/core';

<SplitButton
  variant={ButtonVariants.Primary}
  onClick={send}
  items={[{ icon: 'fa-clock', text: 'Später senden', onClick: schedule }]}
>
  Senden
</SplitButton>;
```

## Besonderheiten

Alle Varianten entsprechen bei gleichem Inhalt und gleicher Density der
Ghost-Größe, einschließlich beider Hälften und der Outline-Ränder.

Ghost hat bei beiden Hälften grundsätzlich keinen Hover-Lift und keinen
dekorativen Schatten. Farb-/Icon-Feedback, Druckskalierung und Fokusring bleiben.

`disableHoverLift` unterbindet die Hover-Positionsverschiebung für beide
Buttons. Farben, Icon-Wechsel, Chevron-Rotation und Druck-/Klick-Effekt
bleiben unverändert.

Mit `collapsed` und einem verpflichtenden `icon` bleibt nur die runde
Hauptaktion sichtbar; ihr Label bleibt als zugänglicher Name erhalten. Das Menü
wird geschlossen und ist bis zum Ausklappen nicht erreichbar. Bei Fokus auf
Menü oder Menüauslöser übernimmt die Hauptaktion den Fokus.
Wird die Hauptaktion gleichzeitig deaktiviert, kann
`onCollapseFocusFallback` stattdessen ein geeignetes Fokusziel wählen.

Ein Primary-SplitButton zählt als die Primary-Aktion des Bereichs. Hauptaktion und Menüauslöser sind separate native Buttons mit gemeinsamem Disabled-Zustand. Native Root-Props und Ref gehören zum umgebenden Container; PopupList übernimmt Menübedienung und Fokus-Rückkehr.
