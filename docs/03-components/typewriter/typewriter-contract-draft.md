# Typewriter – Klärungsentwurf

Historischer Stand vom 2026-12-11 · **NOT READY**. Dieser Entwurf und der
[technische Vertragsentwurf](typewriter-technical-contract.md) sind keine
vollständige Component Specification und geben keine Implementierung frei.

## Angefragter Umfang

Die Komponente erhält ReactNodes als `children` und animiert deren Darstellung
stückweise. Inhalte können auch gestreamt eintreffen. Text soll beispielsweise
wortweise mit einer Opacity-Animation erscheinen, nicht schlicht Zeichen für
Zeichen. Quelle: Nutzeranfrage vom 2026-12-11.

Die Anwendung aktualisiert während des Streamings fortlaufend die vollständigen
`children`. Quelle: Nutzerentscheidung vom 2026-12-11. Weitere Einzelheiten des
Update-Vertrags bleiben offen.

Direkt als Children zugänglicher Text wird wortweise animiert. Eigene
React-Komponenten werden als Ganzes ohne zusätzliche Hülle oder Animation
an ihrer Position in der Inhaltsreihenfolge angezeigt, sobald sie an der Reihe
sind. Quelle: Nutzerentscheidungen vom 2026-12-11; dies präzisiert die
ursprüngliche Anforderung, solche Komponenten als Ganzes einzublenden.
Direkt zugängliche nichttextuelle Children wie Bilder oder Buttons erscheinen in
Inhaltsreihenfolge grundsätzlich als Ganzes mit derselben Opacity-Animation wie
Wörter; Ausnahmen sind in TYPEWRITER-035 und -059 dokumentiert.
Die Anwendung muss konkurrierende Opacity-Regeln vermeiden, insbesondere
`!important` und eigene Opacity-Animationen; andernfalls ist die Einblendung
nicht garantiert. Nach dem Einblenden gilt wieder das Styling des Elements.
Atomare Elemente, bei denen Opacity nicht wirkt, etwa mit `display: contents`,
erscheinen an ihrer Position ohne Animation.
Auch beliebig verschachtelte native Strukturen wie Listen, Tabellen und Formulare
sollen wortweise unterstützt werden. Interaktive Controls bleiben dabei atomar;
der Erhalt gültiger HTML-Struktur ist noch zu spezifizieren.
Ein Wort, das über mehrere Inline-Elemente verteilt ist, wird unter Erhalt der
Auszeichnung als Einheit animiert.
Zusätzliche DOM-Elemente für Text sind zulässig; kritische Layout-Container
bleiben atomar und werden durch die Anwendung ausdrücklich gekennzeichnet.
Ein konkreter Kennzeichnungsvorschlag steht im technischen Vertragsentwurf.

Beim Streaming wird ein nur teilweise eingetroffenes Wort bis zur Wortgrenze
zurückgehalten und dann vollständig animiert. Die Anwendung signalisiert den
aktiven Stream über eine Prop, damit am Stream-Ende auch ein letztes Wort ohne
abschließende Wortgrenze angezeigt werden kann. Ohne Angabe der Prop gelten die
Children als vollständig, also nicht streamend. Ein Prop-Name steht im
technischen Vertragsentwurf.
Quelle: Nutzerentscheidungen vom 2026-12-11.
Auch bei Abbruch oder Fehler beendet die Anwendung den Stream-Status; bereits
empfangene Inhalte einschließlich des letzten Wortes werden regulär fertig
angezeigt. Transport und Fehlerkommunikation verbleiben bei der Anwendung.

Die Anwendung verantwortet Screenreader-Ankündigungen; Typewriter fügt keine
eigene Live-Region hinzu. Empfangene Inhalte werden erst beim Einblenden für
Screenreader zugänglich; interaktive Inhalte sind bis dahin nicht fokussierbar.
Beim Neustart bleibt der Accessible Name bereits sichtbarer Controls auch während
einer Textänderung verfügbar: Bereits sichtbare Label-Texte werden ohne
erneute Animation aktualisiert, nicht für Screenreader dupliziert. Dies gilt
auch für Texte, auf die ein Accessible Name über `aria-labelledby` verweist.
Quelle: Nutzerentscheidungen vom 2026-12-11. Interaktive native Controls werden
erst nach Ende ihrer Einblendung für Tastatur und Screenreader zugänglich. Die
Anwendung stellt sicher, dass jedes Control schon beim
Einblenden einen zugänglichen Namen hat, etwa durch ein bereits sichtbares
Label oder `aria-label`.

