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
import { Badge } from '@chayns-ui/core';

<AppLayout>
  <AppLayout.Header>Meine Anwendung</AppLayout.Header>
  <AppLayout.Navigation aria-label="Hauptnavigation">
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

Die Anwendung liefert Ziele und `isActive`. Ohne `href` ist ein Navigation.Item eine Aktion oder ein Disclosure für Untereinträge. `Footer.Item` verwendet dieselbe Link-/Button-API im Footer; dort wird das Label als zugänglicher Name und natives `title` bereitgestellt, visuell erscheint nur das optionale Icon. `isHidden` blendet ein Item unabhängig vom Zustand vollständig aus. Footer-Items stehen ausgefahren nebeneinander und eingeklappt untereinander; der CollapseToggle wechselt vom rechten Rand unter die Items. `onCollapsedChange` meldet beide Richtungen. `collapsed` steuert kontrolliert, `defaultCollapsed` setzt den Anfangszustand. Ein CollapseToggle benötigt lokalisierte `expandLabel`-/`collapseLabel`-Texte. Routing und Persistenz bleiben in der Anwendung.

Ein optionales `badge` enthält eine Core-`Badge`. Die Anwendung verantwortet Inhalt, Farbe und Accessible Name; AppLayout deaktiviert deren Hover-Effekt und stellt sie in beiden Sidebar-Zuständen kompakt dar. Einzelne Ziffern erscheinen rund, längere Inhalte als Kapsel. Im eingeklappten Zustand werden zu breite Inhalte visuell gekürzt, bleiben aber für Screenreader vollständig erhalten.
