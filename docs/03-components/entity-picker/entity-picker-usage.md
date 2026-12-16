# EntityPicker – Personen, Sites und UAC-Gruppen auswählen

## Einsatz

Verwende `EntityPicker` aus `@chayns-ui/business`, wenn jemand einen oder mehrere
Empfänger, Verantwortliche oder Berechtigungsziele aus bekannten Einträgen
auswählen soll. Das Feld durchsucht eine lokale Liste oder fragt die Suche
der Anwendung ab. Es zeigt Treffer mit Avatar, Name und Typ und stellt die
Auswahl als entfernbare Chips dar.

| Entität | `kind` | `id` | Standard | Beispiel |
| --- | --- | --- | --- | --- |
| Person | `person` | String | aktiv | Lea König |
| chayns-Site | `site` | String | aktiv | Studio Nord |
| UAC-Gruppe | `uac` | Zahl | explizit aktivieren | Redaktion |

Alle Einträge benötigen `name`. Optional enthält `image` eine Bild-URL.
Ohne Bild nutzt Avatar die Initialen. Mit `kinds={ENTITY_KINDS}` stehen alle
drei Typen zur Verfügung. `kinds={['person']}` beschränkt die Auswahl auf Menschen.
Eine ausgewählte UAC-Gruppe bleibt ein Eintrag. Der Picker löst sie nicht in Mitglieder auf.

## Nicht geeignet

Das Feld nimmt keinen freien Text als Auswahl an. Es lädt keine Daten ohne
Datenquelle, vergibt keine Rechte und sendet keine Nachrichten. Die Anwendung
muss die Berechtigung auch beim Speichern prüfen. Sichtbare Filter allein
schützen keine Daten.

## Alternativen

Für andere Datenmodelle oder selbst gestaltete Treffer verwende Core SearchBox.
Für eine kurze feste Optionsliste eignet sich ComboBox. TeamTalkInput enthält
eine eigene Teilnehmerauswahl mit Bestätigung.

## Gut kombinierbar

Der Picker nutzt SearchBox, Avatar und SectionState aus Core. Lade die globale
Token-Baseline einmal am Anwendungseinstieg und die Core-Styles wie unten.
Gib dem Eingabefeld über `aria-label` oder `aria-labelledby` einen Namen.
Die Anwendung liefert alle sichtbaren Texte und zugänglichen Namen lokalisiert.

## Verwendung

### Lokale Mehrfachauswahl

Die Suche prüft Name und ID ohne Beachtung der Großschreibung. Die Reihenfolge
der Liste bleibt erhalten. `value` enthält die vollständigen ausgewählten
Einträge. Übernimm die neue Liste in `onValueChange`. Zum Zurücksetzen setze
`value` auf eine leere Liste.

```tsx
import '@chayns-ui/core/styles.css';
import { useState } from 'react';
import { EntityPicker, ENTITY_KINDS, type EntityPickerEntry } from '@chayns-ui/business';

const entries: EntityPickerEntry[] = [
  { kind: 'person', id: 'p-17', name: 'Lea König' },
  { kind: 'site', id: 's-20', name: 'Studio Nord' },
  { kind: 'uac', id: 42, name: 'Redaktion' },
];
const types = { person: 'Person', site: 'Site', uac: 'UAC-Gruppe' };

export function Recipients() {
  const [value, setValue] = useState<EntityPickerEntry[]>([]);
  return (
    <EntityPicker
      aria-label="Empfänger suchen"
      entries={entries}
      kinds={ENTITY_KINDS}
      value={value}
      onValueChange={setValue}
      labels={{
        placeholder: 'An:',
        suggestions: 'Vorschläge',
        loading: 'Suche läuft …',
        empty: 'Keine Treffer',
        error: 'Suche fehlgeschlagen',
        entry: item => item.name + ' · ' + types[item.kind],
        remove: item => item.name + ' (' + types[item.kind] + ') entfernen',
      }}
    />
  );
}
```

### Asynchrone Einzelauswahl

Übergib genau eine Quelle, entweder `entries` oder eine stabile Funktion
`search`. Das folgende Beispiel sucht nur Personen. Die Anwendung stellt die
Suchfunktion bereit und kann sie etwa auf Mitglieder einer Gruppe beschränken.