Die Anwendung gibt eine Locale für die sprachabhängige Wortsegmentierung vor.
Ist die locale-sensitive Segmentierung in der Laufzeitumgebung nicht verfügbar,
wird ein klarer Fehler ausgegeben statt ungenau zu segmentieren. Quelle:
Nutzerentscheidungen vom 2026-12-11. Der konkrete Segmentierungsvertrag bleibt offen.
Bei Sprachen ohne Leerzeichen wird das letzte Segment bis zum nächsten Segment
oder Stream-Ende zurückgehalten. Verändert zusätzliche Eingabe die mögliche
Segmentierung bereits eingeblendeter Zeichen, bleiben diese stabil; nur der
noch nicht angezeigte Text wird neu segmentiert.

Typewriter verwendet einen `div` als äußeres Element und reicht kompatible
native `div`-Props und den Ref weiter. Quelle: Nutzerentscheidung vom 2026-12-11.
Unterstützt werden zunächst synchron gerenderte Children ohne React-Portale
oder nicht aufgelöste Promise-Children.
Native Elemente, deren Inhalt nicht als React-Children vorliegt, etwa mit
`dangerouslySetInnerHTML`, werden als Ganzes eingeblendet.
SVG- und MathML-Elemente werden ebenfalls als Ganzes eingeblendet.
HTML-Elemente, die keine Text-Wrapper erlauben, etwa `title`, `textarea` oder
`option`, werden zum Erhalt ihres HTML-Vertrags atomar behandelt.
Dies gilt allgemein für HTML-Elemente, deren Inhaltsmodell oder interne
Semantik zusätzliche Text-Wrapper nicht zulässt: HTML-Semantik hat Vorrang vor
wortweiser Animation.
`contentEditable`-Bereiche werden atomar behandelt; Typewriter verändert nach
dem Einblenden deren Inneres nicht.
Technische Details wie Prop-Namen, DOM-Aufbau, Segmentierung und Queue-Verwaltung
dürfen innerhalb der bestätigten Anforderungen selbst spezifiziert werden.
Produkt- und Designänderungen benötigen weiterhin gesonderte Klärung. Quelle:
Nutzerentscheidung vom 2026-12-11.

## Technischer Vertragsentwurf

Die folgenden innerhalb dieses Rahmens festgelegten Details sind ein Entwurf,
noch keine READY-Freigabe:

- `children: ReactNode` enthält den jeweils vollständigen aktuellen Inhalt.
  `locale: string` ist verpflichtend; `isStreaming?: boolean` ist bei fehlender
  Angabe `false`. `instant?: boolean` ist bei fehlender Angabe `false` und
  realisiert das Überspringen. Kompatible native `div`-Props und der Ref gehen an
  den Root; `children` gehört dem Typewriter-Vertrag.
- Consumer kennzeichnen native Layout-Container mit
  `data-typewriter-atomic="true"` als atomar. Der Marker bleibt am nativen
  Element erhalten; Typewriter untersucht keine berechneten CSS-Layouts. Die
  Anwendung muss auch bei dynamischen Styles die Markierung korrekt setzen.
- `Intl.Segmenter` mit Wortgranularität segmentiert Text anhand der expliziten
  Locale. Ungültige oder nicht unterstützte Locales und fehlende Segmentierung
  führen zu einem expliziten Fehler. Leerzeichen, Satzzeichen und Unicode-Inhalt
  dürfen nicht verloren gehen oder normalisiert werden. Das letzte potenziell
  unvollständige Segment bleibt bei aktivem Stream bis zu einer nachfolgenden
  Segmentgrenze oder Stream-Ende zurückgehalten. Segmente können sich über
  unmittelbar benachbarte Inline-Textknoten erstrecken; Block- und atomare
  Grenzen unterbrechen diesen Zusammenhang. Eine nachträgliche Änderung der
  Segmentierung durch zusätzlichen Kontext animiert bereits eingeblendete
  Zeichen nicht erneut.
