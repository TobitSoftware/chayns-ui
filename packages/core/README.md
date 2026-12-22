# @chayns-ui/core

The installed package includes checked examples for coding agents and developers in `dist/usage/<component-name>.md`. Load the global token baseline once at the application entry point and the public component styles shown in the example. React web applications supply matching React and React DOM versions (18 or 19).

Barrierefreie React-Core-Komponenten für chayns UI. ESM-only, ohne
Business-Logik, ohne Laufzeit-CSS-Injektion. Komponenten- und Token-CSS werden
ausdrücklich importiert, damit Tree-Shaking nur das Genutzte ins Bundle nimmt.

- **Storybook (Live):** https://tobitsoftware.github.io/chayns-ui/
- **Repository & Mitwirken:** https://github.com/TobitSoftware/chayns-ui

## Installation

```sh
pnpm add @chayns-ui/core @chayns-ui/tokens react react-dom
```

`react >=18 <20` ist eine Peer Dependency. `@chayns-ui/tokens` liefert die
Design-Token-Basis.

## Verwendung

```tsx
import { Button, IconButton } from '@chayns-ui/core';

// Einmal pro App:
import '@chayns-ui/tokens/baseline.css';
import '@chayns-ui/tokens/patch.css';

// Pro genutzter Komponente:
import '@chayns-ui/core/button.css';

<Button icon="fa-floppy-disk" variant="primary">Speichern</Button>;
<IconButton aria-label="Optionen" icon="fa-ellipsis" variant="ghost" />;
```

Die Anwendung setzt auf `html` einen Farbmodus (`theme-light`, `theme-dark` oder `theme-auto`) und genau eine Dichteklasse (`theme-density-s`, `theme-density-m` oder `theme-density-l`). M ist der Standard. Die Baseline enthält bereits Skala, Motion und Farben. Die Baseline lädt Roboto und Font Awesome 7 vom chayns-CDN und setzt die Basisgröße auf `html` über `--fs-body` (S 12,6 px, M 14 px, L 15,75 px).

## Enthaltene Komponenten

| Import | CSS-Export |
|---|---|
| `Button`, `IconButton` | `@chayns-ui/core/button.css` |
| `Icon` | `@chayns-ui/core/icon.css` |
| `Badge` | `@chayns-ui/core/badge.css` |
| `Skeleton` | `@chayns-ui/core/skeleton.css` |
| `Spinner` | `@chayns-ui/core/spinner.css` |
| `Progress` | `@chayns-ui/core/progress.css` |
| `MessageBox` | `@chayns-ui/core/message-box.css` |
| `Banner` | `@chayns-ui/core/banner.css` |
| `ComboBox` | `@chayns-ui/core/combo-box.css` |
| `SearchBox` | `@chayns-ui/core/search-box.css` |
| `DataTable` | `@chayns-ui/core/data-table.css` |
| `Card` | `@chayns-ui/core/card.css` |
| `Avatar`, `AvatarGroup` | `@chayns-ui/core/avatar.css` |
| `Attachment` | `@chayns-ui/core/attachment.css` |
| `List` | `@chayns-ui/core/list.css` |
| `Accordion`, `AccordionGroup` | `@chayns-ui/core/accordion.css` |
| `Popup`, `PopupList` | `@chayns-ui/core/popup.css` |
| `SplitButton` | `@chayns-ui/core/split-button.css` |
| `TextField` | `@chayns-ui/core/text-field.css` |
| `DateTimePicker` | `@chayns-ui/core/date-time-picker.css` |
| `TextArea` | `@chayns-ui/core/text-area.css` |
| `Checkbox` | `@chayns-ui/core/checkbox.css` |
| `Switch` | `@chayns-ui/core/switch.css` |
| `RadioGroup` | `@chayns-ui/core/radio-group.css` |
| `SegmentedControl` | `@chayns-ui/core/segmented-control.css` |
| `Breadcrumb` | `@chayns-ui/core/breadcrumb.css` |
| `Pagination` | `@chayns-ui/core/pagination.css` |
| `Slider` | `@chayns-ui/core/slider.css` |
| `Stepper` | `@chayns-ui/core/stepper.css` |
| `Tooltip` | `@chayns-ui/core/tooltip.css` |
| `RichTextEditor` | `@chayns-ui/core/rich-text-editor.css` |
| `MessageComposer` | `@chayns-ui/core/message-composer.css` |
| `CalendarDatePicker` | `@chayns-ui/core/calendar-date-picker.css` |
| `DateRangePicker` | `@chayns-ui/core/date-range-picker.css` |
| `RangeSlider` | `@chayns-ui/core/range-slider.css` |
| `AnimatedNumber` | `@chayns-ui/core/animated-number.css` |
| `FileUpload` | `@chayns-ui/core/file-upload.css` |
| `ExpandableContent` | `@chayns-ui/core/expandable-content.css` |
| `Timeline` | `@chayns-ui/core/timeline.css` |
| `ImageGallery` | `@chayns-ui/core/image-gallery.css` |
| `SetupAssistant` | `@chayns-ui/core/setup-assistant.css` |
| `CommandPalette` | `@chayns-ui/core/command-palette.css` |
| `Tag` | `@chayns-ui/core/tag.css` |
| `ReactionChip` | `@chayns-ui/core/reaction-chip.css` |
| `VerificationBadge` | `@chayns-ui/core/verification-badge.css` |
| `SectionState` | `@chayns-ui/core/section-state.css` |
| `ToastQueue` | `@chayns-ui/core/toast-queue.css` |
| `ContextMenu` | `@chayns-ui/core/context-menu.css` |
| `ApprovalCard` | `@chayns-ui/core/approval-card.css` |
| `PriorityRow` | `@chayns-ui/core/priority-row.css` |
| `TaskRow` | `@chayns-ui/core/task-row.css` |
| `ConversationEntry` | `@chayns-ui/core/conversation-entry.css` |
| `ComposerFrame` | `@chayns-ui/core/composer-frame.css` |
| `ContactProfile`, `RelationshipTrend` | `@chayns-ui/core/contact-profile.css` |
| `DayAgenda` | `@chayns-ui/core/day-agenda.css` |
| `NoteCard` | `@chayns-ui/core/note-card.css` |

