## Einsatz

Einen messbaren Fortschritt mit bekanntem Prozentwert zeigen, etwa beim Hochladen einer Datei. Beschriftung und sichtbare Prozentzahl erklären, welcher Vorgang wie weit abgeschlossen ist.

## Nicht geeignet

Bei unbekannter Dauer keinen erfundenen Prozentwert anzeigen. Progress reserviert auch kein noch unbekanntes Inhaltslayout und benötigt die tatsächlichen Messwerte.

## Alternativen

[Spinner](?path=/docs/core-spinner--docs) signalisiert unbestimmte Aktivität. [Skeleton](?path=/docs/core-skeleton--docs) reserviert die Form eines bekannten Inhalts, der noch lädt.

## Gut kombinierbar

[Card](?path=/docs/core-card--docs) kann den Vorgang mit Dateiname oder Details zusammenfassen. [Banner](?path=/docs/core-banner--docs) erklärt ergänzend anhaltende Hinweise zu diesem Vorgang.

## Verwendung

Den bereits berechneten `value` und einen sichtbaren lokalisierten `label` übergeben. Die Komponente zeigt daraus den Balken und die zugehörige Prozentzahl.

```tsx
import '@chayns-ui/core/progress.css';
import { Progress } from '@chayns-ui/core';

<Progress label="Upload" value={65} />;
```

## Besonderheiten

Bei der einfachen Variante wird der Wert gerundet und auf 0–100 begrenzt. Native Props und Ref adressieren den Progressbar-Knoten; `rootProps` adressiert den äußeren Container. Die eigene Beschriftung verknüpft Name und Balken. Datenbeschaffung, Fortschrittsberechnung und Fehlerbehandlung verbleiben in der Anwendung.

### Verbrauch

Ohne Segmente bleibt `value` eine Prozentangabe. Bei [segmentiertem Verbrauch](?path=/story/core-progress--consumption) sind `value` und `max` absolute Größen in derselben Einheit. Übergib den formatierten Gesamtstand als `valueText`. Jedes `ProgressSegment` enthält `label`, `value`, `valueText` und eine Farbe wie `var(--accent)`. Die sichtbare Legende beschreibt alle Teile auch ohne Farberkennung. Das Control erhält eine zugängliche Beschreibung über die Legende.

`remainingLabel` und `remainingValueText` gemeinsam setzen oder beide weglassen. Formatiere den Rest aus `max - value` in der Anwendung. Die Werte müssen endlich und nicht negativ sein. Ein Maximum von null, ein überschrittenes Maximum oder eine abweichende Summe der Segmente führt zu einem `RangeError`. Bei noch unbekanntem Verbrauch zuerst die Daten laden. Der [Prozentwert](?path=/story/core-progress--narrow-percentage) bleibt auch bei langen Beschriftungen zusammen.

```tsx
import '@chayns-ui/core/progress.css';
import { Progress } from '@chayns-ui/core';

<Progress
  label="Speicher"
  value={42}
  max={100}
  valueText="42 von 100 GB"
  segments={[
    { label: 'Dokumente', value: 30, valueText: '30 GB', color: 'var(--accent)' },
    { label: 'Fotos', value: 12, valueText: '12 GB', color: 'var(--success)' },
  ]}
  remainingLabel="Frei"
  remainingValueText="58 GB"
/>;
```