- Für die Text-Queue zählen `isWordLike`-Segmente als Wörter; Satzzeichen,
  Symbole und Leerzeichen werden in ihrer ursprünglichen Reihenfolge erhalten,
  nicht als eigenständige Wörter mit zusätzlichem Takt interpretiert und
  gemeinsam mit einer benachbarten Texteinheit ausgegeben. Die konkrete
  Zuordnung an Grenzen zu atomaren Elementen benötigt noch eine eindeutige
  Regel. Inhalte ohne Wörter, etwa `✨🎉` oder nur Satzzeichen, werden als
  eine Texteinheit in der normalen Reihenfolge eingeblendet. Bei aktivem Stream
  wartet diese Einheit bis zur folgenden Wort- oder Elementgrenze oder bis zum
  Stream-Ende. Trifft ein Satzzeichen nach einem bereits sichtbaren Wort ein,
  erscheint es sofort an diesem Wort, ohne zusätzlichen Animationstakt.
- Die Queue bewahrt die Inhaltsreihenfolge. Jede freigegebene Wort- oder atomare
  Einheit belegt einen `--motion-stagger`-Schritt; opacity blendet mit
  `--dur-short` und `--ease-enter` von 0 auf 1. Eigene Komponenten erscheinen
  an ihrer Stelle ohne Animation. Nicht mehr vorhandene ausstehende Inhalte
  dürfen nicht nachträglich erscheinen. Unmount entfernt alle Timer und Listener.
- `instant` oder Reduced Motion zeigt empfangene Inhalte einschließlich eines
  unvollständigen letzten Wortes sofort. Beim Wechsel in einen dieser Zustände
  wird die ausstehende Queue sofort angezeigt. Nach Deaktivierung werden nur
  neu eintreffende Inhalte wieder regulär animiert.
- Beim serverseitigen Rendering und beim ersten Client-Render werden die
  Children zunächst nicht ausgegeben. Nach dem Mount beginnt die Darstellung
  nach den regulären Regeln; bei Reduced Motion oder `instant` erscheinen sie
  sofort. Das vermeidet unterschiedliche Anfangsstände bei der Hydrierung.
- Die Komponente fügt weder Live-Region noch Fokusbewegung hinzu. Noch nicht
  eingeblendete Controls dürfen nicht fokussierbar sein. Sichtbare Controls
  behalten bei einem textbedingten Neustart Zustand, Fokus und zugänglichen
  Namen, sofern React ihre Identität erhält: gleicher Typ, Key und Parent und
  bei fehlendem Key eine stabile Position. Bei Entfernung, Ersetzung oder
  Verschiebung in einen anderen Parent gelten die normalen React-Regeln. Der
  Consumer verantwortet einen ab Einblenden verfügbaren Accessible Name.
- Für aktualisierte Textknoten wird bereits angezeigter Text mit dem neuen Text
  auf unveränderten Prefix verglichen: Reines Anhängen ergänzt die Queue,
  Änderungen oder Entfernung angezeigter Zeichen starten die Textsequenz neu.
  Änderungen noch nicht angezeigter Zeichen ersetzen ausschließlich den
  ausstehenden Teil. Nichttextuelle Prop-Updates sichtbarer nativer Controls und
  eigener Komponenten werden unverzüglich durchgereicht. Strukturelle Änderungen
  an sichtbarem Text oder eine nicht eindeutige Textzuordnung starten die
  Textsequenz neu; erkennbare Controls mit stabiler React-Identität bleiben
  erhalten. Das konkrete Zuordnungsverfahren bei geänderter Baumstruktur ist
  noch nicht ausreichend spezifiziert.
- Sichtbare Controls und ihre nativen Vorfahren dürfen beim textbedingten
  Neustart nicht von Typewriter umgemountet, versteckt oder mit `aria-hidden`
  versehen werden. Bereits sichtbare Label-Texte und für einen Accessible Name
  über `aria-labelledby` referenzierte Texte werden sofort und ohne erneute
  Animation aktualisiert; ihr Text wird nicht dupliziert. Der zugängliche
  Name bleibt verfügbar. Dazu werden bereits sichtbare Texte unter jedem
  nativen Element mit `id` und unter jedem nativen `label` beim Neustart sofort
  aktualisiert, ohne dynamische DOM-Beobachtung; dies gilt auch für nicht
  referenzierte IDs. Bei teilweise sichtbaren Labels bleiben noch nicht
  sichtbare Teile bis zu ihrer regulären Queue-Freigabe zurückgehalten.
  Soweit dadurch kein vollständiger Name sichergestellt ist, stellt die
  Anwendung einen unabhängigen Namen, beispielsweise `aria-label`, bereit.
  Atomare Inhalte werden nicht intern verändert.
  Der konkrete DOM-/Accessibility-Mechanismus für diese Anforderungen ist
  noch zu prüfen.

