# ProfileImagePicker · READY FOR IMPLEMENTATION · 2026-12-23

Freigabe für PROFILE-001/002 gemäß Nutzerauftrag zum SideKick-Entwurf.
Bodywork (23.12.2026) zeigt unter Medien den runden Avatar samt Fallback,
unter Auswahl den Einzeldateifall und unter Overlays das Menü mit abgesetzter
destruktiver Aktion. Für das zusammengesetzte Control gilt der besprochene
Entwurf mit der am 23.12.2026 bestätigten dauerhaften ContextMenu-Hoverfarbe
(`--surface-alt`) für Plus und Punkte. Maße und Iconzustände kommen aus
ContextMenu und IconButton, das Foto und der Abstand aus der Spezifikation.
Keine neue Variante dieser Bausteine, kein eigener Overlay- oder Upload-Dienst.

Die Spezifikation grenzt native Props, Fokus, Dateiauswahl, asynchrone
Callbacks, Fehler, Texte, Tokens, Dichte, Kontrast, Reflow und Reduced
Motion ab. Die Anwendung liefert alle Texte und die kontrollierte Quelle.
Prüfnachweis über Core/ProfileImagePicker (SideKick, WithoutImage),
Unit-Tests und Browserprüfung der nativen Auswahl und Auslösermaße.
Keine offenen DESIGN REVIEW- oder TECH REVIEW-Punkte in diesem Umfang.

## Ergänzung vom 29.12.2026 · READY für PROFILE-003

Der Nutzerauftrag erweitert ausschließlich die Bildfläche um den optionalen
CSS-Hintergrund der Anwendung. Die Bodywork-Prüfung vom 23.12.2026 für
Avatar, Initialen und Auslöser bleibt maßgeblich. Keine neuen Tokens oder
Änderungen an Geometrie, Fokus, Bedienung, Semantik und Motion.
Core/ProfileImagePicker:WithImageBackground und die Tests prüfen den
Verlauf, den Wechsel zu Initialen bei Ladefehler oder Löschen und den
unveränderten Standard ohne Prop. Keine offenen Review-Punkte.
