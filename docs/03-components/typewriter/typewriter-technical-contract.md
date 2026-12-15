# Typewriter – Technischer Vertrag

2026-12-15 · **READY für Implementierung.** Dieser Vertrag
konkretisiert [TYPEWRITER-001–080](../../01-decisions/ui-decision-register.md)
innerhalb des durch TYPEWRITER-024 freigegebenen technischen Rahmens. Der
[Klärungsentwurf](typewriter-contract-draft.md) und die
[Readiness-Bewertung](typewriter-readiness-assessment.md) bleiben maßgeblich.

## Eingaben und Verantwortlichkeiten

`children` enthält stets den gesamten aktuellen synchronen Inhalt. Der
technische Vertrag umfasst die erforderliche `locale`, den optionalen
Stream-Status `isStreaming` und den optionalen Sofortmodus `instant`; beide
booleschen Eingaben sind standardmäßig `false`. Der Root ist ein `div`; Ref und
kompatible native Props adressieren ihn. `dangerouslySetInnerHTML` ist am Root
nicht zulässig, weil es mit den kontrollierten `children` kollidiert; native
Events werden ohne komponenteneigene Handler weitergereicht. Die Anwendung verantwortet Transport,
Fehlerkommunikation, übersetzte Inhalte, Accessible Names und gegebenenfalls
eine zugängliche Aktion zum Überspringen.

Ist der Root `contentEditable`, erscheinen empfangene Inhalte sofort und ohne
Animation. Die Umsetzung darf Benutzereingaben und Auswahl nicht durch eigene
Animationstransformationen verändern. Consumer-Updates unterliegen weiterhin
dem nativen React-`contentEditable`-Vertrag. Die Anwendung muss bei Änderung
des editierbaren Zustands einen neuen React-`key` am Typewriter setzen; damit
wird die Sequenz einschließlich Children neu gemountet. Ein Zustandswechsel
ohne neuen Key ist nicht unterstützt und wird ausdrücklich als Fehler gemeldet.
Innerhalb eines editierbaren Vorfahren setzt die Anwendung `contentEditable`
am Typewriter-Root ausdrücklich auf den gewünschten Zustand. Der Consumer
verantwortet diese Angabe auch, wenn der Vorfahr später editierbar wird;
Typewriter überwacht den vererbten Zustand nicht laufend.

Ein neuer React-`key` am Typewriter startet eine neue Nachricht. Beim Abbruch
oder Fehler setzt die Anwendung den Stream-Status zurück; die empfangenen
Inhalte werden regulär fertig angezeigt. Ein rein serverseitiger Render und der
erste Render für Hydrierung enthalten keine Children; ohne JavaScript bleiben
sie unsichtbar.

## React-Baum und DOM

Die Umsetzung verarbeitet synchron bereitgestellte Text- und Zahlwerte, Arrays,
andere synchrone Iterable, Fragmente und native React-Elemente. `null`,
`undefined` und boolesche Children
sind entsprechend React nicht sichtbar. Nicht unterstützte Portale oder
Promise-Children lösen einen klaren Fehler aus und dürfen nicht still
verschwinden. Eigene Komponenten sind undurchsichtige Einheiten; ihre interne
Ausgabe wird von Typewriter nicht inspiziert.

Synchrone Iterable müssen für denselben Consumer-Snapshot wiederholt mit
gleichem Inhalt iterierbar sein, auch wenn React einen Render wiederholt.
Ein späterer Snapshot darf andere Inhalte enthalten. Consumer wandeln einmalig
konsumierbare Iteratoren und Generatoren vor der Übergabe in ein Array um.
Direkt erkennbare einmalige Iteratoren werden nicht konsumiert, sondern mit
einem expliziten Fehler abgelehnt. Consumer dürfen übergebene Collections
nicht während eines Renders mutieren.

Native Container bleiben in ihrer semantischen Struktur erhalten. React-Props,
Events, Refs, Typ und Consumer-Keys werden nicht durch die Animation ersetzt.
An einem Wort beteiligte Textfragmente können eigene Inline-Spans erhalten;
Fragmente derselben Wort-Einheit teilen Startzeit und Animation, etwa
`Hel<strong>lo</strong>`. Die semantischen Elemente werden nicht dupliziert.
Weder Text noch Leerzeichen werden zur Animation in einen Parent eingefügt,
dessen Inhaltsmodell das nicht erlaubt.