Die konkrete DOM-Konstruktion und die robuste Änderungserkennung für beliebig
verschachtelte Children müssen diesen Vertrag noch nachweislich erfüllen.

## Updates und Darstellung

Ersetzt die Anwendung bereits angezeigte Inhalte, beginnt für die neuen Inhalte
eine neue Animation von Anfang an. Quelle: Nutzerentscheidung vom 2026-12-11.
Bei einer neuen Nachricht setzt die Anwendung einen neuen React-`key`, damit auch
Nachrichten mit gleichem Anfang als neue Sequenz erkannt werden. Innerhalb
derselben Nachricht startet die Sequenz neu, wenn bereits angezeigter Text
geändert oder entfernt wird; reine Prop- und Control-Updates werden sofort
übernommen. Die Unterscheidung bei komplexen ReactNodes ist noch zu spezifizieren.
Auch bei schnellem Stream werden alle Wörter in Reihenfolge mit dem festen
40-ms-Takt abgearbeitet.
Änderungen an bereits sichtbaren interaktiven Children werden sofort übernommen,
ohne deren bestehenden Elementzustand zurückzusetzen.
Auch beim Neustart aufgrund geänderten Textes behalten bereits sichtbare Controls
ihren React-Zustand und Fokus und bleiben sichtbar und bedienbar, auch wenn
davorliegender Text erneut animiert wird. Quelle: Nutzerentscheidungen vom
2026-12-11. Der Accessible Name eines sichtbaren Controls bleibt dabei
durchgehend verfügbar; bereits sichtbarer Label-Text wird ohne erneute
Animation aktualisiert.
Dies gilt bei stabiler React-Identität; bei Entfernung, Ersetzung oder
Verschiebung in einen anderen Parent gelten die normalen React-Regeln.

Bei Reduced Motion erscheinen empfangene Inhalte sofort, auch unvollständige
Wörter, ohne Animation und ohne künstlichen Takt. Quelle: Nutzerentscheidung
vom 2026-12-11.

Die Anwendung erhält eine Prop, mit der sie die Animation sofort abschließen
kann, und stellt bei Bedarf eine zugängliche Aktion zum Überspringen bereit.
Solange die Prop aktiv bleibt, erscheinen auch später empfangene Inhalte sofort
und ohne Animation, einschließlich unvollständiger Wörter.

Beim serverseitigen Rendering werden anfängliche Inhalte zunächst nicht
ausgegeben; die Anzeige beginnt nach dem Mount. Dies ersetzt die zuvor
besprochene sofortige serverseitige Ausgabe. Quelle: Nutzerentscheidung vom
2026-12-11. Typewriter setzt JavaScript voraus: Ohne JavaScript fehlen seine
Children in der HTML-Antwort und bleiben unsichtbar.

## Geplante Abnahme

