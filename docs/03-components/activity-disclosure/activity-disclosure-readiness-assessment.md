# ActivityDisclosure · READY für Implementierung · 15.12.2026

Die [Specification](activity-disclosure-specification.md) konkretisiert den
bestätigten Entwurf und die geprüfte [Galerie](design-review.md). Laut
Auftrag keine Bodywork-Vorlage. Referenzen sind die Sterne, textB und shim
der Galerie und die bestehenden Disclosure-, Hover- und Fokusregeln.
Token-Zuordnung, Reduced Motion, Semantik und Zustandsübergänge sind dort
festgelegt. Keine offene Designfrage in diesem Umfang.

Storybook-Abnahme über Running, Completed, Sequence und LongLabels.
Zu prüfen sind leere und einzelne Aktionen, Keyboard, Fokus bei Abschluss,
Updates und schneller Wechsel, Verlauf ohne Doppelungen, lange Texte,
Reflow, Kontrast, 15er-Runden, Aufräumen und Reduced Motion.
Manuelle Screenreader-Prüfung bleibt vor Release erforderlich.

## Nachweis vom 15.12.2026

Alle vier Stories in Chromium inklusive Öffnen und Abschluss geprüft.
Im Produktionsbundle wurden Hover, Shimmer, Opacity und grid-template-rows
bei Öffnen und neuem Eintrag beobachtet. Bei 320 CSS-Pixeln mit Reduced
Motion kein horizontaler Überlauf und keine laufenden Animationen.
Unit-Tests prüfen die Zufallsfolge, Timer, schnelle Eingaben, die stabile
Beschriftung des Buttons, Fokus, Abbruch des Klicks und statische Ausgabe.