Interaktive Controls, `contentEditable`, SVG, MathML, Elemente mit
`dangerouslySetInnerHTML`, durch `data-typewriter-atomic="true"` gekennzeichnete
Container und Elemente mit inkompatiblem Inhaltsmodell oder interner Semantik
sind atomar. Eigene React-Komponenten erscheinen als Einheit ohne zusätzliche
Hülle oder Animation. Alle diese Einheiten erscheinen erst an ihrer Position in
der Queue; vor ihrer Freigabe dürfen sie nicht fokussierbar oder für
Screenreader zugänglich sein. Bei `instant` oder Reduced Motion erscheinen
empfangene Einheiten sofort.

Die Traversierung verwendet eine explizite Positivliste nativer HTML-Elemente;
alle nicht ausdrücklich freigegebenen oder unbekannten Elemente bleiben
atomar. Es gilt folgende Liste:

- Strukturelle Container: `article`, `aside`, `main`, `nav`, `section`,
  `header`, `footer`, `address`, `div`, `blockquote`, `figure`, `figcaption`,
  `p`, `h1`–`h6`, `ul`, `ol`, `li`, `dl`, `dt`, `dd`, `table`, `caption`,
  `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`, `form`, `fieldset`, `legend`,
  `pre` und `label`.
- Inline-Textcontainer: `span`, `strong`, `b`, `em`, `i`, `u`, `s`, `small`,
  `mark`, `sub`, `sup`, `code`, `kbd`, `samp`, `var`, `q`, `cite`, `abbr`,
  `data`, `time`, `bdi` und `bdo`.
- Interaktive Elemente haben Vorrang vor der Liste; etwa Links, Buttons,
  Formular-Controls und Elemente mit `contentEditable` bleiben atomar. Eine
  Consumer-Markierung als atomar hat ebenfalls Vorrang. Auch ein durch
  `role`, `tabIndex` oder Event-Handler interaktiv gemachtes Element bleibt
  atomar; die Anwendung verantwortet dessen Semantik und Tastaturbedienung.
  Für die technische Erkennung gilt konservativ: Jedes gesetzte `tabIndex`,
  jeder als Funktion gesetzte React-Event-Handler sowie jede der Rollen
  `button`, `checkbox`, `combobox`, `gridcell`, `link`, `listbox`, `menuitem`,
  `menuitemcheckbox`, `menuitemradio`, `option`, `radio`, `scrollbar`,
  `searchbox`, `slider`, `spinbutton`, `switch`, `tab`, `textbox` und
  `treeitem` machen den Knoten atomar. Auch reine Beobachtungs-Handler können
  dadurch einen Knoten atomar machen; Consumer können sie bei Bedarf an einen
  geeigneten äußeren Container verlagern. Dies erzeugt keine neue Semantik.
- In strukturellen Elementen mit eingeschränktem Inhaltsmodell, etwa `ul`,
  `table`, `tbody` und `tr`, werden keine zusätzlichen Text-Spans zwischen
  die vorgeschriebenen Kinder eingefügt. Die Anwendung verantwortet gültiges
  HTML; Typewriter korrigiert keine ungültige Consumer-Struktur.

Direkter Text im Typewriter-Root und in den übrigen freigegebenen
Textcontainern wird wie Text in `p` behandelt. Für `ul`, `ol`, `dl`, `table`,
`thead`, `tbody`, `tfoot` und `tr` bleiben direkte Whitespace-Textknoten als
unveränderter Text im jeweiligen Parent erhalten; sie erhalten keinen Span,
keinen Takt und keine Animation. Direkter Text mit Nicht-Whitespace in diesen
eingeschränkten Parents ist ungültiger Consumer-Inhalt und führt zu einem
ausdrücklichen Fehler. Der gleiche Fehlervertrag gilt für ungültige direkte
Textknoten in `select`- und `optgroup`-Strukturen, sofern sie nicht bereits
durch eine atomare Grenze abgedeckt sind. Whitespace bedeutet hier
HTML-ASCII-Whitespace: Tab, Zeilenvorschub, Form Feed, Wagenrücklauf und
Leerzeichen; etwa `&nbsp;` zählt nicht dazu. Die Einschränkung gilt auch innerhalb von Fragmenten.