| Bereich | Prüffälle |
| --- | --- |
| Text und Sprache | Wortweise Reihenfolge und 40-ms-Takt; Leerzeichen, Satzzeichen und Unicode bleiben erhalten; nur aus Symbolen bestehender Text; Wort über Inline-Grenzen; locale-sensitive Segmentierung mit und ohne Leerzeichen; veränderte Segmentierung durch spätere Eingabe; ungültige Locale beziehungsweise fehlendes `Intl.Segmenter`. |
| Stream | Teilwort über mehrere Updates; letztes Wort bei Ende, Abbruch und Fehler; schneller Stream mit Rückstau; ausstehende Inhalte bei Entfernung oder Unmount; keine Wiederholung bereits sichtbarer Wörter bei Append; leere Queue und erneutes Eintreffen. |
| React und HTML | Listen, Tabellen und Formulare mit gültiger Struktur; atomare Controls, `contentEditable`, SVG, MathML und gekennzeichnete Layout-Container; eigene Komponenten ohne Wrapper; direkt übergebene Portale und Promises melden Fehler; stabile Keys, Refs und Zustand bei Updates unter React 18 und 19. |
| Änderungen | Änderung sichtbaren Textes startet die Sequenz neu; Änderung ausstehender Zeichen ersetzt nur die Queue; bereits sichtbare Controls behalten bei stabiler Identität Zustand, Fokus und Accessible Name; neue Nachricht mit geändertem React-Key startet unabhängig. |
| Motion und Accessibility | `instant`, Reduced Motion und deren Umschalten während der Queue; keine eigene Live-Region; Controls erst nach Ende ihrer Einblendung fokussierbar und für Screenreader zugänglich; Consumer-`inert`, `hidden`, `disabled` und `aria-hidden` bleiben erhalten; semantische Prüfung und manuelle Keyboard-/Screenreader-Prüfung. |
| Rendering und Integration | SSR und erster Client-Render ohne Children; Hydrierung ohne Mismatch, nach Mount vollständige Darstellung nach Stream- und Motion-Regeln; dynamische Styles mit expliziter Atomar-Markierung; Zoom, Reflow und lokalisierte lange Texte. |

Die Anwendung muss eine zugängliche Möglichkeit zum Überspringen bereitstellen,
wenn dies für ihre konkrete Verwendung und WCAG 2.2 AA erforderlich ist.
Eine Storybook-Abdeckung für statischen und gestreamten Inhalt, verschachteltes
HTML, Überspringen und Reduced Motion ist zu erstellen; diese Evidenz liegt
noch nicht vor.

### Verbindlicher Vorab-Plan für Storybook und Tests

TYPEWRITER-055 erlaubt diesen Plan als Vorab-Evidenz, sobald die technische
Specification vollständig ist. Geplant sind folgende Stories:

- **Static:** vollständiger Text mit Inline-Auszeichnung und Satzzeichen; die
  40-ms-Reihenfolge und die 220-ms-Opacity werden im Browser überprüft.
- **Streaming:** wiederholtes Ersetzen der vollständigen `children`, darunter
  ein über Updates geteiltes Wort und das letzte Wort ohne Schlussleerzeichen;
  Stream-Ende gibt dieses frei.
- **Composition:** Liste, Tabelle und Formular mit atomaren Controls, ein
  markierter Layout-Container und eine eigene React-Komponente. Die Story
  demonstriert gültige Platzierung, Reihenfolge und unveränderte Control-Props.
- **SkipAndReducedMotion:** Überspringen während eines Rückstaus und spätere
  Updates; gesondert aktiviertes Reduced Motion und ein Wechsel während der
  Animation. Alle empfangenen Inhalte werden dann sofort angezeigt.
- **UpdatesAndFocus:** ein fokussiertes Control mit `label` und lokalem State;
  Textänderung startet die Sequenz neu, ohne Fokus, State oder zugänglichen
  Namen des Controls zu verlieren. Der sichtbare Label-Text wird sofort und
  ohne erneute Animation aktualisiert. Die Story zeigt auch einen neuen React-Key.

Automatisierte Unit-Prüfungen decken den Queue-Takt mit kontrollierter Zeit,
Locale- und Fehlerfälle, Segmente über Inline-Grenzen, Teilwörter,
Symbolsequenzen, Updates, Abbruch, Unmount und Zustandsübergänge ab.
Integrationstests prüfen SSR und Hydrierung, DOM-Semantik, Refs, Fokus,
Control-State und Accessible Names. Browserprüfungen decken die tatsächlichen
Opacity-Animationen und Reduced Motion ab. Zusätzlich sind manuelle Prüfungen
von Tastatur, Screenreader, Zoom/Reflow, Layout und längeren lokalisierten Texten
erforderlich. Die Stories und Prüfungen sind geplant, nicht ausgeführt.
`inert` ist im Browser zusätzlich über den Accessibility-Tree und
Fokusversuche zu prüfen; eine Rollenabfrage allein genügt nicht.

### Technischer Spike vom 2026-12-11

Ein ausdrücklich nicht produktiver Spike mit React und jsdom hat drei isolierte
Beispiele geprüft: Ein kontrollierter Input behält bei einem Update eines
benachbarten Labels DOM-Identität, Fokus, Wert und Accessible Name; ein aus
`Hel` und `<strong>lo</strong>` zusammengesetzter Text lässt sich durch
`Intl.Segmenter` als Wort segmentieren, ohne das `strong` zu duplizieren; ein
leerer Server-Root lässt sich vor späterem Client-Content hydrieren.

