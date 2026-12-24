---
id: html-email-editor-usage
type: submodule-design
status: active
parent: html-email-editor-component
title: HtmlEmailEditor Storybook Usage Guide
---

# HtmlEmailEditor — Verwendung

## Einsatz

Für den Inhalt einer HTML-E-Mail mit voller Formatierung: Schriftart, Absatzformat, Größe, Farben, Ausrichtung, Listen, Einzug sowie Einfügen von Link, Bild, Tabelle, Trennlinie, Zitat und Anhang.

## Nicht geeignet

Nicht für Markdown-Werte (MarkdownEditor), einfachen Klartext (TextArea) oder Dokumente mit Erwähnungen (RichTextEditor).

## Alternativen

- MarkdownEditor für Markdown mit kleiner Toolbar.
- TextArea für unformatierten Text.
- RichTextEditor für strukturierte Dokumente mit Erwähnungen.

## Gut kombinierbar

Die Anwendung bestimmt die Höhe des Editors; der Inhalt scrollt darin. Bild-Upload, Anhänge und KI-Funktionen liefert die Anwendung über Callbacks. Versenden und Speichern bleiben Aufgaben der Anwendung.

## Verwendung

HtmlEmailEditor ist controlled: `value` ist ein HTML-String. Zum Versenden liefert `ref.current.getEmailHTML()` ein HTML-Fragment mit Inline-Styles für Standard-Schrift, -Größe und Hintergrundfarbe.

```tsx
import '@chayns-ui/core/styles.css';
import '@chayns-ui/business/styles.css';
import { useRef, useState } from 'react';
import { HtmlEmailEditor } from '@chayns-ui/business';
import type { HtmlEmailEditorRef } from '@chayns-ui/business';

function ReplyEditor() {
  const [html, setHtml] = useState('');
  const [background, setBackground] = useState<string | undefined>();
  const editorRef = useRef<HtmlEmailEditorRef>(null);

  return (
    <div style={{ blockSize: 480 }}>
      <HtmlEmailEditor
        ref={editorRef}
        aria-label="Antwort verfassen"
        placeholder="Schreib deine Antwort …"
        value={html}
        onValueChange={setHtml}
        backgroundColor={background}
        onBackgroundColorChange={setBackground}
        onAiClick={() => undefined}
        onInsertImage={() => Promise.resolve({ src: 'https://example.com/a.png', alt: 'Logo' })}
        onAttachmentClick={() => undefined}
      />
      <button type="button" onClick={() => console.log(editorRef.current?.getEmailHTML())}>
        Senden
      </button>
    </div>
  );
}
```

Alle Texte lassen sich über `labels` überschreiben; ohne Angabe gelten deutsche Standardtexte (`htmlEmailEditorDefaultLabels`). `fontFamilies`, `defaultFontFamily` (Segoe UI), `fontSizes` und `defaultFontSize` passen die Auswahllisten und die Standardschrift an. KI, Bild, Anhang und Hintergrundfarbe erscheinen nur, wenn der jeweilige Callback gesetzt ist.

Größen gelten standardmäßig in pt (Standardgröße 11). Mit `fontSizeUnit="px"` gelten `fontSizes`, `defaultFontSize`, neu gewählte Größen und `getEmailHTML()` in px; ohne eigene Angaben gelten dann `htmlEmailEditorDefaultFontSizesPx` und 15 px. Vorhandene Größen in der anderen Einheit rechnet die Toolbar nur für die Anzeige um, das HTML bleibt unverändert. Alle Schrift-Props dürfen sich später ändern, zum Beispiel nach dem Laden der Einstellungen.

```tsx
import '@chayns-ui/core/styles.css';
import '@chayns-ui/business/styles.css';
import { useState } from 'react';
import { FontSizeUnits, HtmlEmailEditor } from '@chayns-ui/business';

function PixelEditor() {
  const [html, setHtml] = useState('');

  return (
    <HtmlEmailEditor
      aria-label="E-Mail verfassen"
      value={html}
      onValueChange={setHtml}
      fontFamilies={['Arial', 'Georgia', 'Roboto']}
      defaultFontFamily="Roboto"
      defaultFontSize={15}
      fontSizeUnit={FontSizeUnits.Px}
    />
  );
}
```

Styles der umgebenden Seite, etwa für `p`, ändern die Standardschrift im Editor nicht. Nimm die Standardschrift auch in `fontFamilies` auf, damit sie immer auswählbar bleibt.

[Schriftgröße in px ansehen](?path=/story/business-htmlemaileditor--pixel-font-size).

[Editierbare Bereiche ansehen](?path=/story/business-htmlemaileditor--editable-regions).

### Mailvorlagen

Der Editor erwartet **Inline-Styles**. Er behält alle gültigen Angaben an Absätzen, Listen, Links, Bildern, Tabellen und Containern wie `div` oder `section`, dazu HTML-Attribute wie `width`, `bgcolor` und `align`. `<style>`-Blöcke, Klassen und Media Queries werden nicht unterstützt. Wandle sie vorher in Inline-Styles um.

- **Toolbar:** Änderungen über die Toolbar gewinnen immer gegen Styles aus der Vorlage.
- **Tabellen:** Standardrahmen und -abstände bekommt nur eine Tabelle ohne eigene Layout-Angaben. Sobald sie selbst, eine Spalte, Zeile oder Zelle ein Attribut wie `width` oder `align` oder einen Style wie `padding` oder `border` hat, bleibt sie unverändert. Reine Textformatierung zählt nicht. Für Layout-Tabellen ohne weitere Angaben reicht `role="presentation"`.
- **Entfernt werden:** `position` außer `static` und `relative`, `z-index`, `behavior`, `expression()` und unsichere Bildquellen in `url()`.

[Vorlage mit Tabellen-, Container- und Spaltenlayout ansehen](?path=/story/business-htmlemaileditor--template-layout).

## Besonderheiten

Eingelesenes HTML wird bereinigt: Nur bekannte Elemente, Attribute und sichere Inline-Styles bleiben erhalten, unsichere Links und Bildquellen werden entfernt. Mit `<div data-editable-region="id">` lassen sich bearbeitbare Bereiche markieren; `restrictToEditableRegions` sperrt alles außerhalb. Die Markierungen bleiben in `value` erhalten und werden in `getEmailHTML()` entfernt. Im gesperrten Modus markiert Strg+A nur den aktuellen Bereich. `ref.current.getRegionContents()` liefert die Bereichsinhalte als `{ id: html }`. Der Editor kann von Nutzenden nicht in der Größe verändert werden.

Wichtig: Sperre und Bereinigung im Editor sind keine Sicherheitsgrenze. Über die Browser-Konsole oder direkte Requests lassen sie sich umgehen. Bereinige das HTML deshalb serverseitig. Bei Vorlagen schickst du am besten nur `getRegionContents()` an den Server und setzt die Mail dort aus der eigenen Vorlage zusammen.