`br` und `hr` sind atomare Einheiten und belegen in Inhaltsreihenfolge jeweils
einen 40-ms-Schritt.

Interaktive native Controls sind während der Opacity-Einblendung weder per
Tastatur fokussierbar noch für Screenreader zugänglich; beides beginnt nach
Ende der Einblendung. Bei sofortiger Darstellung sind sie unmittelbar zugänglich.
Bereits sichtbare Controls bleiben bei einem Neustart davon ausgenommen.
Ein vom Consumer vorgegebenes `inert`, `hidden`, `disabled` oder
`aria-hidden` darf Typewriter dabei nicht entfernen oder aufheben. Das gilt
auch nach Abbruch, Überspringen und einem Wechsel zu Reduced Motion.

Ein atomarer nativer Knoten erhält keine zusätzliche Hülle, die seine Platzierung
ungültig macht. Falls die Opacity an dem Element nicht wirksam ist, erscheint es
ohne Animation. Consumer vermeiden konkurrierende Opacity-Regeln, insbesondere
`!important` und eigene Opacity-Animationen. Es erfolgt keine fortlaufende
Abfrage berechneter Layouts.

### Identität und Updates

Die Reihenfolge der ursprünglichen Children und die Reconciliation-Grenzen ihrer
Parents bleiben erhalten; temporäre Queue-Einträge dürfen keine bereits
eingeblendeten Controls ummounten. Mit unverändertem React-Typ, Key und Parent
und bei unkeyed Children unveränderter Position bleibt der React-State erhalten.
Entfernt oder ersetzt die Anwendung ein Child oder verschiebt sie es in einen
anderen Parent, gelten normale React-Regeln. Bei Änderungen eines bereits
angezeigten Textes startet die Textsequenz neu; bereits sichtbare Controls
bleiben jedoch sichtbar und bedienbar und behalten bei stabiler Identität
Zustand und Fokus. Strukturelle Änderungen an bereits sichtbarem Text, etwa
ein Wechsel von `<strong>` zu `<em>`, starten die Textsequenz ebenfalls neu;
Controls mit stabiler React-Identität bleiben erhalten.
Kann alter und neuer Text wegen einer Strukturänderung nicht eindeutig
zugeordnet werden, startet ebenfalls die Textsequenz neu; erkennbare Controls
mit stabiler React-Identität bleiben erhalten.

Technischer Zuordnungsvorschlag: Ein Textrun wird in Dokumentreihenfolge aus
Textfragmenten unter zusammenhängenden Inline-Containern gebildet; Grenzen zu
Block- und atomaren Elementen schließen ihn ab. Jedes Fragment erhält einen
Strukturpfad aus den React-Identitäten seiner Vorfahren und seiner Textposition.
Für unveränderte Pfade wird der bisher freigegebene Text als Prefix geprüft.
Ein Append an den letzten passenden Textpfad beziehungsweise danach erhält
neue Queue-Einträge; eine Änderung sichtbarer Zeichen oder ihres Strukturpfads
startet die Textsequenz neu. Ausschließlich ausstehende Zeichen dürfen ersetzt
werden, ohne sichtbaren Text neu zu starten. Props und Events unveränderter
Control-Identitäten werden unmittelbar aktualisiert. Der Vergleich darf weder
unfreigegebene veraltete Queue-Einträge nachträglich rendern noch Refs oder
Schlüssel der Consumer-Elemente austauschen.

#### Strukturpfade und Queue-Zuordnung

Für die Implementierung gelten folgende konkrete Regeln:

