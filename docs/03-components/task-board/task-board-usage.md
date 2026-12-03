## Einsatz

Show tasks, extraction proposals and deadlines from an application adapter.

## Nicht geeignet

Für Kalendertermine ohne Aufgabenstatus.

## Alternativen

Timeline für einen Verlauf ohne Abschlussaktion.

## Gut kombinierbar

Mit den Aufgaben aus einem Objekt oder Postfach.

## Verwendung

Importiere das zum Baustein gehörige CSS am Verwendungsort.

```tsx
import '@chayns-ui/core/styles.css';
import { TaskBoard } from '@chayns-ui/business';

<TaskBoard adapter={{ tasks: [] }} labels={{ title: 'Meine Aufgaben', empty: 'Keine Aufgaben', proposals: 'Vorschläge', followUps: 'Fristen', accept: 'Annehmen', reject: 'Verwerfen' }} />;
```

## Besonderheiten

Fristen und Berechtigungen werden im Adapter berechnet.