Alternativ lädt `@chayns-ui/core/styles.css` das gebündelte CSS aller Komponenten.

`ListItem` wurde vor 1.0 durch `List.Item` ersetzt. Komponiere Zeilen mit
`List.Item.Action`, `List.Item.Body`, `List.Item.Title` und optionalen Slots.

`ComboBox` unterstützt Single-Select und Multi-Select. `TextField` und
`TextArea` akzeptieren native `type`- beziehungsweise `autoComplete`-Werte,
einschließlich `type="password"`; eine Sichtbarkeitsumschaltung ist kein Teil
des Core-Vertrags. `Badge` ist ein statischer Statusindikator, während
`Banner` ein optional schließbares Statusmuster ist.

## Button-Höhe im Host prüfen

Bei einem einzeiligen Primary-Button in Dichte M ergeben 14 px Schriftgröße × 1,1 Zeilenhöhe plus 2 × 11 px Padding ohne Rahmen rund 37,4 CSS-Pixel. Outline hat zusätzlich einen Rahmen von 1,5 CSS-Pixeln je Seite, dessen verwendete Breite von der Pixeldichte abhängt. IconButton ist bei M 42 × 42 CSS-Pixel groß.

Den betroffenen Button in DevTools auswählen und im Kontext seines Dokuments ausführen:

```js
const button = $0.closest('button');
const css = getComputedStyle(button);
console.table({
  root: button.ownerDocument.documentElement.className,
  classes: button.className,
  density: css.getPropertyValue('--sf'),
  height: button.getBoundingClientRect().height,
  font: css.fontSize,
  line: css.lineHeight,
  padding: [css.paddingTop, css.paddingBottom].join(' / '),
  border: [css.borderTopWidth, css.borderBottomWidth].join(' / '),
  minHeight: css.minHeight,
  sizing: css.boxSizing,
});
```

Für abweichende Werte im Bereich „Computed“ die gewinnende Deklaration aufklappen. Normale, ungeschichtete Host-Regeln haben Vorrang vor Regeln in `@layer chayns.components`, unabhängig von der Importreihenfolge. Stimmen die Box-Werte, auch Kindhöhen, Zeilenumbruch, Streckung durch den Container und aktive Transforms prüfen. Bei iframes benötigt das innere Dokument die Stylesheets und Theme-Klassen.

Ein reproduziertes Beispiel für **42,39 px** ist ein Host mit `body { font: 17px/1.2 sans-serif }` und ungeschichtetem `button { font: inherit }`. Bei Primary und Dichte M ergeben 20,4 px Zeilenhöhe plus 22 px Padding in Chromium und WebKit 42,390625 px. Ob das eigene Projekt denselben Fall hat, zeigt die gewinnende Regel für `font-size` **und** `line-height`. Den globalen Reset auf die eigenen Controls begrenzen oder in eine vor `chayns.components` deklarierte Reset-Schicht legen. Ein harter Höhenwert würde lokalisierte oder mehrzeilige Beschriftungen beschneiden.

## Hinweise

Die globale Token-Baseline versorgt die Anwendung mit den gemeinsamen Schriften. Core-Komponenten erben diese und wenden ihre jeweilige Textrolle an.

RichTextEditor verwendet ein kontrolliertes, versioniertes Dokument mit Text,
Zeilenumbrüchen und atomaren Erwähnungen. MessageComposer ergänzt externe Items,
Aktionen, Vorschläge und native Audioaufnahme. Lexical ist ein interner Adapter;
Datenbeschaffung, Nachrichtentransport und Voice-Verbindung bleiben beim Consumer.
Die fachliche Sidekick-Komposition ist in `@chayns-ui/business` enthalten.

## Eingebettete Anwendungen

Für ein Modul in einem fremden Dokument verwende am Einstieg
`@chayns-ui/tokens/scoped.css` anstelle der globalen Baseline. Der Host
stellt die Schriften bereit. Importiere `@chayns-ui/core/theme-scope.css`
oder die gesammelten Komponentenstile. Ein `ThemeScope` ersetzt das
Wrapper-div, übernimmt die Schriftgröße des Hosts und stellt das Portalziel
automatisch bereit. Die Abstände folgen der M-Skala. Siehe
`dist/usage/theme-scope.md` für unabhängige App- und Dialog-Roots.

Die zusätzlichen Einzelimporte für Farbauswahl, Bildzuschnitt und Stufenwerte
sind `color-picker.css`, `image-crop.css` und `value-scale.css`.