1. Arrays, andere synchrone Iterable und Fragmente werden rekursiv in ihrer ursprünglichen Struktur
   traversiert, nicht als neue DOM-Container gerendert. Ihre jeweiligen
   React-Reconciliation-Grenzen bleiben erhalten. Keys gelten nur im
   jeweiligen Parent; gleiche Keys in verschiedenen Parents sind unabhängig.
   Ein unkeyed Child wird anhand seiner Position innerhalb seiner eigenen
   Geschwisterliste zugeordnet, `null` und boolesche Werte belegen dort ihre
   jeweilige Position. Der Parent-Pfad ist Teil der Identität.
2. Der Pfad eines nativen Elements enthält dessen Typ und seinen lokalen
   Consumer-Key oder unkeyed Index. Fragmente und Arrays bewahren ihre
   Gruppierungsgrenzen. Textfragmente erhalten einen Pfad einschließlich
   Parent, Position und Texttyp; aneinandergrenzende Textfragmente bleiben in
   ihrer Ursprungsstruktur. Wird ein unkeyed Child davor eingefügt oder
   entfernt, folgt die Zuordnung Reacts Positionsregeln; Typewriter verspricht
   keine darüber hinausgehende Identität. Consumer verwenden stabile Keys,
   wenn Einfügungen oder Umordnungen State erhalten sollen.
3. Ein Textrun verbindet zusammenhängende Textfragmente über freigegebene
   Inline-Elemente hinweg, auch nach deren schließendem Element. Er endet an
   strukturellen Containern, atomaren Elementen und am Ende des umfassenden
   strukturellen Containers. Fragmente, Arrays und Iterable
   sind keine eigenständige sichtbare Wort- oder Queue-Grenze. Eine Wort-Einheit
   speichert ihre Fragmente als Quellpfad und UTF-16-Bereich; alle Fragmente
   starten gemeinsam. Atomare Einheiten besitzen ihren Elementpfad und eine
   Queue-Position, sie werden intern nicht segmentiert.
4. Bei einem neuen Snapshot werden die Quellpfade der freigegebenen Textbereiche
   und die tatsächlich sichtbare Zeichenfolge mit dem neuen Snapshot verglichen.
   Ein unveränderter sichtbarer Prefix mit ausschließlich am Ende des Runs
   angehängtem Text behält seinen Freigabestand; nur der noch nicht sichtbare
   Rest wird neu segmentiert und eingereiht. Einfügen, Entfernen oder Umordnen
   ausschließlich hinter der freigegebenen Grenze ersetzt die dort
   ausstehenden Einheiten. Eine Änderung oder Entfernung sichtbaren Textes
   beziehungsweise seines Strukturpfads, oder eine mehrdeutige Zuordnung,
   startet die Textsequenz neu.
5. Bei jedem Snapshot werden ausstehende Einheiten aus der neuesten Fassung
   abgeleitet; Timer und Animationen alter Sequenzgenerationen dürfen keine
   veralteten Inhalte mehr freigeben. Bereits sichtbare atomare Controls und
   deren Vorfahren bleiben bei stabiler React-Identität bestehen. Reine
   Prop-/Event-Updates an ihnen gelten sofort; das Entfernen oder Ersetzen
   durch die Anwendung folgt React selbst.
6. Ein geschützter Bereich ist ein natives `label`, ein natives Element mit
   `id` oder der Root mit `id`. Sind solche Bereiche verschachtelt, zählt ein
   freigegebenes Wort einmal innerhalb jedes seiner geschützten Vorfahren.
   Jeder eindeutig zugeordnete Bereich behält maximal seine vorherige Anzahl
   freigegebener Worteinheiten. Ein sichtbarer Bereich mit unklarer Zuordnung
   zeigt seinen neuen Text vollständig sofort. Gerät dies mit der bisherigen
   Grenze eines geschützten Vorfahren in Konflikt, hat die vollständige Ausgabe
   des inneren Bereichs Vorrang; sein Text bleibt dabei einmalig im DOM.
   Änderungen von `id`, `htmlFor` oder `aria-labelledby` werden wie andere
   native Props sofort durchgereicht. Die Anwendung verantwortet, dass sie
   hierbei zu jedem Zeitpunkt einen vollständigen zugänglichen Namen liefert.

