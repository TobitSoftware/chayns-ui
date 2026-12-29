---
{
  "name": "ProfileImagePicker",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": ["Ein einzelnes Profilbild direkt ändern oder entfernen."],
  "doNotUseWhen": ["Nur eine Identität anzeigen, Dateien sammeln oder einen Bildausschnitt bearbeiten."],
  "alternatives": ["Avatar", "FileUpload", "ImageCrop"],
  "combinations": ["Avatar", "ContextMenu", "IconButton", "TextField", "TextArea"],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/#/komponenten/medien",
    "https://tappqa.tobit.com/Bodywork/Designsystem/#/komponenten/auswahl",
    "https://tappqa.tobit.com/Bodywork/Designsystem/#/komponenten/overlays",
    "../../01-decisions/ui-decision-register.md#profileimagepicker"
  ],
  "checkedOn": "2026-12-23",
  "stories": ["Core/ProfileImagePicker:SideKick", "Core/ProfileImagePicker:WithoutImage", "Core/ProfileImagePicker:WithImageBackground"]
}
---

# ProfileImagePicker

## Geltungsbereich

PROFILE-001 bis PROFILE-003 gelten für eine einzelne kontrollierte Bildquelle.
Die Prüfung von Bodywork am 23.12.2026 ergab runde Avatare mit Initialen,
kompakte Dateiauswahl für einzelne Bilder in Einstellungen und ein Menü
für objektbezogene Aktionen. Ein vollständiger Profilbildeditor fehlt.
Die konkrete Kombination und ihre Geometrie folgen dem freigegebenen
SideKick-Entwurf mit den nachträglichen Korrekturen am Auslöser und Status.
Kein zweiter Name, kein Textlink, keine Galerie, kein Zuschneiden und keine
separate Speicheraktion. Die Anordnung der Formularfelder gehört der Anwendung.

## Vertrag

- `name` bezeichnet die Identität für Avatar, einschließlich Accessible Name
  und Initialen nach AVATAR-001/002/007. `src` ist die optionale, kontrollierte
  Bild-URL. Eine nicht leere Quelle bleibt auch bei Ladefehler über das Menü
  ersetzbar und löschbar. Bei fehlender Quelle gibt es nur das Plus.
- `imageBackground?: CSSProperties['background']` ersetzt gemäß PROFILE-003
  den Hintergrund der runden Avatar-Fläche, solange sie ein Bild enthält.
  Die Anwendung kann etwa eine Farbe oder einen Verlauf hinter transparenten
  Bildteilen zeigen. Ohne Prop greift unverändert der Avatar-Standard.
  Bei fehlender, leerer oder fehlerhafter Quelle behalten Initialen ihre
  Farbe nach AVATAR-007. Der Aktionsbutton behält seinen eigenen Hintergrund.
- `labels` liefert die vollständigen lokalisierten Texte für `add`, `actions`,
  `change`, `remove`, `busy` und `error`. Keine Textstring-IDs oder Formate in Core.
- `onUpload(file: File)` und `onDelete()` liefern je ein Promise<void>.
  Der Consumer verantwortet Validierung, Speicherung, URL-Lebensdauer,
  Löschbestätigung und Aktualisierung von `src`. Abbruch der Bestätigung
  löst ohne Änderung auf. Bei Ablehnung bleibt der bisherige Stand bestehen.
  Kein Netzwerkzugriff, kein eigener Dateispeicher und keine Identitätsauflösung in Core.
- Ref und kompatible native Button-Props gehen direkt an den sichtbaren
  Auslöser. `name` gehört zur Identität. Typ, Kinder, HTML-Inhalt, Accessible
  Name, Menübeziehung und Busy-Status sind intern belegt. Ein nativer
  `onClick` läuft vor dem Öffnen und kann per `preventDefault()` abbrechen.
  Das interne File-Input ist verborgen, akzeptiert `image/*` als Hinweis und
  erlaubt genau eine Datei. Es ist kein zusätzliches Formularfeld im Tab-Ablauf.
- Avatar und Button sind Geschwister. Der dekorative Avatar-Badge bleibt frei.
  Keine öffentlichen Parts, eigenen Varianten, Größen-Props oder zusätzlichen Kontexte.

## Interaktion und Prüfung

- Tab erreicht den Button. Enter, Leertaste und Klick öffnen bei bestehendem
  Bild das normale ContextMenu mit Ändern und abgesetzt zuletzt Löschen
  (MENU-022). Menüfokus, Pfeile, Home/End, Escape, Tab, Außenklick und
  Positionierung folgen POPUP-014/015. Plus und Ändern aktivieren die
  native Dateiauswahl synchron aus der Benutzeraktion.
- Abbruch und leere Auswahl ändern nichts. Bei Auswahl sofort den Input
  leeren und die erste Datei unverändert einmal übergeben. Erneute Auswahl
  derselben Datei bleibt möglich. Disabled und laufende Aktionen sperren
  weitere Starts. Der Spinner von IconButton und der Wait-Cursor am Bild
  kennzeichnen eine laufende Aktion. Status nur für assistive Technik,
  kein sichtbarer Lade- oder Erfolgstext und kein dafür reservierter Platz.
  Ein Fehler ist als lokalisierter Alert sichtbar und erlaubt einen neuen Versuch.
- Nach Wechsel des Buttons den Fokus nur bei verlorenem Aktionsfokus
  wiederherstellen. Kein Zurückholen aus anderen Feldern oder Dialogen.
  Keine neuen Übergänge. Bestehende Fokus-, Hover-, Active-, Disabled- und
  Reduced-Motion-Regeln der Buttons und das notwendige Ladezeichen gelten.
- Storybook prüft das Zusammenspiel in Core/ProfileImagePicker mit SideKick
  und WithoutImage. WithImageBackground zeigt einen Verlauf hinter einem
  freigestellten Bild. Browser und Unit-Tests decken Dateiauswahl, Callback,
  Abbruch, erneute Auswahl, Fehler, Tastatur, Fokus, Ref, Dichten, helle und
  dunkle Ansicht, hohen Kontrast, schmale Container und gleiche Auslösermaße ab.

## Darstellung

Der runde Bildbereich aus dem SideKick-Entwurf misst maximal 112 × `--u`
(zweimal `--k56`), bei schmalerem Container 100 % seiner Breite.
Initialen messen wie im Entwurf 30 % des Durchmessers. Das Bild füllt
die Fläche mit dem bestehenden Avatar-Zuschnitt. Der Auslöser liegt am
unteren Ende rechts mit dem Überstand des Avatar-Badges (`--k2`).
Die Hintergrundfläche ist exakt so groß wie der Button, ohne zusätzlichen Rand.
Auf Weiß bleibt der Kreis durch die dauerhafte Hover-Fläche des ContextMenu
(`--surface-alt`) sichtbar. Das Icon verwendet in Ruhe `--text-2` und bei Hover
`--accent` mit dem normalen Wechsel von Regular auf Solid.
Die Maße von Fläche, Icon, Hover und Fokus bestimmt allein der Ghost
IconButton von ContextMenu in S, M und L (`--fs-body`, `--btn-py`,
`--surface-alt`). Dasselbe gilt für Plus und Spinner. Keine lokale
Größenvariante, keine zusätzliche Motion. Fehler in `--on-danger` mit
`--fs-meta` und Umbruch. Nur der Fehler braucht Platz unter dem Bild.
