# MessageBubble

## Einsatz

Eine einzelne Nachricht mit typabhängiger Ausrichtung, optionalem Avatar,
Uhrzeit und nachrichtenbezogenen Aktionen darstellen.

## Nicht geeignet

MessageBubble übernimmt weder Nachrichtenabruf noch Verlauf, Gruppierung,
Versand oder Live-Ankündigungen. Diese Aufgaben gehören zur Anwendung.

## Alternativen

[ConversationEntry](?path=/docs/core-conversationentry--docs) passt zu klassischen
Listeneinträgen mit Autor, Herkunft und Reaktionen statt Bubble-Ausrichtung.

## Gut kombinierbar

[Button](?path=/docs/core-button--docs) kann Teil des Contents sein. Avatar,
IconButton und Tooltip werden intern für Identität und Hover-Aktionen verwendet;
die Anwendung muss dafür keine Compound Parts zusammensetzen.

## Verwendung

`content` enthält bereits aufgelöste Inhalte, `locale` die explizite
Formatierungssprache. `time` verwendet die lokale Browser-Zeitzone.

```tsx
import { MessageBubble, MessageBubbleTypes } from '@chayns-ui/core';
import '@chayns-ui/core/message-bubble.css';

<MessageBubble
  id="message-42"
  type={MessageBubbleTypes.Other}
  userName="Anna"
  locale="de-DE"
  time={new Date('2026-12-08T10:05:00Z')}
  content={<div style={{ paddingBottom: 'var(--k16)' }}>Der Termin steht fest.</div>}
/>;
```

## Besonderheiten

Eigene und fremde Nachrichten sind inklusive Avatar maximal 50 % breit,
Systemnachrichten maximal 80 %. AI-Nachrichten belegen immer 80 %, auch bei
kurzem Inhalt und auf schmalen Ansichten; Avatar und Abstand sind darin enthalten.
Systemnachrichten haben kein Avatar; ein Bild benötigt einen nichtleeren
`userName`. Fehlende Bilder verwenden die vorhandenen Avatar-Initialen.

Mit Uhrzeit sind Own-, Other- und System-Bubbles auch bei sehr kurzem Inhalt
mindestens so breit wie die formatierte Uhrzeit plus zweimal `k16` Innenabstand.
Auf schmalen Ansichten haben die prozentualen Breitenlimits Vorrang.
Ohne Uhrzeit wird keine zusätzliche Mindestbreite reserviert.

Uhrzeit und Aktionen liegen ohne Platzreservierung unten rechts über dem
Content. Die Anwendung muss ausreichend freien Raum vorsehen, besonders bei
mehreren umbrechenden Aktionen. Mit `hoverActions` ist ein lokalisierter
Root-Name über `aria-label` oder `aria-labelledby` erforderlich. Die Bubble
erhält dann selbst einen Tab-Stopp; `tabIndex` ist nicht überschreibbar.
Die Uhrzeit wird während sichtbarer Actions visuell verdeckt.

Ungültige Dates/Locales, unbenannte Aktionen und doppelte Action-IDs lösen Fehler
aus. Die Uhrzeit reduziert die Deckkraft von `--text` nur bis zur AA-Grenze;
Themes müssen schon bei voller Deckkraft mindestens 4.5:1 auf dem Bubble-
Hintergrund liefern. Nachrichten und Live-Regionen werden nicht automatisch
angekündigt. Es gibt keine zusätzliche Touch-spezifische Bedienung.