Die Strukturpfade sind private Identitäten der Typewriter-Verarbeitung; sie
ersetzen keine Consumer-Keys, werden nicht als zusätzliche DOM-IDs ausgegeben
und berechtigen nicht zu einem eigenen Remount der Consumer-Elemente. Eine
übergebene eigene React-Komponente wird vor ihrer Queue-Freigabe nicht
gemountet; danach bleibt sie bei stabiler React-Identität gemountet und wird
ohne Wrapper oder Typewriter-Animation direkt gerendert. Ihre interne Ausgabe
oder ihre internen Portale werden nicht untersucht.

Diese Regeln sind ein technischer Vertrag unter TYPEWRITER-024, aber noch kein
Nachweis, dass eine React-18-/19-konforme Implementierung bei allen
Reconciliation- und Accessibility-Grenzfällen existiert.

`label`-Text und Text unter nativen Elementen mit `id`, soweit bereits sichtbar,
werden bei einem Neustart ohne erneute Animation unmittelbar aktualisiert.
Dies schützt auch `aria-labelledby`-Referenzen von außerhalb des Roots, ohne
den DOM fortlaufend zu überwachen oder Text für Screenreader zu duplizieren.
Auch eine `id` auf dem Typewriter-Root fällt unter diese Regel. Noch nicht
sichtbare Inhalte bleiben bis zu ihrer regulären Freigabe zurückgehalten.
Bei einem teilweise sichtbaren Label werden nur die bereits sichtbaren Teile
sofort aktualisiert; die übrigen erscheinen weiterhin in Queue-Reihenfolge.
Nach einer vollständigen Umformulierung entspricht der sofort sichtbare Anteil
so vielen vollständigen neuen Wörtern, wie zuvor in diesem Label oder Element
mit `id` sichtbar waren; den restlichen Text gibt die Queue regulär frei. Gibt
es weniger neue Wörter, erscheinen alle neuen Wörter sofort. Für Texte ohne
Wörter zählt eine zuvor sichtbare reine Symbol- oder Satzzeichenfolge als eine
Einheit; eine neue reine Symbol- oder Satzzeichenfolge zählt ebenfalls als eine
Einheit. Sie wird sofort angezeigt, wenn mindestens eine Einheit zuvor sichtbar
war.
Die Anwendung muss jedes Control schon bei seinem ersten Einblenden vollständig
benennen. Wenn ein teilweise sichtbares oder geändertes Label dies nicht
sicherstellt, gibt sie einen unabhängigen Namen, beispielsweise `aria-label`,
vor. Besteht `aria-labelledby`, hat dieses bei der Namensberechnung Vorrang;
die Anwendung muss dann sicherstellen, dass dessen Referenzen den vollständigen
Namen liefern, statt sich allein auf `aria-label` zu verlassen.
Kann ein zuvor sichtbarer geschützter Textbereich nach einer Strukturänderung
nicht eindeutig zugeordnet werden, erscheint sein neuer Text ausnahmsweise
vollständig sofort, damit ein Accessible Name nicht verloren geht.

## Segmentierung und Reihenfolge

`Intl.Segmenter` mit Wortgranularität und expliziter Locale bestimmt
`isWordLike`-Segmente. Ein nicht unterstütztes Segmentierungs-API oder eine
ungültige beziehungsweise nicht unterstützte Locale führt zu einem expliziten
Fehler. Locale-Unterstützung ist über `Intl.Segmenter.supportedLocalesOf` zu
prüfen; die Komponente darf nicht stillschweigend die System-Locale verwenden.
Unicode und Whitespace bleiben unverändert. Angrenzende Textfragmente
können über Inline-Grenzen hinweg zu einem Wort gehören; Block- und atomare
Grenzen beenden den Zusammenhang.

