## Einsatz

Eine wiederkehrende Anwendungshülle mit Header, Navigation und Hauptinhalt zusammensetzen. Die Parts geben diesen Bereichen klare Rollen; ein gemeinsamer Collapse-Zustand steuert die kompakte Navigation.

## Nicht geeignet

AppLayout ist kein Router und speichert keinen Anwendungszustand. Für einen einzelnen Inhaltsblock oder ein beliebiges Zweispaltenlayout ohne Anwendungshülle ist seine Struktur unnötig.

## Alternativen

Für eine einfache Seite ohne wiederkehrende Navigation reicht eine native Seitenstruktur mit `main` und passenden Überschriften.

## Gut kombinierbar

[Breadcrumb](?path=/docs/core-breadcrumb--docs) zeigt den Pfad innerhalb des Inhalts, [Tabs](?path=/docs/layout-tabs--docs) wechseln dort Ansichten. [Card](?path=/docs/core-card--docs) und [List](?path=/docs/core-list--docs) strukturieren den Hauptinhalt.

## Verwendung

Die Header-, Navigation- und Content-Parts unter AppLayout zusammensetzen. Navigation benennen und Einträge mit sichtbarem `label` versehen; `href` erzeugt einen nativen Link.

```tsx
import '@chayns-ui/layout/app-layout.css';
import '@chayns-ui/core/badge.css';
import { AppLayout } from '@chayns-ui/layout';
import { Badge, SplitButton } from '@chayns-ui/core';

<AppLayout>
  <AppLayout.Header>Meine Anwendung</AppLayout.Header>
  <AppLayout.Navigation
    aria-label="Hauptnavigation"
    splitButton={
      <SplitButton
        icon="fa-plus"
        items={[{ icon: 'fa-clock', text: 'Später erstellen', onClick: schedule }]}
        onClick={save}
        variant="primary"
      >
        Erstellen
      </SplitButton>
    }
  >
    <AppLayout.Navigation.Item
      href="/projects"
      label="Projekte"
      badge={<Badge tone="accent">4</Badge>}
    />
  </AppLayout.Navigation>
  <AppLayout.Footer>
    <AppLayout.Footer.Item icon="fa-gear" label="Einstellungen" href="/settings" />
    <AppLayout.CollapseToggle
      collapseLabel="Navigation einklappen"
      expandLabel="Navigation ausklappen"
    />
  </AppLayout.Footer>
  <AppLayout.Content>Inhalt</AppLayout.Content>
</AppLayout>;
```

## Besonderheiten

Die Anwendung liefert Ziele und `isActive`. Ohne `href` ist ein Navigation.Item eine Aktion oder ein Disclosure für Untereinträge. `Footer.Item` verwendet dieselbe Link-/Button-API im Footer; dort wird das Label als zugänglicher Name und natives `title` bereitgestellt, visuell erscheint nur das optionale Icon. Mit `avatar={<Avatar name="…" />}` statt `icon` zeigt ein Footer-Item einen kleinen Core-`Avatar`, zum Beispiel für das eigene Profil; dafür `@chayns-ui/core/avatar.css` laden. `isHidden` blendet ein Item unabhängig vom Zustand vollständig aus. Footer-Items stehen ausgefahren nebeneinander und eingeklappt untereinander; der CollapseToggle wechselt vom rechten Rand unter die Items. `onCollapsedChange` meldet beide Richtungen. `collapsed` steuert kontrolliert, `defaultCollapsed` setzt den Anfangszustand. Ein CollapseToggle benötigt lokalisierte `expandLabel`-/`collapseLabel`-Texte. Routing und Persistenz bleiben in der Anwendung.

`AppLayout.Header` ist optional. Ohne Header beginnen Navigation und Inhalt ganz oben, und der Inhalt hat keine runde Ecke.

Ein `AppLayout.Logo` kann auch direktes Kind von `AppLayout.Navigation` sein und steht dann über dem SplitButton und den Einträgen. Was beim Einklappen passiert, entscheidet die Anwendung: Über `onCollapsedChange` kann sie das Bild wechseln, animieren oder ausblenden. Ohne eigene Behandlung wird ein breites Logo auf die schmale Sidebar verkleinert. Ein quadratisches Logo behält Größe und Position.

`appearance` legt das Aussehen fest. `accent` ist der Standard und färbt Header und Sidebar in der Akzentfarbe. `appearance="surface"` verwendet eine neutrale Fläche mit grauer Schrift, hebt den ausgewählten Eintrag durch eine helle Akzenttönung hervor und setzt den Inhalt auf den Seitenhintergrund. Für Badges in der Akzentfarbe dazu `<Badge tone="accent">` verwenden.

Untereinträge entstehen durch verschachtelte `Navigation.Item`. Der Pfeil zum Aufklappen steht direkt hinter der Beschriftung, ein `badge` am Zeilenende. `isActive` gehört nur an den tatsächlich aktiven Eintrag: AppLayout hebt den tiefsten sichtbaren Eintrag auf dem Weg dorthin hervor, also den Elterneintrag, solange dieser zugeklappt ist. In der eingeklappten Sidebar sind Pfeil und Untereinträge ausgeblendet; aufgeklappte Zweige erscheinen beim Ausklappen wieder.

Ein optionales `badge` enthält eine Core-`Badge`. Die Anwendung verantwortet Inhalt, Farbe und Accessible Name; AppLayout deaktiviert deren Hover-Effekt und stellt sie in beiden Sidebar-Zuständen kompakt dar. Einzelne Ziffern erscheinen rund, längere Inhalte als Kapsel. Im eingeklappten Zustand werden zu breite Inhalte visuell gekürzt, bleiben aber für Screenreader vollständig erhalten.

Der optionale `splitButton`-Slot zeigt vor den Navigationseinträgen einen Core-`SplitButton` mit verpflichtendem Icon. AppLayout steuert dessen eingeklappten Zustand: Dann bleibt nur die Hauptaktion sichtbar und die weiteren Aktionen sind erst nach dem Ausklappen wieder erreichbar. Ein geöffnetes Menü wird geschlossen; liegt der Fokus auf dessen Auslöser oder Inhalt, wechselt er zur Hauptaktion. Wird diese gleichzeitig deaktiviert, übernimmt stattdessen ein verfügbarer CollapseToggle den Fokus.

Der SplitButton ist so hoch wie die Navigationseinträge. Die Hauptaktion ist linksbündig und ihr Icon bleibt beim Ein- und Ausklappen an derselben Stelle. Lange Beschriftungen werden sichtbar gekürzt und bleiben als zugänglicher Name vollständig erhalten. Die `primary`-Variante erhält auf der Sidebar einen transparenten `--on-accent`-Hintergrund, bei `appearance="surface"` die Akzentfarbe. Beim Hover ändern sich ausschließlich die Icon-Gewichte; `outline` und `danger` behalten ihre Farben. `ghost` ist im Slot wegen unzureichenden Kontrasts nicht zulässig.
