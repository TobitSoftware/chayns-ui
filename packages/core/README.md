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

// Einmal pro App, CSS aller Core-Komponenten:
import '@chayns-ui/core/styles.css';

<Button icon="fa-floppy-disk" variant="primary">Speichern</Button>;
<IconButton aria-label="Optionen" icon="fa-ellipsis" variant="ghost" />;
```

Die Anwendung setzt auf `html` einen Farbmodus (`theme-light`, `theme-dark` oder `theme-auto`) und genau eine Dichteklasse (`theme-density-s`, `theme-density-m` oder `theme-density-l`). M ist der Standard. Die Baseline enthält bereits Skala, Motion und Farben. Die Baseline lädt Roboto und Font Awesome 7 vom chayns-CDN und setzt die Basisgröße auf `html` über `--fs-body` (S 12,6 px, M 14 px, L 15,75 px).

## Enthaltene Komponenten

Komponenten-CSS importiert keine anderen Stylesheets. Lade `styles.css` einmal pro
App und kombiniere es nicht mit Einzeldateien, sonst wird CSS doppelt geladen.

Für kleinere Bundles lassen sich stattdessen einzelne Dateien laden. Importiere dann
auch jede unter „Zusätzlich benötigt“ genannte Datei genau einmal, und zwar vor der
Komponente. Die Reihenfolge in der Tabelle ist bereits passend.

| Import | CSS-Export | Zusätzlich benötigt |
|---|---|---|
| `Button`, `IconButton` | `@chayns-ui/core/button.css` | `icon.css` |
| `Icon` | `@chayns-ui/core/icon.css` | – |
| `Badge` | `@chayns-ui/core/badge.css` | – |
| `Skeleton` | `@chayns-ui/core/skeleton.css` | – |
| `Spinner` | `@chayns-ui/core/spinner.css` | – |
| `Progress` | `@chayns-ui/core/progress.css` | – |
| `MessageBox` | `@chayns-ui/core/message-box.css` | `icon.css` |
| `Banner` | `@chayns-ui/core/banner.css` | `icon.css`, `button.css` |
| `ComboBox` | `@chayns-ui/core/combo-box.css` | `icon.css`, `button.css` |
| `SearchBox` | `@chayns-ui/core/search-box.css` | `icon.css` |
| `DataTable` | `@chayns-ui/core/data-table.css` | `icon.css`, `button.css` |
| `Card` | `@chayns-ui/core/card.css` | `icon.css`, `button.css` |
| `Avatar`, `AvatarGroup` | `@chayns-ui/core/avatar.css` | – |
| `Attachment` | `@chayns-ui/core/attachment.css` | `icon.css`, `button.css` |
| `List` | `@chayns-ui/core/list.css` | `icon.css`, `button.css`, `tooltip.css`, `popup.css` |
| `Accordion`, `AccordionGroup` | `@chayns-ui/core/accordion.css` | `icon.css`, `button.css` |
| `Popup`, `PopupList` | `@chayns-ui/core/popup.css` | `icon.css`, `button.css` |
| `SplitButton` | `@chayns-ui/core/split-button.css` | `icon.css`, `button.css`, `popup.css` |
| `TextField` | `@chayns-ui/core/text-field.css` | `icon.css` |
| `DateTimePicker` | `@chayns-ui/core/date-time-picker.css` | – |
| `TextArea` | `@chayns-ui/core/text-area.css` | – |
| `Checkbox` | `@chayns-ui/core/checkbox.css` | `icon.css` |
| `Switch` | `@chayns-ui/core/switch.css` | – |
| `RadioGroup` | `@chayns-ui/core/radio-group.css` | – |
| `SegmentedControl` | `@chayns-ui/core/segmented-control.css` | `icon.css`, `button.css`, `tooltip.css`, `badge.css` |
| `Breadcrumb` | `@chayns-ui/core/breadcrumb.css` | `icon.css`, `button.css` |
| `Pagination` | `@chayns-ui/core/pagination.css` | `icon.css`, `button.css` |
| `Slider` | `@chayns-ui/core/slider.css` | – |
| `Stepper` | `@chayns-ui/core/stepper.css` | `icon.css`, `button.css` |
| `Tooltip` | `@chayns-ui/core/tooltip.css` | – |
| `RichTextEditor` | `@chayns-ui/core/rich-text-editor.css` | – |
| `MessageComposer` | `@chayns-ui/core/message-composer.css` | `icon.css`, `button.css`, `avatar.css`, `spinner.css`, `rich-text-editor.css`, `attachment.css` |
| `CalendarDatePicker` | `@chayns-ui/core/calendar-date-picker.css` | `icon.css`, `button.css` |
| `DateRangePicker` | `@chayns-ui/core/date-range-picker.css` | `icon.css`, `button.css`, `date-time-picker.css`, `calendar-date-picker.css` |
| `RangeSlider` | `@chayns-ui/core/range-slider.css` | – |
| `AnimatedNumber` | `@chayns-ui/core/animated-number.css` | – |
| `FileUpload` | `@chayns-ui/core/file-upload.css` | `icon.css`, `button.css` |
| `ExpandableContent` | `@chayns-ui/core/expandable-content.css` | `icon.css`, `button.css` |
| `Timeline` | `@chayns-ui/core/timeline.css` | `icon.css`, `button.css` |
| `ImageGallery` | `@chayns-ui/core/image-gallery.css` | – |
| `SetupAssistant` | `@chayns-ui/core/setup-assistant.css` | `icon.css`, `button.css` |
| `CommandPalette` | `@chayns-ui/core/command-palette.css` | `icon.css`, `button.css` |
| `Tag` | `@chayns-ui/core/tag.css` | `icon.css`, `button.css` |
| `ReactionChip` | `@chayns-ui/core/reaction-chip.css` | – |
| `VerificationBadge` | `@chayns-ui/core/verification-badge.css` | `icon.css`, `button.css` |
| `SectionState` | `@chayns-ui/core/section-state.css` | `icon.css`, `button.css`, `spinner.css` |
| `ToastQueue` | `@chayns-ui/core/toast-queue.css` | `icon.css`, `button.css` |
| `ContextMenu` | `@chayns-ui/core/context-menu.css` | `icon.css`, `button.css`, `popup.css` |
| `ApprovalCard` | `@chayns-ui/core/approval-card.css` | `icon.css`, `button.css`, `spinner.css` |
| `PriorityRow` | `@chayns-ui/core/priority-row.css` | `icon.css`, `button.css`, `tooltip.css`, `popup.css`, `badge.css`, `list.css` |
| `TaskRow` | `@chayns-ui/core/task-row.css` | `icon.css`, `button.css`, `avatar.css`, `tooltip.css`, `popup.css`, `list.css`, `checkbox.css` |
| `ConversationEntry` | `@chayns-ui/core/conversation-entry.css` | `icon.css`, `button.css`, `avatar.css`, `tooltip.css`, `popup.css`, `list.css`, `tag.css` |
| `ComposerFrame` | `@chayns-ui/core/composer-frame.css` | `icon.css`, `button.css`, `search-box.css` |
| `ContactProfile`, `RelationshipTrend` | `@chayns-ui/core/contact-profile.css` | `icon.css`, `button.css`, `avatar.css`, `tooltip.css`, `popup.css`, `list.css`, `tag.css` |
| `DayAgenda` | `@chayns-ui/core/day-agenda.css` | `icon.css`, `button.css` |
| `NoteCard` | `@chayns-ui/core/note-card.css` | – |
| `MessageBubble` | `@chayns-ui/core/message-bubble.css` | `icon.css`, `button.css`, `avatar.css`, `tooltip.css`, `popup.css`, `reaction-chip.css` |
| `CalendarTimeGrid` | `@chayns-ui/core/calendar-time-grid.css` | `icon.css` |
| `ProfileImagePicker` | `@chayns-ui/core/profile-image-picker.css` | `icon.css`, `button.css`, `avatar.css`, `popup.css`, `context-menu.css` |
| `Typewriter` | `@chayns-ui/core/typewriter.css` | – |
| `ActivityDisclosure` | `@chayns-ui/core/activity-disclosure.css` | `icon.css` |
| `ActivityStatus` | `@chayns-ui/core/activity-status.css` | – |
| `ColorPicker` | `@chayns-ui/core/color-picker.css` | `icon.css`, `button.css`, `popup.css`, `text-field.css`, `combo-box.css` |
| `ImageCrop` | `@chayns-ui/core/image-crop.css` | `icon.css`, `button.css`, `slider.css`, `file-upload.css` |
| `ValueScale` | `@chayns-ui/core/value-scale.css` | – |
| `ThemeScope` | `@chayns-ui/core/theme-scope.css` | – |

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