Beim Streamen sollen durch Chunk-Grenzen unvollständige Zeichenfolgen, etwa
Emoji-Sequenzen oder kombinierte Akzente, nicht absichtlich aufgeteilt werden.
Am Stream-Ende wird der empfangene Inhalt angezeigt. Da spätere Unicode-Zeichen
eine schon sichtbare Graphemfolge erweitern können, kann Vollständigkeit vor
dem Stream-Ende nicht garantiert werden. Als technische Regel segmentiert
Typewriter den noch nicht freigegebenen Text zusätzlich mit
`Intl.Segmenter(locale, { granularity: 'grapheme' })`; das letzte Graphem bleibt
bei aktivem Stream zusammen mit dem letzten potenziell unvollständigen
Wortsegment zurückgehalten. Ein isoliertes führendes UTF-16-Surrogat wartet
bei aktivem Stream auf eine mögliche Fortsetzung. Erweitert späterer Text ein
bereits sichtbares Graphem, wird die Erweiterung ohne erneute Wortanimation
direkt an dessen ursprünglicher Textposition ausgegeben; sichtbare Zeichen
werden nicht entfernt. Am Stream-Ende wird auch ein verbleibendes einzelnes
Surrogat unverändert weitergereicht. Die Browserdarstellung eines isolierten
Surrogats ist plattformabhängig. `instant` und Reduced Motion geben empfangenen
Text entsprechend TYPEWRITER-016 und -043 sofort aus.

Die Zuordnung erfolgt über UTF-16-Intervalle im gemeinsamen Textlauf.
Das Graphem an der bisherigen Grenze wird mit neuem Kontext geprüft.
Erweiterungen erscheinen in ihren jeweiligen ursprünglichen Containern ohne
neuen Takt. Das erhält auch bei beendeter Animation Zeichenfolge und Markup.
Die Schriftform über Elementgrenzen bleibt browserabhängig. Typewriter
verschiebt keine Codeeinheiten zwischen Elementen, auch nicht zur Reparatur
von bereits im Quell-Markup getrennten Surrogathälften (TYPEWRITER-018, -078).

Ein noch potenziell unvollständiges letztes Segment bleibt bei aktivem Stream
bis zur folgenden Wort- beziehungsweise Elementgrenze oder zum Stream-Ende
zurückgehalten. Besteht eine Texteinheit nur aus Symbolen oder Satzzeichen,
erscheint sie als eine Einheit und wartet bei aktivem Stream ebenfalls auf
eine Wort-/Elementgrenze oder das Stream-Ende. Zusätzlicher Kontext ändert nie
die bereits sichtbaren Zeichen; noch ausstehender Text wird neu segmentiert.
Trifft ein Satzzeichen nach einem bereits sichtbaren Wort ein, erscheint es
sofort an diesem Wort, ohne zusätzlichen Animationstakt.
Leerzeichen und Satzzeichen zwischen zwei noch ausstehenden Wörtern werden mit
dem vorangehenden Wort freigegeben; führende Zeichen erscheinen mit dem ersten
Wort. Am Ende eines Textlaufs gehören sie zum letzten Wort. Trifft ein solches
Zeichen nach Freigabe des zugehörigen Wortes ein, erscheint es unverzüglich
ohne weiteren Queue-Schritt. Kein Unicode-Zeichen wird umgeordnet oder entfernt.

Jedes Wort und jedes atomare Element belegt einen
`--motion-stagger`-Schritt; die Einblendung nutzt nur `opacity`, mit
`--dur-short` und `--ease-enter`. Eigene Komponenten erscheinen ohne Animation
an der zugehörigen Queue-Position. `instant` und Reduced Motion geben
empfangene Inhalte einschließlich Teilwörtern sofort frei; beim Wechsel
dorthin wird die Queue sofort geleert. Nach Deaktivierung animieren nur neu
eintreffende Inhalte. Entfernte ausstehende Inhalte erscheinen nicht später;
beim Unmount werden Timer und Listener aufgeräumt.

Vor der ersten Queue-Einheit erscheint nichts aus der Queue; der erste Schritt
beginnt unmittelbar nach Mount beziehungsweise nach Eintreffen einer
freigegebenen Einheit. Solange weitere Einheiten bereitstehen, beginnt jeweils
nach `--motion-stagger` die nächste. Eine leere Queue erzeugt keinen Timer;
bei erneut eintreffenden freigegebenen Einheiten beginnt der nächste Schritt
unmittelbar, frühestens jedoch nach Ablauf des Abstands zum vorigen Schritt.
Eine begonnene Animation läuft über `--dur-short`, unabhängig vom Beginn der
nachfolgenden Einheit. Bei `instant`, Reduced Motion oder editierbarem Root
entfällt der Takt; noch laufende Typewriter-Animationen werden beendet.

