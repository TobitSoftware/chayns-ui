# Business-Komponenten aus Bodywork

Stand 03.12.2026. **Spezifikationsentwürfe, noch keine öffentlichen Exports.** Grundlage sind die acht Produktabschnitte im [DesignSystem](https://tappqa.tobit.com/Bodywork/DesignSystem/). Bestehende Eingabekomponenten decken jeweils einen Teil des zugehörigen Produkts ab. Die folgenden Grenzen gelten zusätzlich zu deren READY-Scope.

## Gemeinsamer Vertrag

Die Anwendung liefert Daten, Berechtigungen und Mutationen über typisierte Consumer-Adapter. Der Adapter liefert fachlich stabile Objekt-IDs, aktuell erlaubte Aktionen, aufgelöste Texte und die Ergebnisse von Benutzeraktionen. Er kennt Konto, Dienst und Persistenz. Business verbindet diese Informationen mit Core-Komponenten. Ein Vorschlag der KI allein darf weder eine Mutation auslösen noch eine Freigabe simulieren. Für jedes Muster werden die konkret benötigten Daten und Vorgänge unten beschrieben. Signaturen mit ungeklärter Ownership bleiben offen.

Die Anwendung liefert Sprache, Zeitdarstellung, Fehlertexte und zugängliche Namen. Die UI erhält fachliche Herkunft, Status und Berechtigungen auch für die Darstellung nach einem Reload. Interaktive Beispiele müssen Aktionen mit Tastatur auslösen können, Fokus nach Listenänderungen erhalten und die Ausgänge eines asynchronen Vorgangs verständlich vorlesen. Die Bodywork-Beispiele enthalten einzelne feste Namen, Daten und Anzahlen. Diese sind Fixture-Daten. Dialoge und Drawer sind auf Nutzerwunsch zurückgestellt.

## Priorisierte Kommunikation · #kommunikation

**Verantwortung.** Nachrichten nach Handlungsbedarf gruppieren. Dringendes steht zuerst mit Kennzeichnung und 3-px-Seitenlinie, Wichtiges darunter. Informationen lassen sich gebündelt aufklappen. Der Herkunftskanal bleibt sichtbar. Eine von Hand gesetzte Priorität überlebt spätere KI-Einstufungen und wird in der Detailansicht mit einer Flagge gekennzeichnet.

**Adapter.** Liefert Nachricht, Ursprungskonto und -kanal, Priorität samt Urheber, Lesestatus, Vorschau und erlaubte Navigation bzw. manuelle Neueinstufung. Gruppen können nur die vom Adapter geladenen Nachrichten zählen. Core List, Accordion und Badge sind die bestehenden Bausteine. Die Kanalindikatoren verwenden die `--ch-*`-Farben ausschließlich am Icon und dessen Fläche.

**Abnahme und offene Grenze.** Stories für alle drei Prioritäten, Kennzeichnung der beiden Urheber, aufgeklappte Info-Gruppe und gescheiterte Umstufung. Gruppentitel als Überschriften, Kanal als zugänglicher Text. Produktentscheidung zur Sortierung innerhalb der Gruppen und zur Paginierung über Gruppengrenzen fehlt.

## Mehrkanal-Nachrichten verfassen · #composer

**Verantwortung.** Empfängerchips tragen Person und Kanal. Eine Antwort verwendet den Ursprungskanal. Das Betrefffeld erscheint, sobald mindestens ein E-Mail-Empfänger beteiligt ist. Der letzte erfolgreiche Speicherstand ist sichtbar. Ein KI-Text bleibt bis zur Übernahme ein getrennter Vorschlag und ist anschließend editierbar. Der Versand ist die einzige primäre Aktion. Verwerfen braucht eine Bestätigung.

**Adapter.** Sucht adressierbare Empfänger, liefert erlaubte Versandkanäle, Anhänge, Entwurfsidentität, Speicherstand und Freigaben. Separate Vorgänge für Entwurf sichern, Vorschlag annehmen, verwerfen und versenden. Core SearchBox, TextField, RichTextEditor und Button bilden die Eingabe ab. Die App liefert die Bestätigung für das Verwerfen, solange der Dialog-Scope zurückgestellt ist.

**Abnahme und offene Grenze.** Varianten für E-Mail, Chat, gemischte Empfänger, ausstehende Bestätigung, speichernd, gesichert und fehlgeschlagen. Entwurf bei Fehler erhalten. Label und Fokus des Betrefffelds beim Entfernen des letzten E-Mail-Empfängers prüfen. Offen sind Konflikte zwischen Autosave und externen Änderungen sowie das Ergebnis eines nur teilweise erfolgreichen Mehrkanalversands.

## KI-Zusammenfassungen und Freigaben · #ki-sidekick

**Verantwortung.** Neben dem bestehenden SideKickInput beschreibt Bodywork Zusammenfassung, Vorschlagskarte und Gespräch am Objekt. KI-Ursprung ist sichtbar. Ein Tool-Aufruf beginnt vorgeschlagen. Nur eine explizite Freigabe führt zum laufenden Auftrag. Erfolg, Fehler und Ablehnung bleiben am Objekt sichtbar. Ablehnung verhindert denselben Vorschlag am selben Objekt. Das Ergebnis wird im TeamTalk protokolliert.

**Adapter.** Liefert Objekt-, Vorschlags- und Ausführungsidentität, strukturierten Inhalt, Status, Rechte, bestätigtes Ergebnis und Protokollreferenz. Meldet Freigabe, Ablehnung oder Retry als getrennte Absichten. Core Card, Badge, Button, Banner, Spinner und MessageBox bilden die Zustände ab. Rahmen und Fläche entsprechen im Erfolgsfall `--success` und `--success-bg`, bei Fehler `--danger` und `--danger-bg`.

**Abnahme und offene Grenze.** Stories für alle fünf Zustände, Doppelklick während des laufenden Vorgangs, eröffneten Volltext und neu generierten Entwurf. Textstatus und sichtbares Protokoll auch mit Reduced Motion. Offen sind die dienstübergreifende Idempotenzkennung und die Ownership des Protokolleintrags bei unterbrochener Bestätigung.

## TeamTalk am Objekt · #teamtalk

**Verantwortung.** Eingabe oberhalb des Verlaufs, neueste Einträge zuerst. Menschliche Kommentare, gekennzeichnete KI-Beiträge, Erwähnungen sowie Reaktionen bleiben am jeweiligen Ursprungsobjekt. Der vorhandene TeamTalkInput deckt Entwurf und Personenauswahl ab. Die Panel-Hülle ist zurückgestellt.

**Adapter.** Liefert Objekt-ID, sortierte Einträge, Personen, eigene Reaktionen, Zähler und erlaubte Aktionen. Meldet Kommentar, Erwähnung und Reaktionswechsel. Für Mention-Suche und weitere Beiträge benötigt der Adapter unterscheidbare Abfragekontexte. Der Consumer lokalisiert Reaktionsname und Anzahl.

**Abnahme und offene Grenze.** Varianten für Mensch, KI, Mention-Treffer, eigenen Reaktionszustand und ausbleibende Bestätigung. Neue Kommentare dürfen den Fokus beim Lesen älterer Einträge nicht versetzen. Offen sind das Zusammenführen eintreffender Beiträge mit Paging und der Umgang mit widerrufenen Beiträgen.

## Kontaktakte · #kontakte

**Verantwortung.** Person, erreichbare Kanäle, chronologischer Beziehungsverlauf, Trendanzeige und von der KI angereicherte Felder in einer Akte. Ein Eintrag behält seinen Ursprung (Mail, Messenger, Telefon, Termin). Eine Anreicherung führt erkennbar ihre Herkunft mit.

**Adapter.** Liefert Kontakt, erlaubte Kanalziele, Verlaufsereignisse mit Zeitpunkt und Zielobjekt, geordnete Radardaten samt verständlichem Trendtext sowie Feldwert und Provenienz. Öffnen eines Kanals oder Quellobjekts ist eine vom Consumer bereitgestellte Aktion. Core Avatar, Card, List und Badge bilden die belegten Teile ab.

**Abnahme und offene Grenze.** Ein- und Mehrkanalkontakt, Leerzustand, steigender/fallender Trend, teilweise angereicherte Akte. Der Trend benötigt einen gleichwertigen Textwert. Offen sind Bedeutung und Skalierung des Radars, die fachliche Auflösung zusammengeführter Identitäten und die Bearbeitungsrechte für ergänzte Felder.

## Kalender und Terminfindung · #kalender

**Verantwortung.** Tagesansicht über verbundene Konten, Quellenkennzeichnung, geschützte Fokuszeit, Vorschläge aus Chats sowie Nachbereitung mit Aufgaben. Die Ansicht zeigt die gemeinsame Verfügbarkeit vor dem Versand einer Einladung.

**Adapter.** Liefert dargestellten Tag, Zeitzone, Quelle und Zeitbereich der Einträge, Teilnehmerverfügbarkeit je Vorschlag und Rechte auf Einladung oder Aufgabenerstellung. Ein vorgeschlagener Termin bleibt bis zur Bestätigung ein Vorschlag. Das Datenmodell muss lokale Tagesgrenzen und mehrdeutige Uhrzeiten unterscheiden können.

**Abnahme und offene Grenze.** Stories mit mehreren Quellen, Fokuszeit, belegtem/freiem Slot, Einladungsergebnis und Nachbereitung. Je Eintrag müssen Quelle und Zeitpunkt textlich erkennbar sein. Offen sind Kollisionslayout für parallele Termine, ganztägige/mehrtägige Ereignisse und die Zuständigkeit für eine geänderte Verfügbarkeit kurz vor dem Versand.

## Aufgaben und Fristen · #aufgaben

**Verantwortung.** Zuständigkeit, Priorität, Frist und Abschlussstatus pro Aufgabe. Aus einer Mail erkannte Aufgaben behalten einen Link zur Quelle. Vertragsfrist und ausstehende Antwort sind verschiedene Anlässe für einen Hinweis. Vorschläge lassen sich annehmen und verwerfen.

**Adapter.** Liefert Aufgaben, Verantwortliche, Quelle, absolute Frist samt lokalisierter Anzeige, Status und zulässige Mutationen. Rückmeldungen zu Abschluss, Extraktionsfreigabe und Follow-up werden getrennt verarbeitet. Core Checkbox, Avatar, List, Badge, Card und Button sind hierfür vorhanden.

**Abnahme und offene Grenze.** Offene, fällige, erledigte und vorgeschlagene Aufgaben, Vertragsfrist, ausstehende Antwort, gescheiterter Abschluss. Eine per Tastatur umgeschaltete Aufgabe behält eine verständliche Position bzw. Statusmeldung. Offen sind Rücknahme eines Abschlusses und die fachliche Berechnung/Eskalation von Fristen.

## Notizen und Wissen · #notizen

**Verantwortung.** Notiz im Kontext von Termin, Person oder Mail, verknüpfte Quellen, Diktat, Mail-zu-Dokument-Vorschlag sowie durchsuchbare Wissensbasis. Eine KI-Zusammenfassung muss als solche erkennbar und vor Übernahme editierbar sein.

**Adapter.** Liefert Notiz-ID und Revision, Kontextlinks, Anhänge, Suchtreffer und Rechte. Meldet Speichern, explizite Übernahme und Suchwunsch. Der vorhandene MarkdownEditor bietet die Markdown-Bearbeitung. Diktat und RichTextEditor haben eigene bestätigte Dokumentverträge.

**Abnahme und offene Grenze.** Verknüpfte Notiz, Diktat ohne Berechtigung, Zusammenfassung vor und nach Freigabe, leere Suche und Speicherkonflikt. Natürliche Sprache einschließlich Trefferzahl kommt aus der Anwendung. Offen sind das kanonische Speicherformat, Revisionskonflikte und die Freigabe eines generierten Dokuments für weitere Personen.

## Readiness

Für diese acht Muster liegen fachliche Grenzen und überprüfbare Szenarien vor. Es gibt noch keine acht eigenständigen Produkt-Stories oder finalisierten Komponenten-APIs. Für die READY-Bewertung fehlen die oben benannten fachlichen Entscheidungen, komponentenspezifische DOM-/Fokusverträge und die projektweit geforderte Abnahme der dazugehörigen Core-Bausteine. Das App-Layout ist separat im Layout-Paket spezifiziert.
