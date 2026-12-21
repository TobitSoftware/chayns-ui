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

Hover-Aktionen können statt `onClick` ein `popup: ({ close }) => ReactNode`
bereitstellen. Das gilt genauso für `List.Item.hoverActions`.

```tsx
import { MessageBubble } from '@chayns-ui/core';
import '@chayns-ui/core/message-bubble.css';

<MessageBubble
  id="message-popup"
  type="other"
  locale="de-DE"
  aria-label="Nachricht mit Aktionen"
  content="Bitte den Termin prüfen."
  hoverActions={[
    {
      id: 'more',
      icon: 'fa-ellipsis',
      title: 'Weitere Aktionen',
      popup: ({ close }) => <button onClick={close}>Fertig</button>,
    },
  ]}
/>;
```

Der Callback rendert Listen, einen `DateTimePicker` mit `inline` oder eigenen
Inhalt. Hooks gehören in eine darin gerenderte React-Komponente, nicht direkt
in den Callback. Die Anwendung entscheidet, wann eine Auswahl mit `close()`
das Popup schließt. Ein zusätzliches `onClick` läuft vor dem Öffnen/Schließen;
`preventDefault()` verhindert das Umschalten.

Das nichtmodale Popup erhält `title` als zugänglichen Namen und fokussiert das
erste bedienbare Element, sonst den Popup-Container. Tab bedient den Inhalt;
beim Verlassen wird geschlossen. Escape und `close()` setzen den Fokus aufs
Action-Icon zurück, Außenklick lässt ihn am angeklickten Ziel. Solange das Popup
offen ist, bleiben die Actions sichtbar; der Tooltip dieser Action ist aus.

Eigene und fremde Nachrichten sind inklusive Avatar maximal 50 % breit,
Systemnachrichten maximal 80 %. AI-Nachrichten belegen immer 80 %, auch bei
kurzem Inhalt und auf schmalen Ansichten; Avatar und Abstand sind darin enthalten.
Systemnachrichten haben kein Avatar; ein Bild benötigt einen nichtleeren
`userName`. Fehlende Bilder verwenden die vorhandenen Avatar-Initialen.
Mit `showAvatar={false}` lässt sich der Avatar ausblenden, ohne
`userName`/`userImage` als Identitätsdaten zu entfernen. Die Prop ist
standardmäßig `true`; ausgeblendet wird auch kein Abstand für den Avatar
reserviert. Systemnachrichten haben unabhängig davon kein Avatar.

```tsx
import { MessageBubble } from '@chayns-ui/core';
import '@chayns-ui/core/message-bubble.css';

<MessageBubble
  id="message-without-avatar"
  type="other"
  userName="Anna"
  showAvatar={false}
  locale="de-DE"
  content="Der Termin steht fest."
/>;
```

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

`reactions` aktiviert die kontrollierte Reaktionszeile; ohne die Prop wird
keine Zeile gerendert. Die Badges zeigen Emoji und Count, sitzen kompakt
umrandet in `--surface`-Farbe über der Bubble und mit einem kleinen Versatz nach
unten, mittig an der unteren Kante. Die Position wird direkt von der sichtbaren
Bubble-Fläche bestimmt, unabhängig von der View- oder Avatarposition. Bei
`other` und `ai` bleibt links ein Einzug von `--sp-2`, bei `own` rechts. Ein
Spacer unter der Bubble reserviert den Badge-Überstand, damit nachfolgender
Listeninhalt nicht hineinragt. Bei `other` und `ai` öffnet ein rundes
Hinzufügen-Badge mit einem Font Awesome Smiley und kleinem `+` unten rechts den
Emoji-Picker; sein zugänglicher Name kommt aus `addReactionLabel`.
Der Button für die Emoji-Auswahl ist ebenfalls ein Badge. `own` zeigt
vorhandene Reaktionen statisch und nicht fokussierbar;
`system` unterstützt keine Reaktionen.
Die Anwendung aktualisiert Counts und Auswahl im Callback. Eine zweite Auswahl
desselben Emojis entfernt die eigene Reaktion; ein anderes Emoji ersetzt sie.

```tsx
import {
  MessageBubble,
  MessageBubbleReactionEmojis,
  MessageBubbleTypes,
} from '@chayns-ui/core';
import '@chayns-ui/core/message-bubble.css';

<MessageBubble
  id="message-with-reactions"
  type={MessageBubbleTypes.Other}
  userName="Anna"
  locale="de-DE"
  content="Der Termin steht fest."
  reactions={[
    {
      emoji: MessageBubbleReactionEmojis.ThumbsUp,
      count: 3,
      countLabel: '3',
      ariaLabel: 'Daumen hoch, 3 Reaktionen',
      selected: false,
    },
  ]}
  onReactionChange={(emoji) => console.log('Reaktion ändern:', emoji)}
  addReactionLabel="Reaktion hinzufügen"
  reactionPickerLabel="Reaktion auswählen"
  reactionEmojiLabels={{
    [MessageBubbleReactionEmojis.ThumbsUp]: 'Daumen hoch',
    [MessageBubbleReactionEmojis.ThumbsDown]: 'Daumen runter',
    [MessageBubbleReactionEmojis.Laugh]: 'Lachen',
    [MessageBubbleReactionEmojis.SweatSmile]: 'Schwitzendes Lächeln',
    [MessageBubbleReactionEmojis.Heart]: 'Herz',
  }}
/>;
```