Ändert sich die Locale innerhalb einer Sequenz, werden noch nicht freigegebene
Textbereiche mit der neuen Locale neu segmentiert; bereits sichtbarer Text und
sichtbare Controls bleiben erhalten. Bereits gestartete Animationen laufen zu
Ende. Eine ungültige oder nicht unterstützte neue Locale führt zu einem
expliziten Fehler. Consumer-Änderungen an einem `contentEditable`-Bereich
bleiben ausschließlich React-Verantwortung; Typewriter transformiert ihn
nicht intern.

### Konkrete Annahme- und Prüfbeispiele

Die Zeiten gelten bei den derzeitigen Tokenwerten und ruhender Testuhr; Tests
lesen die verwendeten Tokens und prüfen zusätzlich die Abstände:

| Eingabe / Änderung | Erforderliches Ergebnis |
| --- | --- |
| Vollständig: `Hallo Welt` | `Hallo` beginnt nach Mount, `Welt` 40 ms später; beide Wortanimationen dauern 220 ms. Das Leerzeichen bleibt erhalten und gehört zur ersten Einheit. |
| Stream: `Hal` → `Hallo` → `Hallo ` | Die ersten beiden Snapshots geben kein Wort frei; nach dem Leerzeichen beginnt `Hallo`. |
| Stream-Ende bei `Hallo` ohne Leerzeichen | Mit `isStreaming=false` wird das letzte Wort in die Queue aufgenommen, nicht verworfen. |
| Stream: `Hallo ` → `Hallo !` nach Freigabe von `Hallo` | Das Ausrufezeichen erscheint ohne zusätzlichen Queue-Schritt; bestehender Text wird nicht erneut animiert. |
| `Hel<strong>lo</strong> Welt` | Beide Fragmente von `Hello` teilen Startzeit und Dauer. Genau ein `strong` bleibt im DOM; `Welt` folgt nach einem Schritt. |
| `[<p key="a">Eins</p>, <p key="b">Zwei</p>]` wird umgekehrt | Sichtbarer Text startet bei struktureller Umordnung neu. Stabile keyed Controls unter denselben jeweiligen Parents behalten ihre React-Identität; keine Queue-Einheit des alten Snapshots erscheint später. |
| `<label htmlFor="x">Vorname</label><input id="x" />`; nach Freigabe fokussieren und Label ändern | Derselbe Input und Ref bleiben bestehen; Fokus, Eingabewert und zugänglicher Name bleiben erhalten. Bereits freigegebener Labeltext wird ohne erneute Animation aktualisiert. |
| `<table><tbody><tr><td>Wert</td></tr></tbody></table>` | Die Browser-DOM-Hierarchie bleibt gültig. Spans für Text liegen in `td`, nicht zwischen `table`, `tbody` und `tr`. |
| Natives Control wird bei `t=40 ms` eingeblendet | Bis zum Ende seiner 220-ms-Animation ist es weder über Tab noch programmatisch fokussierbar und fehlt im Accessibility-Tree. Danach gelten Consumer-Props und native Bedienung; ein Consumer-`inert` bleibt erhalten. |
| Umschalten auf `instant` während Rückstau | Bereits empfangener Inhalt einschließlich Teilwort wird ohne künstlichen Takt sichtbar; noch laufende Typewriter-Animationen enden. Zukünftiger Inhalt erscheint während `instant` sofort. |
| `contentEditable` des Roots ändert sich ohne neuen Key | Klarer Fehler; die Anwendung muss einen neuen Key verwenden und das normale React-Remount akzeptieren. |
| Root mit `id`, darin teilweise sichtbares verschachteltes `label` | Sichtbarkeitszähler gelten für beide Bereiche; bei nicht eindeutigem innerem Bereich erscheint dessen neuer Text sofort und nur einmal. Die Anwendung stellt bei unvollständigem Label einen vollständigen Accessible Name sicher. |
| SSR und Hydrierung | Server und erster Client-Render enthalten denselben leeren Root; Children erscheinen erst nach Mount. Ohne JavaScript fehlen sie. |