Dies ist **kein Nachweis für eine Typewriter-Implementierung**: Es wurde weder
ein allgemeiner ReactNode-Transform noch das Zusammenspiel aus Queue,
Textanimation, atomaren Children und Label-Neustart implementiert. Auch visuell
versteckter Text, Browser-Animation, native Ref-Weitergabe, dynamisches HTML,
echte Screenreader und der Umgang mit langen Streams wurden nicht nachgewiesen.
Der Spike entscheidet keine öffentliche API und erweitert den Scope nicht.

Ein weiterer nicht produktiver React-/jsdom-Spike überprüfte einen
gemeinsamen simulierten Freigabeschritt für `Hel<strong>lo</strong>`, ein
fokussiertes kontrolliertes Input mit React-Ref nach Label-Änderung sowie eine
`aria-labelledby`-Referenz und exemplarische Listen-/Tabellenstruktur.
Der Baum wurde manuell konstruiert; es gibt keinen allgemeinen Transform,
keine echte Animations-Queue und keine Browser- oder Screenreader-Prüfung.

## Ehemalige Implementierungsblocker (Stand 11.12., siehe Readiness vom 15.12.)

- **TECH REVIEW:** Den Positivlisten- und konkretisierten Strukturpfadvertrag im
  [technischen Vertragsentwurf](typewriter-technical-contract.md) insbesondere
  für Arrays, wiederholbare Iterable, Fragmente, unkeyed Children, Whitespace
  unter eingeschränkten HTML-Parents und verschachtelte geschützte Bereiche
  gegen React 18 und 19 sowie die HTML-Inhaltsmodelle nachweisen.
- **TECH REVIEW:** Umsetzbarkeit der Segmentierung über Inline-Grenzen sowie
  Erhaltung von Leerzeichen und HTML-Semantik in bestätigten Strukturen;
  exakte Grenzen atomarer Container einschließlich des Markers prüfen.
  Insbesondere muss `<p>Hel<strong>lo</strong></p>` als ein Wort animieren,
  ohne `strong` zu duplizieren oder die Textreihenfolge zu ändern. Spätere
  Ergänzungen bereits sichtbarer Grapheme müssen auch über Inline-Grenzen
  hinweg ohne Umordnung oder erneute Wortanimation erhalten bleiben.
- **TECH REVIEW:** Hydrierung sowie Fehlerverhalten für direkt übergebene
  Portale und Promises unter React 18 und 19 spezifizieren und prüfen.
- **TECH REVIEW:** Zugriff während atomarer Einblendungen und bei Unterbrechung
  einschließlich `inert`, Consumer-Props und bereits sichtbarer Controls
  spezifizieren; Reduced Motion, Kontrast, Zoom, Reflow und tatsächliche
  Screenreader-Ausgabe im endgültigen Vertrag prüfen.
- **TECH REVIEW:** Der technische Mechanismus muss den Fall
  `<label htmlFor="x">Name</label><input id="x" />` nach Änderung von `Name`
  abdecken: sichtbaren Label-Text ohne Duplikation oder erneute Animation
  aktualisieren, ohne den fokussierten Input zu remounten oder seinen
  Accessible Name vorübergehend zu entfernen.

## Referenz und Evidenz

Der Abruf der Bodywork-DesignSystem-Startseite am 2026-12-11 lieferte HTTP
404; Typewriter-Zustände und Token-Mapping konnten dort nicht geprüft werden.
Die gemeinsam festgelegte Animation mit vorhandenen Tokens gilt gemäß
Nutzerentscheidung ausdrücklich als vorläufige Designreferenz für Typewriter
anstelle von Bodywork. Es gibt noch keine Typewriter-Stories. Die globale
Motion-Regel und das Component Implementation Readiness Gate gelten unverändert.
Auf Nutzerentscheidung vom 2026-12-11 dienen vorhandene Motion-Tokens als
Basis. Ein einzelnes Wort blendet über `--dur-short` und `--ease-enter` ein;
verfügbare Wörter und atomare Elemente beginnen im Abstand von
`--motion-stagger`, sodass ihre Animationen überlappen.