```tsx
import '@chayns-ui/core/styles.css';
import { useState } from 'react';
import { EntityPicker, type EntityPickerEntry, type EntityPickerLabels, type EntitySearch } from '@chayns-ui/business';

export function Assignee({ search, labels }: { search: EntitySearch; labels: EntityPickerLabels }) {
  const [value, setValue] = useState<EntityPickerEntry[]>([]);
  return (
    <EntityPicker
      aria-label="Verantwortliche Person suchen"
      kinds={['person']}
      maxItems={1}
      search={search}
      labels={labels}
      value={value}
      onValueChange={setValue}
    />
  );
}
```

`search({ query, kinds, signal })` liefert ein Promise mit der sortierten
Trefferliste. Bei leerem Suchtext liefert die Funktion Vorschläge. Reiche
`signal` an den Service weiter. Der Picker startet höchstens eine Anfrage
pro 500 ms, übernimmt die letzte Eingabe und verwirft veraltete Antworten.
Der Adapter übernimmt Zugriffskontrolle, Gruppenfilter, Freundespriorität und
gegebenenfalls das Zusammenführen von Seiten. Eine leere Liste zeigt
`labels.empty`, eine abgelehnte Anfrage `labels.error`. Erneute Eingabe startet
die Suche wieder. Die Texte in `labels.entry` und `labels.remove` sollten
gleichnamige Einträge unterscheidbar machen.

## Besonderheiten

- Typ und ID bilden zusammen die Identität. Der erste Treffer pro Paar bleibt erhalten. In `value` muss jedes Paar eindeutig sein.
- `ownPersonId` blendet die eigene Person aus. `excluded={[{kind: 'uac', id: 42}]}` entfernt nur diese Gruppe aus den Treffern. Filter ändern eine bestehende Auswahl nicht.
- Ohne `maxItems` ist Mehrfachauswahl möglich. Am Limit bleibt das Entfernen erlaubt. Bei `readOnly` und `disabled` bleibt die Auswahl unverändert.
- Fokus und Eingabe öffnen die Vorschläge. Pfeiltasten wechseln den Treffer. Enter übernimmt ihn, leert die Suche und schließt die Liste. Escape und Tab schließen ohne Auswahl. Backspace entfernt bei leerer Eingabe den letzten Chip.
- Native Eingabeattribute und `ref` erreichen das Textfeld. Bei Fokus, Tastatur, Änderung und Fokusverlust laufen eigene Handler zuerst. `preventDefault()` bricht das jeweilige interne Verhalten ab.

### Mitglieder sofort zuweisen

Verwende `assignment` für Administratoren, Workspace-Manager oder Mitglieder.
`value` enthält bereits zugewiesene Einträge. Sie erscheinen nicht erneut.
Die Anwendung speichert jede Auswahl über `onAdd` und aktualisiert nach Erfolg
ihre Liste. Es gibt hier keine Chips und keinen zweiten Speicherweg über
`onValueChange`. Bei einem Fehler muss das Promise abgelehnt werden.
Die Eingabe bleibt erhalten. Der Picker bricht offene Anfragen beim Unmount ab.
In einem createDialog die Styles auch im Dialogdokument laden.

```tsx
import '@chayns-ui/core/styles.css';
import { useState } from 'react';
import { EntityPicker, type EntityPickerEntry, type EntitySearch } from '@chayns-ui/business';

export function Members({ initial, search, assign }: {
  initial: EntityPickerEntry[];
  search: EntitySearch;
  assign: (entry: EntityPickerEntry, signal: AbortSignal) => Promise<void>;
}) {
  const [members, setMembers] = useState(initial);
  return (
    <EntityPicker
      aria-label="Mitglieder suchen"
      kinds={['person']}
      search={search}
      value={members}
      labels={{
        placeholder: 'Name', suggestions: 'Treffer', loading: 'Suche läuft …',
        empty: 'Keine weiteren Personen', error: 'Suche fehlgeschlagen',
        entry: entry => entry.name,
      }}
      assignment={{
        add: 'Hinzufügen',
        pending: 'Wird hinzugefügt …',
        error: entry => entry.name + ' konnte nicht hinzugefügt werden.',
        onAdd: async (entry, signal) => {
          await assign(entry, signal);
          if (!signal.aborted) setMembers(current => [...current, entry]);
        },
      }}
    />
  );
}
```