Die Beispiele sind Abnahmeanforderungen, keine bereits ausgeführten
Typewriter-Tests. Der vollständige Transform, die Strukturpfade und die
Zerlegung bei Strukturänderungen benötigen weiterhin einen Nachweis.

## Historische Evidenz und Grenzen vom 11.12.2026

Der Nutzer bestätigte die Token-Animation als vorläufige Referenz, nachdem die
Bodywork-Startseite am 2026-12-11 HTTP 404 lieferte. Geplante Stories, Tests und
manuelle Prüfungen sind im Klärungsentwurf beschrieben; es gibt noch keine
Typewriter-Stories.

Ein nicht produktiver React-/jsdom-Spike demonstrierte einen gemeinsamen
Reveal-Schritt über `Hel<strong>lo</strong>`, den Erhalt eines fokussierten
kontrollierten Inputs samt Ref bei Label-Updates und native Listen-/Tabellen-
Elternbeziehungen. Der Testbaum wurde von Hand erstellt. Er belegt weder einen
allgemeinen ReactNode-Transform noch tatsächliche Browser-Animation, Queue,
Screenreader-Verhalten oder Layout. Der frühere Spike prüfte zusätzlich leere
SSR-Hydrierung; beide sind keine Release- oder READY-Evidenz.

Ein weiterer nicht produktiver Spike vom 2026-12-11 transformierte tatsächlich
einen bewusst begrenzten React-Baum: Text in `p` und `strong` wurde gemeinsam
segmentiert und abschnittsweise freigegeben; anschließend blieben bei
Append, Label- und Prop-Update das fokussierte kontrollierte Input, sein State
und sein Ref erhalten. Dies lief in jsdom, nicht in einem Browser. Der Spike
unterstützte nur `p`, Text, `strong`, `label` und ein eigenes Input; er enthielt
keine allgemeine Queue, CSS-Animation oder Schutzlogik für beliebige Bäume und
ist deshalb keine allgemeine Umsetzbarkeits- oder Accessibility-Evidenz.

Ein separater Chrome-Spike mit handgeschriebenem DOM prüfte ein fokussiertes
Input nach Änderung des nativen Labels, die Ausblendung eines `inert`-Buttons
aus Chromes Accessibility-Tree und zwei CSS-Animationen für
`Hel<strong>lo</strong>`. Dies ist keine React-Queue- oder Screenreader-Prüfung.
Die verwendete Playwright-Rollensuche erkannte `inert` in diesem Fall nicht
zuverlässig; der Nachweis erfolgte daher über Chromes Accessibility-Tree und
einen Fokusversuch. Für spätere Tests darf eine Rollensuche allein nicht als
Nachweis für `inert` genügen.

## Verbindliche technische Festlegung vom 15.12.2026

Die oben beschriebenen Strukturpfade, Positivliste und Abnahmebeispiele
gelten verbindlich. Entwurfsvermerke zum Nachweis beziehen sich auf den
11.12.2026. Lokale Keys sind von Indizes getrennt kodiert. Ein Textlauf
ordnet seine Wortintervalle über Schnittmengen den Original-Textknoten zu.
Ein durch Strukturwechsel nicht mehr identifizierbarer Schutzbereich wird
über gleiche ID oder Label-Zuordnung wiedergefunden und sofort freigegeben.
Bei fehlender eindeutiger Zuordnung greift TYPEWRITER-071.

Nur neue Snapshots erfordern Traversierung und Segmentierung. Für laufende
Schritte genügen ein Zeitgeber für die nächste Freigabe und das Ende aktiver
Einblendungen. Keine Messung je Wort. CSS übernimmt die Opacity. Temporäres
inert auf nativen atomaren Elementen wird in React 18 als leeres Attribut,
in React 19 als Boolean gesetzt. Nach Ende gilt wieder die Consumer-Prop.
Die Anwendung lädt die Komponentenstyles und Motion-Tokens.
