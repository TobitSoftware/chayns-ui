## Einsatz

Mehrere Eigenschaften gleichartiger Datensätze vergleichen. Die Anwendung liefert die aktuell geladene Seite und die bereits sortierte Reihenfolge.

## Nicht geeignet

Für einfache Einträge mit nur einer Eigenschaft reicht eine Liste. Eine Tabellenkalkulation mit Zellbearbeitung benötigt ein eigenes Interaktionsmodell.

## Alternativen

[List](?path=/docs/core-list--docs) eignet sich für navigierbare Einträge. [Card](?path=/docs/core-card--docs) gruppiert eigenständige Inhalte.

## Gut kombinierbar

Avatar und Badge können Identität und Status in den Zellen darstellen. Aktionen, die bei jeder Breite erreichbar sein müssen, stehen in der primären Zelle oder in der nachgestellten Zeilenaktion.

## Verwendung

Die erste Datenspalte trägt die Priorität primary, höchstens eine weitere Spalte status. Jede Spalte erhält eine ID, eine Beschriftung und die Breite einer einzelnen CSS-Grid-Spur für breite Container. Jede Zeile hat eine stabile ID, Zellen mit denselben Spalten-IDs und eine lokalisierte Zusammenfassung für schmale Container. Dieses Beispiel zeigt eine lesende Tabelle.

```tsx
import '@chayns-ui/core/data-table.css';
import { DataTable } from '@chayns-ui/core';

<DataTable
  caption="Teammitglieder"
  columns={[
    { id: 'name', label: 'Name', priority: 'primary', width: 'minmax(180px, 1.7fr)' },
    { id: 'role', label: 'Rolle', priority: 'secondary', width: 'minmax(90px, .8fr)' },
    { id: 'status', label: 'Status', priority: 'status', width: 'minmax(100px, .9fr)' },
  ]}
  rows={[{
    id: 'ada',
    cells: { name: 'Ada', role: 'Redaktion', status: 'Aktiv' },
    detail: 'Redaktion · Aktiv',
  }]}
/>;
```

## Besonderheiten

Sortierung und Auswahl sind kontrolliert. Beim Sortierwechsel setzt die Anwendung die Seite zurück. Die Kopfcheckbox ändert nur IDs der geladenen Seite. Die Anwendung liefert Seitentext, Navigation und Texte für alle Controls. Eine fehlende Seitennavigation deaktiviert den jeweiligen Button. Der Tabellen-Ref und kompatible native Props erreichen das table-Element. [Interaktives Beispiel](?path=/story/core-datatable--team-members).

### Modelle bei wenig Platz

Die Breite des Tabellencontainers entscheidet. Setze Name und Anbieter in die
primäre Zelle, Hosting auf `secondary` und Kosten auf `status`. Über 760 px
erscheinen alle drei Spalten. Bis einschließlich 760 px bleibt neben der
Identität die Statusspalte stehen, bis einschließlich 520 px nur die Identität.
`row.action` bleibt in allen drei Ansichten erreichbar. Gib für `row.detail`
eine von der Anwendung lokalisierte Zusammenfassung der ausgeblendeten
Angaben einschließlich Kosten mit. Diese eine Zusammenfassung wird in
beiden schmalen Ansichten verwendet. Im mittleren Bereich können die Kosten
dadurch zweimal sichtbar sein.

Für eine stabile Reihenfolge halte die geordnete Liste der Modell-IDs
getrennt von den aktuellen Werten. Ändere beim Umschalten nur den Datensatz
zur ID. Erzeuge die Reihenfolge erst beim expliziten Sortieren neu, bei
gleichen Sortierwerten in bisheriger Reihenfolge. Übergib dieselben
`row.id`-Werte, damit React den fokussierten Schalter erhalten kann.

Wenn keine Dopplung erwünscht ist, markiere Hosting und Kosten beide als
`secondary` und lasse die optionale Statusspalte weg. So erscheinen ab
760 px abwärts beide Werte nur in der Detailzeile.

Übergib `actionLabel="Aktiv"` für die Aktionsspalte und in `row.action` etwa `<Switch hideLabel>Aktiv – GPT-5</Switch>`. Der Name des Schalters bleibt auch ohne sichtbaren Tabellenkopf vollständig.

Mit `showActionLabel` wird der vorhandene Spaltentitel sichtbar. Die Breite richtet sich nach dem Inhalt. Lange Übersetzungen umbrechen, sobald die Überschrift die halbe verfügbare Breite erreicht oder andere Spalten mehr Platz benötigen. Bis einschließlich 520 px Containerbreite entfällt der Kopf weiterhin. Benenne jede Aktion mit ihrem Modell. Beispiele für [sichtbare Titel](?path=/story/core-datatable--visible-actions), [lange Übersetzungen](?path=/story/core-datatable--long-action-heading) und die [kompakte Ansicht](?path=/story/core-datatable--compact-actions).
