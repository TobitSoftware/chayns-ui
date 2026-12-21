## Einsatz

Sofort zwischen wenigen gleichwertigen Darstellungen desselben Inhalts wechseln, etwa Liste und Karten. Bodywork empfiehlt zwei bis vier Segmente; auch eng verwandte Einstellungen können so kompakt angeboten werden.

## Nicht geeignet

Keine Mehrfachfilter, umfangreiche Optionsmenge oder eigene Tab-Panels damit abbilden. SegmentedControl wählt einen Wert, es verbindet keine Panels über einen Tabs-Vertrag.

## Alternativen

[Tabs](?path=/docs/layout-tabs--docs) verbindet gleichrangige Ansichten mit Panels. [RadioGroup](?path=/docs/core-radiogroup--docs) eignet sich für sichtbare Formularentscheidungen, [ComboBox](?path=/docs/core-combobox--docs) für längere Auswahlen.

## Gut kombinierbar

[List](?path=/docs/core-list--docs) und [Card](?path=/docs/core-card--docs) können die beiden Darstellungen liefern. Die Anwendung entscheidet anhand des gewählten Werts, welche Darstellung erscheint.

## Verwendung

Segmente mit eindeutigen Werten unter `SegmentedControl` setzen und die Gruppe über `label` benennen. `defaultValue` gibt eine Anfangsauswahl vor; `value`/`onValueChange` steuert sie kontrolliert.

```tsx
import '@chayns-ui/core/segmented-control.css';
import { SegmentedControl } from '@chayns-ui/core';

<SegmentedControl label="Ansicht" defaultValue="list">
  <SegmentedControl.Segment value="list">Liste</SegmentedControl.Segment>
  <SegmentedControl.Segment value="cards">Karten</SegmentedControl.Segment>
</SegmentedControl>;
```

## Besonderheiten

Ohne gültige Auswahl wird die erste aktivierte Option gewählt bzw. kontrolliert einmal vorgeschlagen. Der kontrollierte Consumer muss den Vorschlag bestätigen. Pfeiltasten sowie Home/End ändern die Auswahl; deaktivierte Segmente werden übersprungen. Mengenempfehlungen sind Auswahlhilfe und keine zusätzliche Runtime-Grenze.

Mit `activeLabelOnly` zeigt nur das gewählte Segment sein Label. Jedes Segment benötigt dafür ein Icon und ein nicht leeres Text-Label. Die Breite bleibt beim Wechsel stabil; ausgeblendete und abgeschnittene Labels sind bei aktivierten Segmenten über einen Tooltip lesbar. Reicht der Platz nicht aus, wird das aktive Label mit Ellipsis gekürzt; bei noch weniger Platz ist das Control horizontal scrollbar.

Die Leiste reserviert Platz für das längste Label. Bei ausreichender Breite bleiben Höhe und Innenabstände auch mit dauerhaft sichtbaren Scrollbars gleich. Lass die Leiste selbst über den horizontalen Überlauf entscheiden, damit die Segmente bei sehr wenig Platz erreichbar bleiben.

```tsx
import '@chayns-ui/core/segmented-control.css';
import { SegmentedControl } from '@chayns-ui/core';

<SegmentedControl activeLabelOnly label="Status" defaultValue="open">
  <SegmentedControl.Segment value="open" icon="fa-envelope-open">Offen</SegmentedControl.Segment>
  <SegmentedControl.Segment value="waiting" icon="fa-hourglass">Wartet</SegmentedControl.Segment>
  <SegmentedControl.Segment value="done" icon="fa-circle-check">Erledigt</SegmentedControl.Segment>
</SegmentedControl>
```

Über `count="0"` erhält ein Segment eine kleine neutrale Zählmarke. Formatiere die Zahl in der Anwendung. Die Zahl gehört zum zugänglichen Namen und wird bei activeLabelOnly zusammen mit dem inaktiven Text visuell verborgen.
