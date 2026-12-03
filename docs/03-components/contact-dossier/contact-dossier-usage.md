## Einsatz

Present a canonical contact and its data through a typed adapter.

## Nicht geeignet

Für eine anonyme Kontaktliste ohne individuellen Verlauf.

## Alternativen

ContactProfile für rein präsentationale Daten.

## Gut kombinierbar

Mit dem Profil- und Berechtigungsdienst der Anwendung.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/styles.css';
import { ContactDossier } from '@chayns-ui/business';

<ContactDossier adapter={{ identity: { id: 'contact', name: 'Eva Fischer', context: 'Fischer Ingenieurbüro' }, events: [], fields: [] }}
  labels={{ history: 'Beziehungshistorie', enrichment: 'Dynamische Anreicherung', empty: 'Noch kein Verlauf' }} />;
```

## Besonderheiten

Der Adapter löst Identität, Datenherkunft und Bearbeitungsrechte auf.
