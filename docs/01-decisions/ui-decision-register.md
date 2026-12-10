# chayns UI – UI Decision Register

Das UI Decision Register ist die zentrale, kompakte Übersicht konkreter Entscheidungen für `chayns UI`. Es wird während Planung und Entwicklung fortlaufend gepflegt und ergänzt die ausführlichen Dokumente.

## Status values

* **CONFIRMED** – verbindlich entschieden
* **OPEN** – Entscheidung fehlt noch
* **DESIGN REVIEW** – Abstimmung mit Design/UX erforderlich
* **TECH REVIEW** – technische Ausgestaltung offen
* **SUPERSEDED** – durch eine neuere Entscheidung ersetzt; aktuell nicht verwendet

## Architecture

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| ARCH-001 | ARCH | Core UI, Layout und Business sind logisch getrennt. | CONFIRMED | Architecture, Philosophy | |
| ARCH-002 | ARCH | Core enthält sichtbare UI und generische Interaktion, keine chayns-Daten-/Businesslogik. | CONFIRMED | Architecture, AGENTS.md | |
| ARCH-003 | ARCH | Business nutzt sichtbare UI nur aus Core und gegebenenfalls Layout. | CONFIRMED | Architecture, AGENTS.md | |
| ARCH-004 | ARCH | Layout löst wiederverwendbare Grid-, App-, Workspace-, Panel- und Resize-Probleme. | CONFIRMED | Architecture | |
| ARCH-005 | ARCH | Generische UI-Interaktion darf Teil von Core oder Layout sein. | CONFIRMED | Architecture | |
| ARCH-006 | ARCH | Layout-Zustand wird außerhalb der Layout-Komponente persistent gespeichert. | CONFIRMED | Architecture | |
| ARCH-007 | ARCH | Die logische Architektur ist unabhängig von späteren npm-Paketgrenzen. | CONFIRMED | Architecture | |

## Core UI

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| CORE-001 | CORE | Komponenten werden composition-first entwickelt. | CONFIRMED | Philosophy, AGENTS.md | |
| CORE-002 | CORE | Container verantworten Beziehungen und Abstände ihrer Kindkomponenten. | CONFIRMED | Philosophy, AGENTS.md | |
| CORE-003 | CORE | Einzelne Controls kennen keinen Abstand zu benachbarten Controls. | CONFIRMED | Philosophy, AGENTS.md | |
| CORE-004 | CORE | Native Web-Semantik hat Vorrang; ARIA ergänzt nur bei Bedarf. | CONFIRMED | Philosophy, AGENTS.md | |
| CORE-005 | CORE | Native HTML-Props und Standardevents werden soweit möglich durchgereicht. | CONFIRMED | Architecture, AGENTS.md | |
| CORE-006 | CORE | Core darf notwendige lokale UI-Zustände verwalten. | CONFIRMED | Architecture | |
| CORE-007 | CORE | Eine Core-, Layout- oder Business-Komponente darf nicht implementiert werden, solange implementierungsrelevante Interpretationsspielräume oder ungeklärte Anforderungen bestehen. Diese müssen vor der Implementierung explizit geklärt und dokumentiert werden. | CONFIRMED | Planning | Component Development Standard, AI Development Rules, Quality Gates |
| CORE-008 | CORE | Wiederverwendbare Komponenten ermöglichen locale-aware Inhalte und Formate, ohne Locale, Sprache, Region, Währung, Zeitzone, RTL-Verhalten oder Translation-Infrastruktur selbst anzunehmen. Implementierungsrelevante ungeklärte i18n/l10n-Entscheidungen blockieren die Komponente bis zur dokumentierten Klärung. | SUPERSEDED | Planning | Superseded by CORE-009. |
| CORE-009 | CORE | Für allgemeine chayns-Anwendungs-/Produkttexte ist das bestehende zentrale Textstring-System die vorgesehene Translation Infrastructure; chayns UI baut kein paralleles Übersetzungssystem. Core Components bleiben grundsätzlich von Textstring-Details entkoppelt und konsumieren aufgelöste Inhalte. Translation und locale-aware Formatting sind getrennte Verantwortlichkeiten. | CONFIRMED | Planning | Internationalization/Localization Foundation, Component Development Standard, AI Development Rules, Quality Gates |
| CORE-010 | CORE | Jede öffentliche Component und jeder öffentliche Compound Part reicht kompatible Standard-Props des repräsentierten nativen Elements weiter. Eigene Props nehmen ausschließlich präzise dokumentierte Kollisionen für Semantik, State, Beziehungen oder DOM-Placement aus; Native Props dürfen weder stillschweigend verloren gehen noch unbeabsichtigt überschrieben werden. | CONFIRMED | Bodywork component finalization plan | Component Specifications führen eine Prop-Ownership-Map. |
| CORE-011 | CORE | Compound Components werden nur für bestätigte semantische Parent/Child-Beziehungen eingesetzt, die gemeinsame Zustände, Beziehungen oder DOM-Verantwortung benötigen. Visuelle Anatomy allein rechtfertigt keine öffentliche Subcomponent. | CONFIRMED | Bodywork component finalization plan | Parent-/Child-, Context-, DOM-/Ref- und Accessibility-Vertrag je Part dokumentieren. |
| CORE-012 | CORE | Für die Komponentenfinalisierung ist Bodywork die visuelle und konzeptionelle Referenz. Interaktionen, die Bodywork nicht festlegt, folgen der Semantik und dem Standardverhalten des dargestellten nativen HTML-Elements. | CONFIRMED | User decision, 2026-09-17 | Component Specifications dokumentieren jede Bodywork-Abweichung ausdrücklich. |
| CORE-013 | CORE | Die Canonical API verwendet die kleinste eindeutige Composition-Form. `children`, deklarative Props und benannte Slots haben Vorrang; Compound Parts benötigen eine bestätigte semantische Parent/Child-Beziehung mit dokumentiertem DOM-/Ref-/Accessibility-Vertrag. | CONFIRMED | Composition/Compound API rework plan | Jede Component Specification dokumentiert Canonical und Advanced Composition. |
| CORE-014 | CORE | Finite library-owned configuration values additionally expose exported TypeScript enums. Existing literal prop types and runtime lists remain compatible; native/open values remain platform values. Enum names use the plural of the existing value type, with PascalCase members. | CONFIRMED | User instruction 2026-10-06 supersedes the earlier enum policy | For example TabsAppearances.Attached/Underline alongside TabsAppearance and TABS_APPEARANCES; no new visual variants. |
| CORE-015 | CORE | Semantisch bestätigte Parent-/Child-Beziehungen werden als öffentliche Compound APIs beschrieben. Der technische Context-Mechanismus bleibt davon getrennt und muss über OPEN-010 geklärt werden. | CONFIRMED | User decision, 2026-09-21 | Compound Parts, Parent-/Child- und Accessibility-Verträge je Component Specification abschließen. |
| CORE-016 | CORE | Application/Product liefert Locale und Zeitzone. Core Components erhalten aufgelöste Inhalte, verantworten keine eigenen fachlichen Standardtexte und leiten RTL nicht automatisch aus Locale oder Sprache ab. RTL wird erst bei einer expliziten Produktanforderung umgesetzt. | CONFIRMED | User decision, 2026-09-21 | Ersetzt die offenen Produktannahmen OPEN-018, OPEN-019, OPEN-020 und OPEN-022. |
| CORE-017 | CORE | Der technische Context-Mechanismus für bestätigte Compound APIs ist React Context. Er wird auf dokumentierte semantische Parent-/Child-Beziehungen und deren gemeinsamen State begrenzt. | CONFIRMED | User decision, 2026-09-21 | Supersedes OPEN-010. Jede Specification beschreibt die Context-Werte und Grenzen. |
| CORE-018 | CORE | Form Controls verwenden öffentliche Compound Parts für Label, Description, Help, Error und Counter, sofern der jeweilige Part für die Komponente relevant ist. Der Parent besitzt Position, Accessibility-Verknüpfung und gemeinsamen State. | CONFIRMED | User decision, 2026-09-21 | Component Specifications müssen Part-, DOM-/Ref- und Accessibility-Verträge konkretisieren. |
| SKEL-001 | SKELETON | Skeleton ist ein dekorativer Core-Platzhalter für Inhalte, die in ein bereits bekanntes Layout geladen werden. Unbekannte Ladezeiten verwenden Spinner; bekannter Fortschritt verwendet einen Balken mit sichtbarer Prozentangabe. | CONFIRMED | User decision, 2026-09-23; Bodywork `Fortschritt` | |
| SKEL-002 | SKELETON | Skeleton ist immer dekorativ, setzt `aria-hidden="true"` und kommuniziert keinen eigenen Lade-Status. Der umgebende Ladebereich verantwortet notwendige Statuskommunikation. | CONFIRMED | User decision, 2026-09-23 | |
| SKEL-003 | SKELETON | Skeleton bietet `square`, `rounded` und `circular` als Formen: 0, 6px beziehungsweise 50% Radius. `rounded` ist Standard. | CONFIRMED | User decision, 2026-09-23; Bodywork `Fortschritt` | |
| SKEL-004 | SKELETON | Skeleton definiert keine Größen-Props. Consumer legen Breite und Höhe mit nativen `style`- oder `className`-Props fest; `circular` verlangt gleiche Breite und Höhe. | CONFIRMED | User decision, 2026-09-23 | |
| SKEL-005 | SKELETON | Skeleton verwendet den Bodywork-Shimmer als geclippte Ebene über `--surface-alt`. Der transparente Verlauf mit `--border-soft` bewegt sich per `transform` von −100 % bis 100 % mit 1.4s und `--ease-linear`. | CONFIRMED | User decision, 2026-12-03; Bodywork | |
| SKEL-006 | SKELETON | Bei `prefers-reduced-motion: reduce` wird Skeleton statisch gerendert und der Shimmer deaktiviert. | CONFIRMED | User decision, 2026-09-23 | |
| SPIN-001 | SPINNER | Spinner ist ein dekorativer Core-Indikator für Ladezeiten mit unbekannter Dauer. Der umgebende Ladebereich verantwortet Statuskommunikation und Accessible Name. | CONFIRMED | User decision, 2026-09-24; Bodywork `Fortschritt` | |
| SPIN-002 | SPINNER | Spinner rendert einen nicht interaktiven `div` mit erzwungenem `aria-hidden="true"`, ohne Children, Rolle oder Fokusziel. Kompatible übrige native `div`-Props und der Ref werden weitergereicht. | CONFIRMED | User decision, 2026-09-24 | |
| SPIN-003 | SPINNER | Spinner hat keine Größen-Prop und immer `width` und `height` von `var(--k30)`. | CONFIRMED | User decision, 2026-09-24; Bodywork CSS | |
| SPIN-004 | SPINNER | Spinner verwendet einen 3px-Ring mit `--surface-alt` und einem oberen akzentfarbenen Viertel mit `--accent`. | CONFIRMED | User decision, 2026-09-24; Bodywork CSS | |
| SPIN-005 | SPINNER | Spinner verwendet die Bodywork-Animation `dsSpin 0.8s linear infinite` mit `transform: rotate(360deg)`. Bei `prefers-reduced-motion: reduce` bleibt er statisch sichtbar. | CONFIRMED | User decision, 2026-09-24; Bodywork CSS | |
| PROG-001 | PROGRESS | Progress ist ein Core-Indikator für bekannten Fortschritt. Er erhält einen ganzzahligen Prozentwert von 0 bis 100, zeigt diesen immer sichtbar an und ist kein indeterminierter Indikator. | CONFIRMED | User decision, 2026-09-24; Bodywork `Fortschritt` | |
| PROG-002 | PROGRESS | Progress erhält eine verpflichtende, bereits lokalisierte `label: string`-Prop und zeigt Label sowie Prozentwert oberhalb des Balkens. | CONFIRMED | User decision, 2026-09-24; Bodywork `Fortschritt` | |
| PROG-003 | PROGRESS | Progress verwendet ein eigenes `div` mit `role="progressbar"`. Die Komponente besitzt Accessible Name und ARIA-Werte vollständig: Das sichtbare Label wird per interner ID über `aria-labelledby` verknüpft und `aria-valuemin`, `aria-valuemax`, `aria-valuenow` sowie `aria-valuetext` werden selbst gesetzt. | CONFIRMED | User decision, 2026-09-24 | |
| PROG-004 | PROGRESS | Direkte kompatible native `div`-Props und Ref gehören zum Progressbar-Control. Ein optionales benanntes `rootProps` adressiert den umschließenden Layout-Root. | CONFIRMED | User decision, 2026-09-24 | |
| PROG-005 | PROGRESS | Progress rundet endliche Dezimalwerte auf die nächste ganze Zahl und begrenzt anschließend auf 0 bis 100. `NaN` wird als 0 behandelt; positive und negative Unendlichkeit werden auf 100 beziehungsweise 0 begrenzt. | CONFIRMED | User decision, 2026-09-24 | |
| PROG-006 | PROGRESS | Progress füllt die verfügbare Breite. Der Balken ist 8px hoch, vollständig gerundet, verwendet `--surface-alt` als Track und `--accent` als Füllung. Wertänderungen werden nicht animiert. Die Label-Zeile nutzt `display: flex`, `justify-content: space-between`, `font-size: var(--fs-meta)`, `color: var(--muted)` und `margin-bottom: 7px`. | CONFIRMED | User decision, 2026-09-24; Bodywork CSS | |

## Date and Time Picker (planned)

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| PICKER-001 | PICKER | Der Core Picker bietet die Modi `time`, `date` und `date-time`; `time` ist der Standard. `date-time` kombiniert die Datum- und Zeit-Wheels. | CONFIRMED | User decision, 2026-09-22; 2026-10-08 | Öffentliche API in der Component Specification festlegen. |
| PICKER-002 | PICKER | `time` wählt Stunde und Minute über zwei Wheels. Minuten sind standardmäßig in Ein-Minuten-Schritten von 00 bis 59 auswählbar; `minuteStep` erlaubt zusätzlich 5-, 15- oder 30-Minuten-Schritte. Ein nicht passender Consumer-Wert wird beim Rendern ohne `onChange` auf den vorherigen gültigen Schritt normalisiert. `date` wählt Tag, Monat und Jahr über drei Wheels; `date-time` verbindet beide Wheel-Gruppen und verwendet denselben Minutenintervallvertrag. | CONFIRMED | User decision, 2026-09-22/23; 2026-10-08 | Wheel-Anatomy, DOM und Token-Mapping spezifizieren. |
| PICKER-003 | PICKER | Die kontrollierte Value-API verwendet `Date | null` und `onChange(date)`. Bei `null` erhält der Trigger einen verpflichtenden lokalisierten `placeholder`. Ein unkontrollierter Modus ist nicht vorgesehen; bei der ersten Wheel-Auswahl dient die aktuelle lokale Zeit als Basis. | CONFIRMED | User decision, 2026-09-22/23 | Exakte Props und Event-Reihenfolge spezifizieren. |
| PICKER-004 | PICKER | Der Date-Modus verlangt eine BCP-47-`locale`-Prop. Datumsteile und Monatsnamen folgen dieser Locale; Werte werden in der lokalen Browser-Zeitzone interpretiert. `locale` ist auch im Zeitmodus verpflichtend; bei 12-Stunden-Locales ergänzt ein drittes, lokalisiertes Tagesperioden-Wheel die Stunden- und Minuten-Wheels. | CONFIRMED | User decision, 2026-09-22/23 | DST- und Fehlervertrag spezifizieren. |
| PICKER-005 | PICKER | Ohne Grenzen enthält das Jahr-Wheel das aktuelle Jahr plus/minus 100 Jahre. Optionale `minDate` und `maxDate` begrenzen die Modi `date` und `date-time`. Wird eine Datums-Kombination ungültig, wird der Tag auf den letzten gültigen Tag des gewählten Monats begrenzt. Ein Consumer-`value` außerhalb der Grenzen wird beim Rendern ohne `onChange` auf die nächstgelegene Grenze normalisiert; `minDate > maxDate` löst einen klaren Laufzeitfehler aus. | CONFIRMED | User decision, 2026-09-22/23; 2026-10-08 | Leap-Year-Fälle spezifizieren. |
| PICKER-006 | PICKER | Eine Auswahl löst `onChange` sofort aus und lässt das Dropdown geöffnet. Der Trigger, Escape oder ein Klick außerhalb schließen es; Fokus kehrt zum Trigger zurück. Wheels unterstützen Arrow Up/Down, Home/End und Tab-Navigation zwischen Wheels. | CONFIRMED | User decision, 2026-09-22 | Vollständigen Fokus-, Pointer-, Scroll-/Touch- und Screenreader-Vertrag spezifizieren. |
| PICKER-007 | PICKER | Die Wheels werden in einem Dropdown gerendert. Ein horizontaler Auswahlbalken liegt zentral über den Wheels; er markiert die ausgewählten Werte mit `--accent` bei 10% Opazität. | CONFIRMED | User decision, 2026-09-22 | Konkrete Geometrie und Token-Ausdruck spezifizieren. |
| PICKER-008 | PICKER | Der vorimplementierte Storybook-POC ist bis zu einer späteren Bodywork-Referenz die verbindliche visuelle Referenz für Trigger, Dropdown, Auswahlbalken und zyklische perspektivische Wheels. Die dokumentierte Ausnahme erlaubt die produktive Core-Implementierung ohne Bodywork-Eintrag. | CONFIRMED | User decision, 2026-09-23 | Bodywork-Übernahme später gegen diesen Vertrag prüfen. |
| PICKER-009 | PICKER | DateTimePicker erhält ein verpflichtendes sichtbares Floating-`label` und einen verpflichtenden lokalisierten `placeholder`. Das Label liefert den Accessible Name des nativen Trigger-Buttons. Die Komponente nimmt nicht an nativen Formular-Submits teil und bietet keinen `name`-Prop. | CONFIRMED | User decision, 2026-09-23 | Native-Prop- und DOM-Vertrag spezifizieren. |
| PICKER-010 | PICKER | Auf dem nativen Trigger wird der Consumer-`onClick` vor der internen Toggle-Logik aufgerufen; `event.preventDefault()` verhindert das Öffnen oder Schließen. | CONFIRMED | User decision, 2026-09-23 | Event-Komposition spezifizieren. |
| PICKER-011 | PICKER | Das DateTimePicker-Popup wird als Portal in `document.body` gerendert. Es bleibt per `fixed`-Positionierung am Trigger ausgerichtet, ist mindestens so breit wie dieser und darf anhand der gemessenen Wheel-Inhalte breiter sein; jede Wheel erhält ihre eigene größte Inhaltsbreite aus gerenderten Max-Content-Sizer-Elementen mit der maximalen zentralen Wheel-Typografie als feste Flex-Basis. Die Popupbreite wird anschließend aus der realen Breite des Wheels-Containers gebildet und berücksichtigt den portalierten Dialog bei Outside-Press. Der Date-Trigger reserviert die Breite aller zulässigen lokalisierten Monats-/Jahres-Endwerte, damit die Auswahl eines kürzeren Monats seine Breite nicht verändert. | CONFIRMED | User decisions, 2026-10-07 | DOM-, Positionierungs-, Date-Sizing- und Testvertrag aktualisiert. |
| PICKER-012 | PICKER | `inline` rendert ausschließlich die Wheel-Inhalte einschließlich Auswahlbalken ohne Trigger, Dialog oder Portal. Der kombinierte `date-time`-Modus ist inline verfügbar und trennt Datum und Zeit durch eine kleine visuelle Lücke. Das Inline-Panel nutzt `--k12` Außenabstand. | CONFIRMED | User decision, 2026-10-08 | Specification, Stories und Tests aktualisiert. |
| PICKER-013 | PICKER | Das Bodywork-Monatsraster wird als zusätzlicher Datums-Picker angeboten. Der vorhandene Wheel-Picker behält seinen bestätigten API- und Darstellungsvertrag. | CONFIRMED | User decision, 2026-12-03; Bodywork Auswahl | |

## MessageBubble – contract draft, 2026-12-08

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| MBUB-001 | CORE | MessageBubble receives consumer-owned ReactNode content, including dynamic content buttons. Its type distinguishes own (right, 50 %, image right), other (left, 50 %), system (center, 80 %, separate color) and ai (left, 80 %, same color as other). | CONFIRMED | User decisions, 2026-12-08 | Percentage sizing and exact visual tokens remain unresolved; see message-bubble/message-bubble-contract-draft.md. |
| MBUB-002 | CORE | The confirmed draft has a native root id, optional userImage/userName, optional Date time, required locale, browser time zone, hoverActions with id/icon/native onClick/localized title and onHover(boolean) for pointer entry/exit. The finite type values additionally expose MessageBubbleTypes. | CONFIRMED | User decisions, 2026-12-08 | Complete time format, image, native DOM and event contracts before READY. |
| MBUB-003 | CORE | Hover actions appear above the time at the lower right, entering from the right. Keyboard focus within the bubble also reveals Tab-accessible actions; Reduced Motion removes the entrance. Touch-specific behavior is initially out of scope. | CONFIRMED | User decisions, 2026-12-08 | Confirm focus/visibility and Tooltip composition, exact motion and release evidence. |
| MBUB-004 | CORE | The user approved preparing types and a specification draft while visual values remain OPEN. CSS values will be supplied later; the screenshot does not establish exact tokens, geometry or motion timing. | SUPERSEDED | User decisions and Bodywork HTTP 404, 2026-12-08 | Resolved by MBUB-005–013 and the current MessageBubble specification. |
| MBUB-005 | CORE | Message widths are maxima relative to the available message container, including avatar and gap; 50 % and 80 % persist on narrow views. System has no avatar; AI optionally has a left avatar. Existing small Avatar uses userName for identity/initials and requires it with userImage; no image/name means no reserved avatar space. | CONFIRMED | User answers, 2026-12-08 | Supersedes the corresponding sizing/image gaps in MBUB-001/002. |
| MBUB-006 | CORE | Time shows locale-specific hour/minute and day period, no date/seconds, in browser time zone. Invalid Dates and invalid/unsupported locales throw explicit errors. Native pointer handlers run first; preventDefault suppresses onHover, not action visibility. | CONFIRMED | User answers, 2026-12-08 | Supersedes the corresponding time/event gaps in MBUB-002. |
| MBUB-007 | CORE | Backgrounds: own accent-100, system accent-000, other/ai accent-105. Content text / fs-body / 400 / 1.5; requested time muted / fs-caption / 400 / 1.5. Radius 12px, k16 padding, 1px border using border token; small k36 avatar at top with sp-2 gap. | CONFIRMED | User answers and padding correction, 2026-12-08 | Time contrast remains blocked by MBUB-010; native themes and other foregrounds require contrast evidence. |
| MBUB-008 | CORE | Actions replace rather than sit above time: both float at right k16 / bottom k8 without reserved space. Visible actions hide time visually. Consumer owns content clearance. Existing Ghost IconButtons use sp-1 gaps and title for accessible names and Tooltip; Escape dismisses only Tooltip. | CONFIRMED | User answers, 2026-12-08 | Supersedes MBUB-003 placement. |
| MBUB-009 | CORE | A bubble with actions has a Tab stop; focus reveals actions. Pointer/focus within message or tooltips retains visibility. Action row enters from translateX(k16)/opacity 0 using dur-micro/ease-enter; exit is immediate; Reduced Motion also makes entrance immediate. | CONFIRMED | User answers, 2026-12-08 | Root focus naming, tabIndex ownership and narrow action reflow remain OPEN. |
| MBUB-010 | A11Y | User requests muted time despite the identified Light Mode contrast failure on the system background. This records design intent, not an exception to the Accessibility Implementation Gate. | SUPERSEDED | User answer “trotzdem erstmal nehmen”, 2026-12-08 | Resolved by MBUB-013: text with contrast-dependent opacity replaces muted. |
| MBUB-011 | CORE | Root is a neutral div without live-region semantics; consumer provides aria-label or aria-labelledby when actions exist. MessageBubble owns tabIndex (0 with actions, otherwise absent). Actions wrap upward in right-aligned rows when narrow. Bubble has no shadow. | CONFIRMED | User answers, 2026-12-08 | Supersedes corresponding root/tabIndex/action-wrap gaps in MBUB-009. Determine root focus styling and verify accessible reflow before READY. |
| MBUB-012 | A11Y | The focusable MessageBubble root reuses the existing global Button focus-ring treatment, only on focus-visible. | CONFIRMED | User answer, 2026-12-08 | Resolves root focus styling in MBUB-011; time contrast and reflow evidence remain separate. |
| MBUB-013 | CORE | User approves implementation of the confirmed MessageBubble contract with text-colored time and background-dependent reduced opacity maintaining >=4.5:1. The specification defines the bounded measurement algorithm and acceptance plan; planned source evidence is accepted for initial READY before code/stories exist. | CONFIRMED | User implementation request and contrast-opacity answer, 2026-12-08 | Supersedes MBUB-010 and the initial visual blockers of MBUB-004; implement and replace planned evidence with actual stories. |
| MBUB-014 | CORE | MessageBubble bottom padding is k24; top and side padding remain k16. | CONFIRMED | User correction, 2026-12-08 | Supersedes only the bottom-padding allocation in MBUB-007. |
| MBUB-015 | CORE | Hover actions are background-free icons, including while hovered, with fs-caption glyphs. Hover switches paired Classic icons from Regular to Solid and color to accent. Existing invisible hit areas and focus rings remain; decorative button shadow/movement is removed. | CONFIRMED | User correction and size selection, 2026-12-08 | Scoped override of the Ghost IconButton appearance in MessageBubble only. |
| MBUB-016 | CORE | MessageBubble action buttons use intrinsic inline/block sizing instead of the fixed IconButton control size. | CONFIRMED | User correction, 2026-12-08 | Supersedes only the retained fixed hit area in MBUB-015; focus rings and icon styling remain. |
| MBUB-017 | CORE | MessageBubble action icons have sp-3 spacing and stay stationary on hover and active. | CONFIRMED | User correction and spacing selection, 2026-12-08 | Replaces the sp-1 action gap; explicitly overrides shared IconButton hover/active transforms. |
| MBUB-018 | CORE | AI MessageBubble rows always occupy exactly 80% of the available container width, including optional avatar/gap; the surface fills the remainder even for short content. | CONFIRMED | Explicit user correction, 2026-12-08 | Supersedes only AI maximum sizing in MBUB-005; all other types remain unchanged. |
| MBUB-019 | CORE | Own, other and system bubbles with time have an intrinsic minimum based on the formatted timestamp plus k16 padding on both sides; existing percentage caps take priority in narrow containers. | CONFIRMED | User correction and explicit dynamic sizing selection, 2026-12-08 | No additional minimum without time; AI exact 80% sizing remains unchanged. |
| MBUB-020 | CORE | MessageBubble and List.Item hover actions support popup: ({ close }) => ReactNode, with optional onClick before cancellable toggling. The nonmodal popup supports lists, inline pickers and custom content; actions stay visible. | CONFIRMED | User API and focus-behavior confirmations, 2026-12-08 | First control/container receives focus; Tab traverses and leaving closes, Escape/close restore trigger focus, outside press does not. Shared specification defines the bounded contract. |
| MBUB-021 | CORE | Other and AI MessageBubble backgrounds use accent-102. | CONFIRMED | Explicit user correction, 2026-12-08 | Supersedes only other/AI accent-105 in MBUB-007; own/system colors remain unchanged. |

## Business Components

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| BUS-001 | BUS | Business kapselt Datenbeschaffung, chayns-Integration und fachliche Zustände. | CONFIRMED | Architecture, AGENTS.md | |
| BUS-002 | BUS | Business entwickelt keine parallele eigene UI-Sprache. | CONFIRMED | Architecture, Philosophy | |
| BUS-003 | BUS | Fehlende sichtbare Primitive werden zuerst auf allgemeine Core-Eignung geprüft. | CONFIRMED | Architecture | |
| BUS-004 | BUS | PersonFinder ist konzeptionell Business und wird aus generischem Core aufgebaut. | CONFIRMED | Architecture, Vision | |

## TeamTalkInput

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| TEAMTALK-001 | TEAMTALK | TeamTalkInput umfasst die Nachrichteneingabe, Anzeige der Teilnehmer, Aktionen zum Verlassen und Hinzufügen sowie das Overlay zum Hinzufügen von Personen. Gesprächsverlauf und Nachrichtendarstellung liegen außerhalb des Scopes. | CONFIRMED | User decision, 2026-11-25 | Component Specification muss den konkreten API-, Accessibility-, Core-Composition- und Design-Vertrag noch klären. |
| TEAMTALK-002 | TEAMTALK | Personen- und Mitgliedsdaten werden von außen geliefert und kontrolliert. TeamTalkInput lädt keine Personendaten selbst; Teilnehmeraktionen werden an den Consumer gemeldet. | CONFIRMED | User decision, 2026-11-25 | Suchdaten/-filterung, Updates, Fehler-/Loading-Vertrag und Callback-Typen spezifizieren. |
| TEAMTALK-003 | TEAMTALK | Der Consumer gibt vor, ob Zustimmung (agree) möglich ist. Bei erlaubter Zustimmung und leerer Eingabe zeigt die Eingabe die Zustimmung-Aktion; der Send-Callback muss kenntlich machen, dass es sich um Zustimmung handelt. Ohne Zustimmungsmöglichkeit ist Senden bei leerer Eingabe deaktiviert. | CONFIRMED | User decision, 2026-11-25 | Payload und Zustandsverhalten spezifizieren. |
| TEAMTALK-004 | TEAMTALK | Personensuche wird extern ausgeführt: TeamTalkInput meldet Änderungen der Query, der Consumer liefert kontrollierte Treffer und Zustände zurück. | CONFIRMED | User decision, 2026-11-25 | Query-Callback-Reihenfolge, Loading-/Error-/Empty-Zustände spezifizieren. |
| TEAMTALK-005 | TEAMTALK | @-Mention-Verhalten gehört nicht zum ersten TeamTalkInput-Scope. | CONFIRMED | User decision, 2026-11-25 | Mention-Verhalten des Prototyps bleibt außerhalb der Komponente. |
| TEAMTALK-006 | TEAMTALK | Verlassen wird direkt an den Consumer gemeldet; die Leave-Aktion wird nur gerendert, wenn der Consumer den entsprechenden Callback bereitstellt. | CONFIRMED | User decision, 2026-11-25 | Keine Bestätigung, Undo- oder Rejoin-Regel aus dem Prototyp ableiten. |
| TEAMTALK-007 | TEAMTALK | Die Send-Payload unterscheidet `{ type: 'message' | 'agree', text }`. Für Zustimmung wird `text` leer übergeben. | CONFIRMED | User decision, 2026-11-25 | Exakte TypeScript-Form und Sende-/Clear-Reihenfolge in der Specification festhalten. |
| TEAMTALK-008 | TEAMTALK | Personentreffer enthalten eine stabile ID, Anzeigename, optionale Zusatzzeile und Avatar-Daten. | CONFIRMED | User decision, 2026-11-25 | Exakte Avatar-Prop-/Bilddatenform mit Core Avatar-Vertrag abgleichen. |
| TEAMTALK-009 | TEAMTALK | Die Teilnahme am TeamTalk ist kontrolliert. Die Leave-Aktion wird gezeigt, wenn ein Leave-Callback existiert; der Consumer aktualisiert Mitgliedsdaten. | CONFIRMED | User clarification, 2026-11-25 | Leave-Callback-Semantik dokumentieren. |
| TEAMTALK-010 | TEAMTALK | Das Personen-Overlay wird direkt in TeamTalkInput als Komposition aus Core Popup, Checkbox und Avatar implementiert. Die vorhandene Checkbox nimmt frei komponierte Children auf; eine eigenständige generische Core MultiSelect ist dafür nicht erforderlich. SearchBox ist kein Ersatz. | SUPERSEDED | User clarification, 2026-11-25 | Siehe TEAMTALK-016. |
| TEAMTALK-011 | TEAMTALK | Die vom User gelieferten TeamTalk-Screenshots sind als explizite visuelle Referenz für den dokumentierten TeamTalkInput-Scope autorisiert. | CONFIRMED | User decision, 2026-11-25 | Screenshots legen nur gezeigte Anatomy/Zustände fest; nicht gezeigte Zustände und Token-Mapping müssen weiterhin verifiziert/spezifiziert werden. |
| TEAMTALK-012 | TEAMTALK | Der Consumer kontrolliert den Eingabewert auch nach dem Senden. TeamTalkInput meldet ausschließlich den Send-Payload und leert den Draft nicht selbst. | CONFIRMED | User decision, 2026-11-25 | Keine optimistische Eingabeänderung durch Business. |
| TEAMTALK-013 | TEAMTALK | Für Personendaten liefert der Consumer Suchtreffer mit stabiler ID, Name, optionaler Zusatzzeile und Avatar-Daten. @-Mention-Verhalten ist nicht Teil des ersten Scopes. | CONFIRMED | User decision, 2026-11-25 | Konkrete Core-MultiSelect-Daten-/Avatar-API separat spezifizieren. |
| TEAMTALK-014 | TEAMTALK | Für TeamTalkInput sind ausschließlich die vom User gelieferten Screenshots und der bereitgestellte Prototyp Design- und Verhaltensreferenz. Bodywork ist veraltet und wird für diesen Scope nicht herangezogen. | CONFIRMED | Explicit user instruction, 2026-11-25 | Gilt komponentenspezifisch und präzisiert CORE-012 für TeamTalkInput. Nicht abgedeckte Accessibility- und Plattformanforderungen der Projektregeln bleiben verbindlich; fehlende Produktentscheidungen bleiben OPEN. |
| TEAMTALK-015 | TEAMTALK | Das Add-Person-Overlay wird aus dem ursprünglichen Implementierungsschritt herausgenommen und später ergänzt. | SUPERSEDED | User clarification, 2026-11-25 | Overlay wieder aufgenommen durch TEAMTALK-016–020; aktueller Add-Button wird interaktiv. |
| TEAMTALK-016 | TEAMTALK | Das Overlay wird direkt in TeamTalkInput aus Core Popup, Checkbox und frei komponierten Checkbox-Children gebaut; keine neue Core MultiSelect-Komponente. | CONFIRMED | User decision, 2026-11-25 | Suchtreffer bleiben Consumer-owned und kontrolliert. |
| TEAMTALK-017 | TEAMTALK | Suche/Filterung bleiben extern. TeamTalkInput meldet Query-Änderungen und rendert vom Consumer gelieferte Treffer und einen externen Loading-Status. | CONFIRMED | User decision, 2026-11-25 | Keine interne Personenquelle oder lokale Filterung. |
| TEAMTALK-018 | TEAMTALK | Checkbox-Auswahl ist temporär. Apply meldet ausschließlich die während der geöffneten Overlay-Sitzung ausgewählten neuen Treffer; bestehende Teilnehmer sind ausgeschlossen. Escape, Outside-Press und Schließen ohne Apply verwerfen die Auswahl. | CONFIRMED | User decision, 2026-11-25 | Consumer aktualisiert anschließend die kontrollierte Teilnehmerliste. |
| TEAMTALK-019 | TEAMTALK | Beim Öffnen erhält das Suchfeld den Fokus. Escape schließt und stellt Fokus auf Add wieder her. Beim Schließen wird eine nichtleere Suchquery kontrolliert auf leer zurückgesetzt. | CONFIRMED | User decision, 2026-11-25 | Checkbox-Zeilen bleiben native, per Tab/Space bedienbare Controls. |
| TEAMTALK-020 | TEAMTALK | Overlay-Texte sind verpflichtend lokalisierte TeamTalkInput-Labels, einschließlich Suche, Loading, No-results, Apply und pluralisiertem Auswahlzähler. Treffer haben ID, Name, optionale generische Beschreibung und Avatar-Daten. | CONFIRMED | User decision, 2026-11-25 | Keine E-Mail-Semantik wird von TeamTalkInput angenommen. |

## SideKick Input

SIDEKICK-025/026 bestätigen die ausgearbeiteten Verträge und schließen die anfänglichen
Follow-ups aus SIDEKICK-001–024. Maßgeblich sind die komponentenspezifischen
Specifications und die READY-Bewertung unter `docs/03-components/sidekick-input/`.
Die älteren Follow-ups dokumentieren die damalige Klärungsaufgabe, keine erneut
zu stellenden offenen Fragen.

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| SIDEKICK-001 | SIDEKICK | SideKickInput übernimmt fachliche Steuerung als Business-Komponente. Der Consumer liefert Daten und Service-Aktionen über definierte Schnittstellen. Die vollständige sichtbare UI und generische Interaktion liegen in Core und werden in Business zusammengesetzt. | CONFIRMED | User decision, 2026-10-22 | Core-Verträge, Business-Verantwortung und Integrationsschnittstellen spezifizieren; keine direkte Sidekick-Service-Anbindung ableiten. |
| SIDEKICK-002 | SIDEKICK | Die Komponente bleibt modular und von außen konfigurierbar. Die Liste der Aktionen für Anhänge, temporären Chat und Projektzuordnung wird von außen definiert. | CONFIRMED | User decision, 2026-10-22 | Item-/Aktionsvertrag, Leerzustand und Sichtbarkeit spezifizieren. Keine fest verdrahteten Produktaktionen. |
| SIDEKICK-003 | SIDEKICK | Extern gelieferte Attachment-Items werden innerhalb des Eingabefelds oberhalb der Texteingabe dargestellt; ihre Inhalte kommen von außen. | CONFIRMED | User decision, 2026-10-22 | Core-Item-/Slot-Vertrag, Darstellung, Entfernen, Zustände und Layout noch klären. |
| SIDEKICK-004 | SIDEKICK | Das Eingabefeld unterstützt native Diktierung über die SpeechRecognition-API, prüft die Browserunterstützung und bietet eine Property zur Deaktivierung. Erkannter Text wird live eingefügt; Beenden und Wiederaufnahme werden unterstützt. | CONFIRMED | User decision, 2026-10-22 | SIDEKICK-009/010 konkretisieren den Start nur bei leerem Feld, Eingabesperre, Pause und externe Sprache. Zwischenergebnisse, Fehler, Verfügbarkeit und Recording-Bedienung spezifizieren; finale Gestaltung folgt gemäß SIDEKICK-012. Keine pauschale Browser-/Offline-Garantie. |
| SIDEKICK-005 | SIDEKICK | Für aktive Voice-Chats stellt die Komponente UI bereit und gibt den Audio-Stream nach außen. Technische Kommunikation und Verbindungsaufbau liegen beim Consumer. | CONFIRMED | User decision, 2026-10-22 | SIDEKICK-011 bestätigt MediaStream und Capture-/Cleanup-Owner; Zustandsvertrag und Bedienung noch spezifizieren. Finale Gestaltung folgt gemäß SIDEKICK-012. |
| SIDEKICK-006 | SIDEKICK | Personenähnliche Einträge repräsentieren die Identität beziehungsweise den Kontext eines KI-Agents mit einem Themengebiet oder Spezialbereich. Sie sind keine menschlichen Nachrichtenempfänger. | CONFIRMED | User decision, 2026-10-22 | Identitätsdaten, Anzeige und Auswahlvertrag spezifizieren. |
| SIDEKICK-007 | SIDEKICK | Prompt-Chips innerhalb des Eingabefelds lösen direkt eine externe Aktion für einen vordefinierten Prompt aus. Der Consumer sendet die Nachricht und entfernt den Chip. Sie füllen keinen Textentwurf vor. | CONFIRMED | User decision, 2026-10-22 | Bewusste Abweichung von Bodywork; Callback, Zusammenspiel mit Entwurf/Anhängen und Pending-/Fehlervertrag spezifizieren. |
| SIDEKICK-008 | SIDEKICK | Textbausteine zum Einfügen in den Entwurf werden als separate Liste von Sekundär-Buttons oberhalb des Eingabefelds angeboten, um Platz innerhalb des Felds zu erhalten. | CONFIRMED | User decision, 2026-10-22 | Bewusste Abweichung von Bodywork; Einfügeposition, Fokus, Layout und Zustandsvertrag noch klären. |
| SIDEKICK-009 | SIDEKICK | Der initiale Diktierstart wird nur bei leerem Eingabefeld angeboten; dafür ist keine Cursor-/Textauswahl-Regel erforderlich. Während aktiver Diktierung ist die manuelle Texteingabe gesperrt. Diktierung kann pausiert und später fortgesetzt werden. | CONFIRMED | User decision, 2026-10-22 | User correction, 2026-10-22: Die frühere Cursor-/Textauswahl-Regel ist für den Erststart aufgehoben. SIDEKICK-013 bestätigt Fortsetzen am Diktatende. Sichtbare Pause-/Resume-Steuerung und Live-Zwischenergebnisse spezifizieren. SIDEKICK-024 bestätigt die Eingabesperre auch während der Pause. Kein paralleles manuelles Bearbeiten während aktiver Erkennung. |
| SIDEKICK-010 | SIDEKICK | Die Erkennungssprache für Diktierung wird explizit von außen geliefert. | CONFIRMED | User decision, 2026-10-22 | Durch SIDEKICK-028 am 2026-10-23 aktualisiert: optionale explizite Sprache, sonst HTML-lang/Browsersprache. |
| SIDEKICK-011 | SIDEKICK | Voice-Chat liefert einen lebenden MediaStream aus getUserMedia. Die Komponente fordert den Mikrofonzugriff an und beendet ihre Tracks bei Beenden beziehungsweise Unmount. Der Consumer übernimmt Verbindung/Kommunikation und meldet Verbindungszustände zurück. | CONFIRMED | User acceptance of MediaStream proposal, 2026-10-22 | Zustands-/Fehler-/Mute-Vertrag und verspätete Mikrofonfreigabe nach Beenden spezifizieren; keine codierten Audio-Chunks als Ausgabe. |
| SIDEKICK-012 | SIDEKICK | Die noch fehlende Gestaltung für Diktier-/Voice-Zustände wird bewusst nachgelagert: zunächst funktional implementieren, anschließend ergänzt der Designer die Gestaltung im DesignSystem. | CONFIRMED | User decision, 2026-10-22 | Begrenzte Freigabe funktionaler Umsetzung trotz noch fehlender finaler Audio-State-Gestaltung. Fehlende funktionale/API-/Accessibility-Verträge sind damit nicht entschieden; keine visuelle Fertigstellung oder Release-Reife behaupten. |
| SIDEKICK-013 | SIDEKICK | Nach einer Pause wird die Diktierung am Ende des bisherigen Diktats fortgesetzt. | CONFIRMED | User acceptance, 2026-10-22 | Die Cursor-/Textauswahl-Regel gilt auch beim Fortsetzen nicht. SIDEKICK-024 bestätigt die Eingabesperre auch während der Pause. |
| SIDEKICK-014 | SIDEKICK | Die Texteingabe ist ein Rich-Text-Editor. Erwähnungen stehen als gestaltbare HTML-Elemente im Editor und sind atomar: Ihr Inhalt kann nicht teilweise entfernt werden; die Erwähnung wird als Ganzes entfernt. | CONFIRMED | User clarification, 2026-10-22 | Die bisherige Textarea-Basis entfällt. Generische Editor-/Mention-UI gehört in Core; Identitätssuche und fachliche Auflösung bleiben extern/Business. HTML-DOM-Darstellung legt noch kein öffentliches Speicher-/Versandformat fest. Editorumfang, Inhaltsformat, Mention-Vertrag, Clipboard/Undo und Diktierintegration spezifizieren, bevor eine Editorarchitektur oder Dependency gewählt wird. |
| SIDEKICK-015 | SIDEKICK | Der erste Editorumfang besteht aus Text, Zeilenumbrüchen und atomaren Erwähnungen. Extern eingefügter Inhalt wird als Klartext übernommen. Weitere Formatierungen sind nicht Teil dieses Umfangs. | CONFIRMED | User acceptance of proposal, 2026-10-22 | Clipboard-/History- und Mention-Vertrag darauf begrenzen. |
| SIDEKICK-016 | SIDEKICK | Die Auswahl des geeigneten öffentlichen Inhaltsformats ist technisch delegiert. Gewählt wird ein versioniertes strukturiertes Dokument mit Text-, Zeilenumbruch- und Mention-Knoten; Mention-IDs bleiben unabhängig von der DOM-Darstellung erhalten. | CONFIRMED | User delegation and technical choice within that scope, 2026-10-22 | Internes Editorformat hinter einem Adapter halten; keine HTML- oder engine-spezifischen Runtime-Typen als Consumer-Vertrag voraussetzen. Die gesonderte Dependency-Entscheidung folgt in SIDEKICK-023 und ADR 0004. |
| SIDEKICK-017 | SIDEKICK | Erwähnungen werden über @ und extern gelieferte Suchvorschläge mit stabiler ID und Anzeigename ausgewählt. Core übernimmt Auswahl und atomare Darstellung. Angrenzendes Backspace/Delete entfernt die Erwähnung direkt vollständig. | CONFIRMED | User acceptance of proposal, 2026-10-22 | Query, externe Ergebnisse, Keyboard/IME und atomare Clipboard-/History-Grenzen spezifizieren. |
| SIDEKICK-018 | SIDEKICK | Der Consumer kontrolliert Editorinhalt, gewählten Agent, sortierte Recents und das 1-line-/2-line-Chat-Layout. Die Komponente meldet Änderungen/Aktionen, persistiert keine Recents und wechselt nach Senden nicht automatisch das Chat-Layout. Menüs und Audioaufnahme behalten lokalen UI-Zustand. | CONFIRMED | User acceptance of proposal, 2026-10-22 | Controlled-Callbacks und Audio-/Editor-State-Grenzen spezifizieren. |
| SIDEKICK-019 | SIDEKICK | Versand erfolgt optimistisch: Beim Senden wird der Editor geleert und eine Aktion mit dem Entwurf an den Consumer gegeben. Der Consumer verantwortet Versand sowie Sicherung des Entwurfs für einen erneuten Versand nach Fehlern. Pending verhindert erneute Send-/Prompt-Aktionen. Attachment-only-Versand kann der Consumer freigeben. Prompt-Chips verändern Entwurf und Anhänge nicht selbst. | CONFIRMED | User acceptance with optimistic-send correction, 2026-10-22 | Snapshot-/Callback-Reihenfolge, History-Grenze und Fehlerzustand spezifizieren. Keine automatische Wiederherstellung über einen inzwischen neu geschriebenen Entwurf. |
| SIDEKICK-020 | SIDEKICK | Attachments werden als extern bereitgestellte Items oberhalb des Editorinhalts innerhalb des Feldes dargestellt. Core liefert die Item-Darstellung und Entfernen-Aktion; Inhalte und aktualisierte Item-Liste kommen vom Consumer. | CONFIRMED | User item choice with earlier external-content contract, 2026-10-22 | Item-/Inhaltsbereiche konkret spezifizieren; Auswahl, Upload und Prüfung bleiben extern. |
| SIDEKICK-021 | SIDEKICK | Sekundär-Buttons setzen ihren Textbaustein an der letzten Cursorposition/Textauswahl in den Editor ein und fokussieren anschließend den Editor. | CONFIRMED | User decision, 2026-10-22 | Atomare Erwähnungen beim Einfügen/Ersetzen respektieren. |
| SIDEKICK-022 | SIDEKICK | Diktierung und Voice-Chat schließen sich aus. Pause wartet auf letzte Erkennungsergebnisse; Fortsetzen erfolgt am bestätigten Diktatende. Voice-Chat bietet Stummschalten/Beenden und sperrt den Editor. Nicht unterstützte/deaktivierte Startaktionen werden ausgeblendet; Laufzeitfehler werden angezeigt und nach außen gemeldet. | CONFIRMED | User acceptance of audio proposal, 2026-10-22 | SIDEKICK-024 bestätigt auch die Sperre während einer Diktierpause. Finale Audio-Gestaltung bleibt gemäß SIDEKICK-012 nachgelagert. |
| SIDEKICK-023 | SIDEKICK | Die Wahl einer Editor-Engine ist ausdrücklich technisch delegiert: Lexical darf verwendet werden, wenn Nutzen und Zuverlässigkeit die Dependency rechtfertigen. Gewählt wird Lexical als interne generische Core-Editor-Grundlage für atomare Erwähnungen, Auswahl, History und IME. Einfaches Layout, Datenadapter und fachliche Steuerung bleiben eigener Code; keine pauschale Freigabe weiterer Dependencies. | CONFIRMED | User delegation and technical choice, 2026-10-22 | ADR 0004 dokumentiert die begrenzte Ausnahme zu ADR 0002. Vor Dependency-Installation konkrete Module, Kompatibilität, Distribution und komponentenspezifische READY-Verträge festhalten. Kein Engine-Typ im öffentlichen Inhaltsformat. |
| SIDEKICK-024 | SIDEKICK | Die manuelle Eingabe bleibt während einer Diktierpause gesperrt. Erst das Beenden der Diktier-Sitzung entsperrt den Editor; Fortsetzen hängt Text an das bisherige Diktat an. | CONFIRMED | User acceptance of the paused-lock proposal, 2026-10-22 | Pause und Beenden als unterschiedliche, lokalisierbare Aktionen/Zustände spezifizieren; Read-only-Zustand zugänglich vermitteln. |
| SIDEKICK-025 | SIDEKICK | Der konkrete technische Vertragsrahmen vom 22.10.2026 ist verbindlich: RichTextEditor und MessageComposer in Core, SideKickInput im neuen peer-only Paket @chayns-ui/business; kontrollierte strukturierte Inhalte, externe Mention-Queries/Items, Attachment-Items, native Capture-Lebenszyklen und optimistische Snapshot-Übergabe vor der Leerung gemäß sidekick-input-contract-review.md. Für die erstmalige READY-Bewertung sind dokumentierte Quellen-/Core-Evidence und ein verbindlicher Story-/Testplan als Preimplementation-Evidence freigegeben; echte neue Stories, Typ-/Paket-/Browser- und manuelle Nachweise sind bei Implementierungsabschluss verpflichtend. | CONFIRMED | User acceptance of R-01 via structured question, 2026-10-22: Rahmen übernehmen | Dokumentationsprüfung eng auf den vor Implementierung liegenden Zustand erweitern; Implemented-Prüfungen erhalten. Drei komponentenspezifische READY-Bewertungen dokumentieren; keine Produktionsimplementierung in diesem Spezifikationsschritt. |
| SIDEKICK-026 | SIDEKICK | Die funktionale Erstumsetzung darf zusätzlich zu Audio vorläufige Erwähnungs-/Suggestion-Darstellung, Attachment-Items und Textbausteinleiste mit bestehender Core-Darstellung verwenden. V-01 in sidekick-input-visual-contract.md einschließlich dokumentierter Token-Übernahme, AA-Korrekturen für Rahmen/Platzhalter, Fokus und Mindest-Aktionsflächen ist akzeptiert. Gewöhnliche Composer-Geometrie folgt Bodywork; finale Gestaltung der zusätzlichen Bereiche folgt vom Designer. | CONFIRMED | User acceptance of R-02/V-01 via structured question, 2026-10-22: Funktional zuerst | Begrenzte funktionale READY-Freigabe, keine finale Design-/Release-Freigabe. WCAG 2.2 AA und Abnahmematrix bleiben verbindlich; keine pauschale Freigabe anderer Designs/Features. |
| SIDEKICK-027 | SIDEKICK | Notwendige Composer-/Chip-Rahmen verwenden text-3 statt input-border: input-border erreicht auf der hellen Composer-Fläche nur ca. 1,33:1. Die begrenzte AA-Korrektur und Prüfung beider Themes sind bestätigt. | CONFIRMED | User acceptance via structured question, 2026-10-22: text-3 verwenden | Tatsächlichen Kontrast in Browser/Themes prüfen. |
| SIDEKICK-028 | SIDEKICK | Diktierung ist bei leerem Feld und Browserunterstützung standardmäßig enthalten; die vorhandene dictation.disabled-Property blendet sie aus. language wird optional: expliziter Override, sonst HTML-lang des Editors/Ancestors/Dokuments, sonst Browsersprache. Kein festes Sprach-Fallback. | CONFIRMED | User instruction and structured answer, 2026-10-23: Automatisch mit Override | Ersetzt die Pflichtangabe aus SIDEKICK-010. Die Sprache wird pro Sitzung fixiert; ein geänderter expliziter Override bricht die Sitzung ab. |
| SIDEKICK-029 | SIDEKICK | Beim Diktieren ersetzt links das um 45 Grad gedrehte Plus als X die Hinzufügen-Aktion und verwirft die gesamte Sitzung. Mikrofon: Primärfarbe bei Aufnahme, grauer Hintergrund bei Pause; Klick pausiert beziehungsweise setzt fort. Rechts ersetzt ein transparenter umrandeter Haken die Waveform und übernimmt finalen Text ohne Versand. Der Editor bleibt auch während Pause gesperrt. | CONFIRMED | User description and structured answer, 2026-10-23: Gesamte Diktierung verwerfen | Aktualisierter Vertrag und Live-Recheck definieren Übergangszustände, Fokus, lokalisierte Namen und bestehende Tokens. Ersetzt die generische Textbutton-Gestaltung der Diktierung aus SIDEKICK-012/026. |
| SIDEKICK-030 | SIDEKICK | Ohne Stream-Callback wird Voice nicht angezeigt; eine zusätzliche Ausblend-Property ist unnötig. Die Komponente übernimmt native Aufnahme/Tracks/UI, der Consumer weiterhin Verbindung und Transport. Die vorhandene voice-Konfiguration bleibt optional; nur onStream ist darin erforderlich, state und onEnd werden optional. | CONFIRMED | User structured answer, 2026-10-23: ohne Callback nicht anzeigen; technical simplification within requested existing interface | state startet ohne Angabe bei idle; nach Stream-Übergabe ist ohne Consumer-Status keine bestätigte Verbindung behauptet. Bestehende vollständige Konfigurationen bleiben kompatibel. |
| SIDEKICK-032 | SIDEKICK | `--sk-chip-border` verwendet den bestätigten Source-Wert `rgba(0, 0, 0, 0.1)` im Light Mode und `rgba(255, 255, 255, 0.16)` im Dark Mode. | CONFIRMED | User instruction, 2026-11-25 | `.theme-auto` muss je nach aktivem Color Mode denselben Wert wie das zugehörige Theme verwenden. |
| SIDEKICK-033 | SIDEKICK | `--sk-input-border` verwendet trotz der zuvor bestätigten AA-Korrektur den Source-Wert `rgba(0, 0, 0, 0.04)` im Light Mode und `rgba(255, 255, 255, 0.08)` im Dark Mode. | CONFIRMED | User instruction, 2026-11-25: „Mach trotzdem“ | Ersetzt SIDEKICK-027 ausschließlich für `--sk-input-border`; `--sk-chip-border` und `--sk-placeholder` bleiben von SIDEKICK-027 unberührt. `.theme-auto` folgt dem aktiven Mode. |
| SIDEKICK-034 | SIDEKICK | Während der Diktierung ersetzt eine Live-Amplituden-Wave die Prompt-Chips, Agent-/Modellauswahl und nimmt die gesamte verfügbare Breite zwischen Abbrechen und den Diktieraktionen ein. Sie folgt der Canvas-Wave aus `/dev/chayns-threads` einschließlich geglätteter Pegelbalken und Verlauf, übernimmt die Textfarbe, friert bei Pause ein und läuft bei Start/Ende aus. Im inaktiven Zustand zeigt die Mikrofonaktion ein normales Mikrofon; während laufender Aufnahme zeigt sie ein durchgestrichenes Mikrofon; im pausierten Zustand zeigt sie ein normales Mikrofon. Für die Audioanalyse wird neben SpeechRecognition ein separater `getUserMedia`-Stream geöffnet und über optionale `dictation.onStream` / `dictation.onEnd` Callbacks verfügbar gemacht. MessageComposer besitzt den Stream und stoppt Tracks/Analyse bei Ende, Abbruch, Fehler oder Unmount; beide APIs sind Voraussetzung, ein Capture-Fehler beendet die Diktierung. | CONFIRMED | User decisions and technical delegation, 2026-11-25 | Technische Detailwerte: Web Audio API `AudioContext` + `AnalyserNode` (FFT 256), RMS-Level mit Glättung, 24-CSS-px-hoher Canvas mit dynamischer Breite; Bar-Anzahl wird aus der gemessenen Canvas-Breite wie in `/dev/chayns-threads` berechnet. Diktat-Stream erst nach erfolgreicher Analyse an Consumer melden. `onEnd` einmal nach Cleanup. |

| SIDEKICK-035 | SIDEKICK | MessageComposer rendert die Core-Komponente `Attachment` direkt aus strukturierten Datei-Items; jedes Item kann eigene `onDownload`- und `onRemove`-Aktionen tragen. SideKickInput reicht dieselben Items an MessageComposer weiter. Der Consumer besitzt Auswahl, Upload, Download und Aktualisierung der kontrollierten Attachment-Liste. | CONFIRMED | User input and structured answer, 2026-12-09 | API, Darstellung und Labels folgen ATTACHMENT-001-004. Entfernen aktualisiert die Consumer-Liste; Draft-Snapshots behalten nur geordnete IDs. |

Diese bestätigten Teilentscheidungen ersetzen keine komponentenspezifische READY-Bewertung.

## SearchBox

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| SEARCH-001 | SEARCH | SearchBox ist ein generisches Core-Control. Es ist vollständig kontrolliert: Die Anwendung liefert `selectedItems` für die Badges im Eingabefeld sowie `suggestions` für das Dropdown. `onSelect` und `onRemove` signalisieren Änderungen; die Anwendung aktualisiert anschließend `selectedItems`. | CONFIRMED | User decision, 2026-10-15 | Öffentliche API und Event-Reihenfolge spezifizieren. |
| SEARCH-002 | SEARCH | Der eingegebene Text ist über `inputValue` und `onInputValueChange` kontrolliert und dient ausschließlich dazu, die extern gelieferten Vorschläge zu filtern; Freitext wird nicht als Badge übernommen. | CONFIRMED | User decision, 2026-10-15 | Debouncing und asynchroner Lade-/Fehlervertrag bleiben Application-Verantwortung. |
| SEARCH-003 | SEARCH | Der bereits lokalisierte `placeholder` steht dauerhaft vor dem ersten ausgewählten Badge. Das Dropdown öffnet bei Fokus im Eingabefeld und während der Eingabe, sofern Vorschläge vorhanden sind. | CONFIRMED | User decision, 2026-10-15 | Semantik und Leerzustandsverhalten spezifizieren. |
| SEARCH-004 | SEARCH | Das Aktivieren eines nicht ausgewählten Vorschlags ruft `onSelect` auf und schließt das Dropdown unmittelbar danach. Bereits ausgewählte Vorschläge bleiben sichtbar, sind als ausgewählt markiert und nicht erneut aktivierbar. | CONFIRMED | User decision, 2026-10-15 | Ausgewählter State und Dropdown-Reopen spezifizieren. |
| SEARCH-005 | SEARCH | Anwendungen liefern `suggestions` und `selectedItems` als `{ id: string; item: T }`-Einträge und rendern deren Inhalte über `renderSuggestion(item)` beziehungsweise `renderSelectedItem(item)`. `getItemLabel(item)` und `getRemoveItemLabel(item)` liefern die zugänglichen Item- und Remove-Namen. | CONFIRMED | User decision, 2026-10-15 | Generische Item-Typen und Slot-Vertrag spezifizieren. |
| SEARCH-006 | SEARCH | Badges besitzen eine sichtbare Remove-Schaltfläche; Backspace entfernt bei leerem Eingabefeld das zuletzt ausgewählte Badge. SearchBox gibt keine zusätzliche Live-Region-Ansage für Auswahl oder Entfernung aus. | CONFIRMED | User decision, 2026-10-15 | Backspace-Fokus und Status-Semantik spezifizieren. |
| SEARCH-007 | SEARCH | SearchBox verwendet das editierbare ARIA-Combobox-Muster: ArrowUp/ArrowDown markieren Vorschläge, Enter aktiviert den markierten Vorschlag, Escape schließt das Dropdown, Tab übernimmt keine Auswahl. `aria-label` oder `aria-labelledby` ist für das Eingabefeld erforderlich; der Placeholder ist kein Accessible Name. | CONFIRMED | User decision, 2026-10-15 | ARIA-Beziehungen und DOM-Owner spezifizieren. |
| SEARCH-008 | SEARCH | Außenklick, Escape und Tab schließen das Dropdown und erhalten den normalen Fokusfluss. Nach Auswahl bleibt der Fokus im Eingabefeld. Eine sichtbare, bereits lokalisierte `suggestionsLabel`-Überschrift ist optional; ohne sie rendert SearchBox keine Überschrift. | CONFIRMED | User decision, 2026-10-15 | Focus- und Überschriftenbeziehung spezifizieren. |
| SEARCH-009 | SEARCH | Ein innerhalb einer ausgewählten SearchBox-Badge gerenderter Core Avatar verwendet die kompakte Chip-Größe `--k24`; Avataren in Vorschlagszeilen bleiben davon unberührt. | CONFIRMED | User decision, 2026-10-15 | SearchBox Specification aktualisiert. |
| SEARCH-010 | SEARCH | Ausgewählte SearchBox-Badges verwenden `--k5` Block- und Inline-Start-Padding sowie `--k8` Inline-End-Padding; ihr Slot-Inhalt ist vertikal mittig ausgerichtet. | CONFIRMED | User decision, 2026-10-15 | SearchBox Specification aktualisiert. |
| SEARCH-011 | SEARCH | Elemente innerhalb des Slots einer ausgewählten SearchBox-Badge, insbesondere Avatar und Text, sind durch `--k4` getrennt. | CONFIRMED | User decision, 2026-10-15 | SearchBox Specification aktualisiert. |

## Layout Components

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| LAYOUT-001 | LAYOUT | Layout darf generischen Panel-, Reihenfolge- und Drag-/Resize-Zustand verwalten. | CONFIRMED | Architecture | |
| LAYOUT-002 | LAYOUT | Layout darf Core-Komponenten verwenden. | CONFIRMED | Architecture | |
| LAYOUT-003 | LAYOUT | Produktübergreifende App-, Grid- und Workspace-Layouts werden zentral abgebildet. | CONFIRMED | Architecture, Vision | |
| LAYOUT-004 | LAYOUT | Komplexe Layout-Designregeln benötigen eine eindeutige DesignSystem-Beschreibung. | SUPERSEDED | User decision, 2026-09-21 | Superseded by LAYOUT-005/006: AppLayout is a generic product-independent shell contract. |
| LAYOUT-005 | LAYOUT | AppLayout ist eine wiederverwendbare Layout-Komponente für 64px-Header, linke Navigation und Content-Fläche; sie enthält keine Routing-, Business- oder Persistenzlogik. | CONFIRMED | AppLayout specification, User input | |
| LAYOUT-006 | LAYOUT | AppLayout erhält Logo-URL, rekursive Items, `onClick(id)`, optionales `activeItemId` und Consumer-`children`; Header-Aktionen sind zunächst nicht Teil der API. | CONFIRMED | AppLayout specification, User input | |
| LAYOUT-007 | LAYOUT | Parent- und Child-Navigationseinträge sind jeweils klickbar; Items sind rekursiv. | CONFIRMED | User input | Disclosure- und Dual-Action-Semantik separat klären. |
| LAYOUT-008 | LAYOUT | Sidebar-Collapse unterstützt interne Standardsteuerung und optional kontrollierte Steuerung; der Toggle sitzt unten links. | CONFIRMED | User input | |
| LAYOUT-009 | LAYOUT | Logo wird als Bild- oder SVG-URL übergeben; `items[].icon` ist ein Font-Awesome-String. | CONFIRMED | User input | Exaktes Stringformat und Rendergrenze offen. |
| LAYOUT-010 | LAYOUT | Aktiver Navigationseintrag wird über `activeItemId` von außen geliefert. | CONFIRMED | User input | Verhalten aktiver Ancestors und Disclosure offen. |
| LAYOUT-011 | LAYOUT | Die AppLayout-Implementierung bleibt blockiert, bis Semantik, Tokens, Responsive-Verhalten und Accessibility eindeutig bestätigt sind. | CONFIRMED | Component Implementation Readiness Gate | |
| LAYOUT-012 | LAYOUT | AppLayout verwendet denselben Font-Awesome-Vertrag wie IconButton: `fa-*`-Name; Regular ist der Ruhezustand, Solid wird bei Interaktion verwendet. | CONFIRMED | IconButton contract, User input | |
| LAYOUT-013 | LAYOUT | Parent-Items verwenden einen separaten nativen Action-Button und Disclosure-Button; Action löst `onClick(id)` aus, Disclosure ändert nur den offenen Zustand. | CONFIRMED | User input, AppLayout specification | |
| LAYOUT-014 | LAYOUT | Die Sidebar bleibt auf kleinen Viewports eine feste linke Spalte; eine automatische Overlay-/Drawer-Variante ist nicht Teil der Implementierung. | CONFIRMED | User input | |
| LAYOUT-015 | LAYOUT | Eingeklappte Items bleiben tastaturerreichbar und behalten ihren Accessible Name; nur sichtbare Labels werden ausgeblendet. | CONFIRMED | User input | |
| LAYOUT-016 | LAYOUT | Das Logo ist dekorativ und wird mit leerem `alt` gerendert. | CONFIRMED | User input | |
| LAYOUT-017 | LAYOUT | Collapse- und Expand-Labels werden als lokalisierbare Pflicht-Props übergeben. | CONFIRMED | User input, Internationalization | |
| LAYOUT-018 | LAYOUT | AppLayout wird als `@chayns-ui/layout` mit React- und `@chayns-ui/core`-Peer-Dependencies veröffentlicht. | CONFIRMED | User input | |
| LAYOUT-019 | LAYOUT | AppLayout animiert den Wechsel zwischen expandierter und eingeklappter Sidebar über `grid-template-columns`; die Content-Fläche verschiebt sich synchron. | CONFIRMED | User input | AppLayout-spezifische Motion-Ausnahme. |
| LAYOUT-020 | LAYOUT | Tabs ist als Layout-Komponente mit einem `tabs`-Array vorgesehen; jeder Eintrag liefert `icon`, `name`, `isActive`, `onClick` und `content`. | CONFIRMED | User input, Tabs specification | Specification remains blocked until interaction details are confirmed. |
| LAYOUT-021 | LAYOUT | Der aktive Tab inklusive optionalem Remove-Control verwendet als durchgehende Fläche `--surface` mit gemeinsamer oberer Rundung und `--accent` als Text-/Icon-Farbe; inaktive Tabs und Remove-Controls verwenden eine 10%-`--surface`-Überlagerung und den kontrastberechneten `--on-accent`-Text-/Icon-Token. Das Remove-Icon ist kleiner. Tab-Leiste und Add-Button bleiben transparent. | CONFIRMED | User input, token catalogue | No additional active indicator is used; geometry follows the implemented token contract. |
| LAYOUT-022 | LAYOUT | Tabs rendert ausschließlich den Inhalt des aktiven Eintrags. | CONFIRMED | User input, Tabs specification | Behavior for zero or multiple active entries remains open. |
| LAYOUT-023 | LAYOUT | Tabs verwendet das ARIA-Tabs-Pattern mit Pfeiltasten-Navigation, Roving Tabindex, native Buttons als Aktivierungselemente und automatischer Aktivierung; Pfeilnavigation ist zyklisch und Home/End springen an den Anfang beziehungsweise das Ende. | CONFIRMED | User input, Accessibility specification | Invalid active-state handling remains open. |
| LAYOUT-024 | LAYOUT | Die Tabs-Implementierung bleibt blockiert, bis State-Synchronisation, Accessibility, Responsive-Verhalten, Tokens und DOM-Vertrag eindeutig bestätigt sind. | SUPERSEDED | Component Implementation Readiness Gate | Superseded by LAYOUT-027 after Tabs contract confirmation. |
| LAYOUT-025 | LAYOUT | Bei Tabs wird bei keinem aktiven Eintrag der erste Eintrag, bei mehreren aktiven Einträgen der erste aktive Eintrag als Auswahl behandelt. | CONFIRMED | User input, Tabs specification | Verhalten bei nachträglich inkonsistentem Consumer-State bleibt zu prüfen. |
| LAYOUT-026 | LAYOUT | Bei zu wenig verfügbarer Breite blendet Tabs die sichtbaren Namen aus und zeigt nur die Icons; die Namen bleiben als Accessible Names erhalten. | CONFIRMED | User input, Tabs specification | The responsive trigger is a CSS container query. |
| LAYOUT-027 | LAYOUT | Tabs verwendet den bestätigten DOM-, Panel-, Fokus-, State-, Responsive- und Motion-Vertrag aus der Tabs-Spezifikation und ist implementierungsbereit. | CONFIRMED | User input, Tabs specification, Tabs readiness assessment | |
| LAYOUT-028 | LAYOUT | Ein Tab kann optional `onRemove` liefern; dann wird rechts ein `fa-xmark`-Affordance innerhalb desselben nativen Tab-Buttons gerendert. Klick auf das Icon sowie Delete/Backspace bei Fokus lösen `onRemove` aus. | CONFIRMED | User input, Tabs specification | |
| LAYOUT-029 | LAYOUT | Tabs kann optional über `onAdd` und `addLabel` einen separaten `fa-plus`-Button zum Hinzufügen rendern. | CONFIRMED | User input, Tabs specification | |
| LAYOUT-030 | LAYOUT | Der Hover-/Fokus-/Active-Overlay für AppLayout-Navigationseinträge und den Collapse-Button (`color-mix(in srgb, var(--on-accent) …%, transparent)` über `--accent`) wird mit 12% statt 16% `--on-accent`-Anteil gerendert. Bei 16% unterschreitet der resultierende Kontrast zwischen `--on-accent`-Text und der aufgehellten `--accent`-Fläche im Light-Mode 4,5:1 (gemessen 4,3:1, automatisiert per Storybook-a11y-Test erkannt); 12% ergibt rechnerisch 4,66:1 (Light) bzw. 6,85:1 (Dark) und behält damit denselben Overlay-Mechanismus bei. | CONFIRMED | Accessibility Implementation Gate (WCAG 2.2 AA color-contrast), gemessen bei `feature/app-layout`-Merge-Verifikation | Betrifft nur den Mix-Anteil, nicht Token-Werte selbst (`--accent`, `--on-accent` unverändert). |
| LAYOUT-031 | LAYOUT | Tabs verwendet die Compound API `Tabs`, `Tabs.List`, `Tabs.Tab value`, `Tabs.Panel value` und optional `Tabs.Add`; `value`, `defaultValue` und `onValueChange` bilden den kontrollierten beziehungsweise unkontrollierten Auswahlvertrag. | CONFIRMED | Bodywork component finalization plan | Ersetzt die `tabs[]`-API bei der nächsten Spec- und Gate-Revision. |
| LAYOUT-032 | LAYOUT | AppLayout verwendet die Compound API `AppLayout.Header`, `AppLayout.Logo`, `AppLayout.Navigation`, rekursives `AppLayout.Navigation.Item`, `AppLayout.Content` und `AppLayout.CollapseToggle`; die bisherigen `logo`, `headerContent` und `items[]`-Props entfallen. | CONFIRMED | Bodywork component finalization plan | Bestehende AppLayout-Specification und Gate müssen vor Code-Migration aktualisiert werden. |
| LAYOUT-033 | LAYOUT | Bei einer Tab-Entfernung meldet `Tabs.Tab` den Wert über `onRemove(value)`; der Consumer entfernt den Tab und setzt bei kontrollierter Nutzung selbst den nächsten `value`. Tabs wählt keinen Ersatzwert implizit. | CONFIRMED | User decision, 2026-09-17 | Uncontrolled Entfernen und Focus-Verhalten spezifizieren. |
| LAYOUT-034 | LAYOUT | `AppLayout.Navigation.Item` rendert bei `href` einen nativen Link und ohne `href` einen nativen Button. Parent-Items erhalten unabhängig davon einen separaten Disclosure-Button; beide Modi besitzen denselben rekursiven Children-Vertrag. | CONFIRMED | User decision, 2026-09-17 | Active-, Disclosure-, Native-Prop- und Focus-Vertrag spezifizieren. |
| LAYOUT-035 | LAYOUT | `AppLayout.Navigation.Item` markiert den aktiven Eintrag über ein eigenes `isActive`-Boolean; bei einem Link ergänzt AppLayout `aria-current="page"`. | CONFIRMED | User decision, 2026-09-17 | Visual- und Disclosure-Vertrag spezifizieren. |
| LAYOUT-036 | LAYOUT | Die stabilen Werte von Tabs sind ausschließlich Strings. | CONFIRMED | User decision, 2026-09-17 | |

## Native data tables

| ID | Area | Decision | Status | Source | Scope |
|---|---|---|---|---|---|
| TABLE-001 | CORE | Native reading table with application-controlled column/row descriptors, sorting, selection and pagination. Column widths come from the application. The Bodywork sample uses the source grid. Sorting stays available above compact records at 520px and below. | CONFIRMED | User, 2026-12-03, Bodywork data section | DataTable specification and readiness assessment. |

## Design Tokens

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| TOKEN-001 | TOKEN | Komponenten verwenden nur definierte Tokens und CSS Custom Properties. | CONFIRMED | Architecture, AGENTS.md | |
| TOKEN-002 | TOKEN | Komponenten erfinden keine unspezifizierten Zwischenwerte. | CONFIRMED | Philosophy, AGENTS.md | |
| TOKEN-003 | TOKEN | Allgemeine Abstände nutzen die zentrale Skala `--sp-*`. | CONFIRMED | AGENTS.md | |
| TOKEN-004 | TOKEN | Explizit definierte komponentenspezifische Maß-Tokens sind erlaubt. | CONFIRMED | AGENTS.md | |
| TOKEN-005 | TOKEN | Radien stammen aus einer globalen primitiven Skala. | CONFIRMED | AGENTS.md | |
| TOKEN-006 | TOKEN | Der vollständige Token-Katalog deckt alle Foundation-Kategorien ab und führt unbelegte Einzelwerte ausdrücklich als OPEN-Lücken. Eine Lücke blockiert nur Components, die diesen Wert benötigen; Werte werden nicht geschätzt. | CONFIRMED | User decision, 2026-09-21 | Katalogisierung und Evidence-Transfer fortführen; komponentenrelevante Lücken bleiben Gate-relevant. |
| TOKEN-007 | TOKEN | Globale Motion-Durations- und Easing-Werte werden als Foundation-Primitives definiert und nicht komponentenweise frei erfunden. | CONFIRMED | User decision, 2026-09-21 | Konkrete Werte und DesignSystem-Evidence bleiben Gegenstand von OPEN-023/MOTION-009. |
| TOKEN-008 | TOKEN | Form Controls erhalten einen separaten Foundation-Transfer mit belegten Werten und einem dokumentierten Component-Mapping. Bodywork- und Repository-Evidence bestimmen die Übernahme; fehlende Werte werden nicht geschätzt. | CONFIRMED | User decision, 2026-09-17 | Input-Padding sowie Success-/Warning-Rollen übertragen; weitere Bodywork-Rollen prüfen. |
| TOKEN-009 | TOKEN | Der vollständige Token-Katalog deckt alle Foundation-Kategorien ab: Spacing, Radius, Typography, Color, Border, Shadow, Z-Layer, Motion und Density. Jede konkrete Zuordnung benötigt DesignSystem- oder Repository-Evidence. | CONFIRMED | User decision, 2026-09-21 | TOKEN-006 bleibt für die technische Katalogisierung und Evidence-Übertragung relevant. |
| TOKEN-010 | TOKEN | Belegte Motion-Werte werden als semantische Tokens `--motion-duration-micro`, `--motion-duration-short`, `--motion-duration-medium`, `--motion-duration-long`, `--motion-ease-enter`, `--motion-ease-exit` und `--motion-ease-constant` geführt. | CONFIRMED | User decision, 2026-09-21; DesignSystem token catalogue | Components mappen bestätigte Motion-Patterns auf diese Tokens. |

## Density

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| DENSITY-001 | DENSITY | Globale Nutzerdichten sind S, M und L. | CONFIRMED | AGENTS.md, Architecture | |
| DENSITY-002 | DENSITY | M ist die Standarddichte. | CONFIRMED | AGENTS.md, Architecture | |
| DENSITY-003 | DENSITY | Density stammt aus Nutzer-/Environment-Kontext, nicht je Standardkomponente. | CONFIRMED | Architecture | |
| DENSITY-004 | DENSITY | Standard-Core besitzt keine lokale S/M/L-size-Property. | CONFIRMED | AGENTS.md | |
| DENSITY-005 | DENSITY | Lokale Größen sind nur als explizite Komponentenvarianten erlaubt. | CONFIRMED | AGENTS.md, Architecture | |
| DENSITY-006 | DENSITY | Avatar und Icon sind Beispiele möglicher expliziter lokaler Größen. | CONFIRMED | AGENTS.md | Vollständige Liste im DesignSystem prüfen. |

## Color and Theme

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| COLOR-001 | COLOR | Theme-Inputs umfassen Primary/Accent, Mode, Density, Kontrast, Deficiency und Reduced Motion. | CONFIRMED | AGENTS.md, Architecture | |
| COLOR-002 | COLOR | Core kennt nur resultierende Tokens und Zustände, nicht deren fachliche Herkunft. | CONFIRMED | Architecture | |
| COLOR-003 | COLOR | Die Primärfarbe ist Eingabe für semantische Farb-Tokens. | CONFIRMED | Architecture | |
| COLOR-004 | COLOR | Die verwendete Accent-Farbe darf für Accessibility/Kontrast kalibriert werden. | CONFIRMED | AGENTS.md, Architecture | |
| COLOR-005 | COLOR | Nutzbarkeit und WCAG gehen vor exakter Farbübereinstimmung. | CONFIRMED | AGENTS.md, Architecture | |
| COLOR-006 | COLOR | Die Theme-Resolver-Implementierung liegt im Tokens-Package. Der Resolver verarbeitet nur bestätigte globale Theme-/Environment-Eingaben und erzeugt semantische CSS-Tokens; Core Components berechnen keine Theme-Werte selbst. | CONFIRMED | User decision, 2026-09-21 | Resolver-Schnittstelle und bestätigte Eingabematrix dokumentieren. |
| COLOR-007 | COLOR | Theme-/Environment-Eingaben werden global durch Host oder Anwendung gesetzt, damit sie das Design der gesamten Anwendung konsistent verändern. Lokale Component-Overrides für diese Eingaben sind nicht vorgesehen. | CONFIRMED | User decision, 2026-09-23 | Öffentliche Resolver-Schnittstelle und Scope dokumentieren. |
| COLOR-008 | COLOR | `@chayns-ui/tokens` exportiert `applyTheme(options)` als framework-unabhängige globale API. Sie setzt die bestätigten Klassen ausschließlich auf `document.documentElement`; Aufrufe sind partiell und erhalten nicht übergebene Einstellungen. Die API unterstützt `colorMode` (`light`/`dark`), `density` (`s`/`m`/`l`) und den exklusiven `accessibilityMode` (`standard`/`high-contrast`/`color-deficiency`). Eine frei konfigurierbare Primary-/Accent-Farbe bleibt bis zur bestätigten Token-Ableitung und Kontrastkalibrierung ausgeschlossen. | CONFIRMED | User decisions, 2026-09-23 | Klassen- und API-Vertrag testen und veröffentlichen. |

## Typography

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| TYPE-001 | TYPE | Die Token-Baseline lädt Roboto und Font Awesome 7 vom chayns-CDN. Einzelne React-Komponenten erben die Schriftfamilie. Die Basisgröße auf dem Dokumentelement folgt --fs-body für S/M/L. | CONFIRMED | User decision, 2026-12-03; Architecture | |
| TYPE-002 | TYPE | Die Font Family wird global außerhalb der Komponenten bereitgestellt. | CONFIRMED | Architecture | |
| TYPE-003 | TYPE | Aktuelle Grundlage: Roboto; Roboto Mono für technische Inhalte. | CONFIRMED | Architecture | |
| TYPE-004 | TYPE | Typografieparameter dürfen über Tokens verwendet werden. | CONFIRMED | Architecture | |

## Accessibility

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| A11Y-001 | A11Y | Accessibility ist funktionale Korrektheit. | CONFIRMED | Philosophy, AGENTS.md | |
| A11Y-002 | A11Y | WCAG 2.2 AA ist das Mindestniveau. | CONFIRMED | AGENTS.md | |
| A11Y-003 | A11Y | Bekannte Core-WCAG-Verstöße blockieren die Veröffentlichung. | CONFIRMED | AGENTS.md, Vision | |
| A11Y-004 | A11Y | Core ist vollständig per Tastatur bedienbar. | CONFIRMED | AGENTS.md | |
| A11Y-005 | A11Y | Screenreader, sichtbarer Fokus und Fokusführung sind verpflichtend. | CONFIRMED | AGENTS.md | |
| A11Y-006 | A11Y | Informationen werden nicht ausschließlich über Farbe vermittelt. | CONFIRMED | Philosophy | |
| A11Y-007 | A11Y | Eine Core-, Layout- oder Business-Komponente darf nur implementiert oder als fertig betrachtet werden, wenn ihre relevanten Accessibility-Anforderungen eindeutig spezifiziert und prüfbar sind. Mehrdeutige Interaction Patterns blockieren die Implementierung bis zur dokumentierten Klärung. | CONFIRMED | Planning | Accessibility, Component Development Standard, Quality Gates |

## Motion

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| MOTION-001 | MOTION | Animation erklärt Zustandsänderungen und ist kein Selbstzweck. | CONFIRMED | Philosophy | |
| MOTION-002 | MOTION | CSS-Animationen nutzen nur `transform` und `opacity`. | CONFIRMED | AGENTS.md | |
| MOTION-003 | MOTION | `grid-template-rows` ist die Ausnahme für dynamische Höhenübergänge. | CONFIRMED | AGENTS.md, Architecture | |
| MOTION-004 | MOTION | Andere animierte Layout-Eigenschaften sind ausgeschlossen. | CONFIRMED | AGENTS.md | |
| MOTION-005 | MOTION | Listen-Einfügen, -Entfernen und Filter-Ausblendungen nutzen die kurze DesignSystem-Dauer. | CONFIRMED | Planning | |
| MOTION-006 | MOTION | Nicht notwendige Animationen entfallen bei `prefers-reduced-motion`. | CONFIRMED | AGENTS.md | |
| MOTION-007 | MOTION | Notwendige Animationen wie Loading-Spinner dürfen bestehen bleiben. | CONFIRMED | AGENTS.md | |
| MOTION-008 | MOTION | Motion-Umsetzung priorisiert Rendering-Performance. Animationen laufen ausschließlich über compositor-fähige Properties (`transform`, `opacity`); layout-triggernde Properties sind nur als explizit dokumentierte, seltene Einzel-Element-Ausnahme zulässig (aktuell `grid-template-rows` für Accordion gemäß MOTION-003 sowie `grid-template-columns` für den AppLayout-Sidebar-Collapse gemäß LAYOUT-019). JS-Bibliotheken oder -Muster, die Layout aus mehreren Elementen pro Frame lesen/schreiben (u. a. FLIP, Motion/Framer-Motion `layout`-Prop), sind nicht zulässig. Notwendige Animationen werden dadurch nicht weggelassen, sondern performant gelöst; eine Performance-Schwachstelle in chayns UI reproduziert sich sonst in jedem Consumer-Projekt. Jede weitere layout-triggernde Komponenten-Ausnahme über die zwei genannten hinaus benötigt eine eigene dokumentierte Performance-Prüfung nach diesem Muster, keine stillschweigende Erweiterung. | CONFIRMED | User decision (Performance-Mandat), baut auf MOTION-002/003/004 auf | |
| MOTION-009 | MOTION | Motion-Duration und Easing werden als globale Foundation-Primitives definiert; Component Specifications wählen daraus und erfinden keine lokalen Werte. | CONFIRMED | User decision, 2026-09-21 | Konkrete Werte sind in TOKEN-010 und dem Token Catalogue belegt. |
| MOTION-010 | MOTION | Reduced Motion wird über `prefers-reduced-motion` im CSS umgesetzt. Nicht notwendige Motion entfällt; notwendige Motion bleibt nur bei bestätigter pattern-spezifischer Begründung bestehen. | CONFIRMED | User decision, 2026-09-21 | Components dokumentieren relevante Reduced-Motion-Zustände. |

## Buttons and Actions

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| BUTTON-001 | BUTTON | Ein Action Scope enthält höchstens eine Primary Action. | CONFIRMED | AGENTS.md | |
| BUTTON-002 | BUTTON | Beispiele für Scopes: Page, Card, Dialog, Drawer, Formular, Wizard Step, Accordion-Inhalt. | CONFIRMED | AGENTS.md | |
| BUTTON-003 | BUTTON | Action Scopes sind semantisch, nicht rein aus dem DOM ableitbar. | CONFIRMED | AGENTS.md | |
| BUTTON-004 | BUTTON | Danger markiert destruktive, nicht nur unwiderrufliche Aktionen. | CONFIRMED | AGENTS.md | |
| BUTTON-005 | BUTTON | Aktionen sind Buttons, Navigation ist Links. | CONFIRMED | AGENTS.md | |
| BUTTON-016 | BUTTON | Button, IconButton und SplitButton verwenden den gemeinsamen exportierten Variantensatz `primary`, `outline`, `ghost`, `danger`; die Runtime-Repräsentation ist `BUTTON_VARIANTS`. | CONFIRMED | Composition/Compound API rework plan, BUTTON-006 | Icon-Namen bleiben der offenen `fa-${string}`-Konvention unterworfen. |

## Icons

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| ICON-001 | ICON | Interaktive Icons: Regular in Ruhe, Solid bei Hover/Active. | CONFIRMED | AGENTS.md | |
| ICON-002 | ICON | Informative Icons bleiben Regular. | CONFIRMED | AGENTS.md | |
| ICON-003 | ICON | Fehlende Paare verwenden die verfügbare Variante konsistent. | CONFIRMED | AGENTS.md | |
| ICON-004 | ICON | Public Core Icon renders a plain inherited-size/color glyph; interactive defaults true for direct Regular/Solid hover, interactive=false locks informative Regular, and optional active explicitly controls weight. Native span props/ref and optional localized aria-label are supported; unlabelled icons are decorative. Brands/custom icons keep their available appearance. All library-owned Core/Layout/Business icon rendering migrates to this shared basis while preserving control states. | CONFIRMED | User answers, 2026-12-09 | Icon specification/readiness define the bounded migration; no new font, token, dependency or action semantics. |

## Inputs / Form Controls

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| INPUT-001 | INPUT | Floating Labels sind Teil der Input-Komponente. | CONFIRMED | AGENTS.md | |
| INPUT-002 | INPUT | Help Text, Error und Counter sind definierte Control-Slots. | CONFIRMED | AGENTS.md | |
| INPUT-003 | INPUT | Entwickler liefern Inhalte; chayns UI verantwortet Position, Layout und Accessibility. | CONFIRMED | AGENTS.md | |
| INPUT-004 | INPUT | Die öffentliche Form-Control-Composition/API ist offen. | SUPERSEDED | AGENTS.md | Superseded by INPUT-005 and INPUT-006. |
| INPUT-005 | INPUT | TextField und TextArea benötigen immer ein sichtbares `label`; eine ausschließlich programmatiche Benennung ist für diese initialen Komponenten nicht vorgesehen. | SUPERSEDED | User decision, 2026-09-17 | Superseded by INPUT-011. |
| INPUT-006 | INPUT | TextField und TextArea erhalten Help Text, Error und Counter als direkte öffentliche Props. Die Komponenten verantworten ihre Position, lokale ID-Beziehungen und die korrekte Verknüpfung mit dem nativen Control. | CONFIRMED | User decision, 2026-09-17 | Exakte Prop-Typen, Priorität und Counter-Semantik in den Component Specifications festlegen. |
| INPUT-007 | INPUT | Checkbox und Switch benötigen immer ein sichtbares `children`-Label; eine ausschließlich programmatiche Benennung ist für diese initialen Komponenten nicht vorgesehen. | CONFIRMED | User decision, 2026-09-17 | |
| INPUT-008 | INPUT | RadioGroup benötigt für native Form-Übermittlung ein Pflicht-`name`; die Gruppe gibt ihn an ihre Radios weiter. | CONFIRMED | User decision, 2026-09-17 | |
| INPUT-009 | INPUT | `counter` ist ein bereits aufgelöster `ReactNode`; TextField und TextArea berechnen im initialen Vertrag keinen Zeichen-Zähler aus `value` oder `maxLength`. | CONFIRMED | User decision, 2026-09-17 | |
| INPUT-010 | INPUT | Help Text und Error bleiben bei gleichzeitigem Vorkommen sichtbar und sind beide mit dem nativen Control verknüpft; bei Error setzt die Komponente zusätzlich `aria-invalid`. | CONFIRMED | User decision, 2026-09-17 | Verknüpfungsreihenfolge und Live-Region in der Specification festlegen. |
| INPUT-011 | INPUT | TextField und TextArea besitzen keinen eigenen `label`-Prop und kein Floating-Label. Sie leiten den nativen `placeholder` direkt weiter. Für eine zugängliche Benennung verwenden Consumer kompatible `aria-label`- oder `aria-labelledby`-Props. | SUPERSEDED | User decision, 2026-09-17 | Superseded by INPUT-012. |
| INPUT-012 | INPUT | TextField und TextArea besitzen keinen eigenen `label`-Prop. Ihr öffentlicher `placeholder` ist die Bodywork-Floating-Beschriftung: leer im Control, bei Fokus oder Inhalt verkleinert auf der oberen Border. Die Komponente verknüpft sie als natives `label` mit dem Control; der intern verwendete Leerzeichen-Placeholder dient ausschließlich `:placeholder-shown`. | CONFIRMED | User decision, 2026-09-17 | Die Bodywork-Beispiele „Suche (Pill)“ gehören nicht zu diesen Komponenten. |
| INPUT-013 | INPUT | TextField unterstützt Passwortfelder über den nativen `type="password"`-Wert und passende native Passwort-Attribute wie `autoComplete`. Es gibt dafür keine eigene Toggle- oder Sichtbarkeits-API. | CONFIRMED | Composition/Compound API rework plan, 2026-09-21 | Eine Passwortsichtbarkeit darf erst mit eigener bestätigter API eingeführt werden. |
| COMBO-001 | COMBO | ComboBox ist ein nicht editierbares Button- und Listbox-Control mit Popup-Optionen. | CONFIRMED | User decision, 2026-09-29 | Supersedes the editable native-input contract. |
| COMBO-002 | COMBO | ComboBox verwendet `ComboBox.Option` als Compound Child mit React Context; Option besitzt einen eindeutigen string `value` und sichtbare `children`. | CONFIRMED | User decision, 2026-09-21 | Parent, Context, DOM-/Ref-Owner und Accessibility-Vertrag sind in der Specification festzuhalten. |
| COMBO-003 | COMBO | ComboBox filtert Optionen, erlaubt freien Text, stellt bei Escape den letzten bestätigten Text wieder her und committed den aktuellen Text bei Blur. | SUPERSEDED | User decision, 2026-09-29 | Superseded by the non-editable Button/Listbox contract. |
| COMBO-004 | COMBO | ComboBox verwendet ohne `multiple` string-basierte `value`-/`defaultValue`-Props und `onValueChange(value: string)`; mit `multiple` arbeitet sie mit ausgewählten `ComboBox.Option`-Elementen. | SUPERSEDED | User decision, 2026-09-21 | Superseded by COMBO-005. |
| COMBO-005 | COMBO | ComboBox unterstützt Single-Select und Multi-Select über `multiple?: boolean`; im Multi-Select liefern `value`/`defaultValue` und `onValueChange` die ausgewählten `ComboBox.Option`-Elemente. | CONFIRMED | User decision, 2026-09-21 | Bodywork `#picker` und `tobit-ds.css` geprüft 2026-09-21. |
| COMBO-006 | COMBO | Der Auslöser ist ein nativer Button mit sichtbarem Floating-Label oder programmatichem Accessible Name. Single-Select zeigt das ausgewählte Label oder den Platzhalter; Multi-Select zeigt ausgewählte Labels kommagetrennt oder den Platzhalter. Er verwendet einen Pointer-Cursor. | CONFIRMED | User decision, 2026-09-29 | Native Button props and ref target the trigger. |
| COMBO-007 | COMBO | Der Auslöser öffnet mit Enter, Leertaste, Alt+ArrowDown sowie ArrowDown und ArrowUp. Beim Öffnen liegt der Fokus auf der ersten ausgewählten Option, sonst der ersten Option. Optionen verwenden das Listbox-Pattern mit `role="option"`, roving `tabIndex` und `aria-selected`; keine Option wird gefiltert oder bei vorhandener Auswahl ausgeblendet. | CONFIRMED | User decision, 2026-09-29 | Remaining keyboard boundary and focus-return rules require specification. |
| COMBO-008 | COMBO | Jede Auswahl schließt das Popup in Single- und Multi-Select und stellt den Fokus auf den Trigger zurück. Escape schließt und stellt den Fokus auf den Trigger zurück; ein Klick außerhalb schließt und folgt dem normalen Pointer-Fokus. Tab und Shift+Tab schließen ohne Fokusmanipulation und folgen der normalen Tab-Reihenfolge. Deaktivierte Optionen bleiben sichtbar, sind nicht fokussierbar und nicht wählbar. | CONFIRMED | User decision, 2026-09-29 | Keyboard boundary behavior requires specification. |
| COMBO-010 | COMBO | ArrowUp und ArrowDown navigieren in der geöffneten Listbox zyklisch durch fokussierbare Optionen; Home und End fokussieren die erste beziehungsweise letzte fokussierbare Option. | CONFIRMED | User decision, 2026-09-29 | |
| COMBO-009 | COMBO | Ohne sichtbaren Platzhalter benötigt ComboBox zwingend `aria-label` oder `aria-labelledby` als Accessible Name. | CONFIRMED | User decision, 2026-09-29 | Prop ownership requires specification. |
| COMBO-011 | COMBO | Die Listbox wird in ein Portal zu `document.body` gerendert und mit `--k4` Abstand an der Unterkante des Triggers ausgerichtet. Breite und Position folgen dem Trigger. Bodywork bestimmt Eintritt, Austritt, Feder, Ursprung oben links und negativen `--motion-shift-s`. Bei Reduced Motion bleibt die reine Überblendung. | CONFIRMED | User decision, 2026-12-03; Bodywork | |
| COMBO-012 | COMBO | Der im Trigger dargestellte ausgewählte Wert beziehungsweise Platzhalter wird bei nicht verfügbarem Platz einzeilig mit Ellipse gekürzt. | CONFIRMED | User decision, 2026-09-29 | Gilt für Single- und Multi-Select. |
| BADGE-001 | BADGE | Badge ist ein Status-Element mit dekorativer Standardsemantik; `aria-label` setzt `role="status"`. Die bestätigten Tones sind `neutral`, `accent`, `success`, `warning`, `danger`; Größen sind `sm` und `md`. | CONFIRMED | User decision, 2026-09-21 | Bodywork `#status` und `tobit-ds.css` geprüft 2026-09-21. |
| BADGE-002 | BADGE | Badge bleibt statisch und besitzt keine Remove-Aktion. Interaktive oder entfernbare Tags und Chips benötigen einen eigenen, separat spezifizierten Vertrag. | SUPERSEDED | User decision, 2026-09-21 | Ersetzt die frühere BADGE-002-Entscheidung, nachdem Bodywork die Status-Badge ausdrücklich von interaktiven Chips trennt. |
| BADGE-003 | BADGE | Die bestehende Status-Badge übernimmt Bodywork .tr.badge-anim: Hover -2px, saturate(1.18), geprüfter Schatten 0 5px 12px -5px rgba(16,40,46,.3); transform 150ms und übrige .tr-Eigenschaften 200ms ease. Reduced Motion unterdrückt Lift/Transitions. Kein Druck-Effekt, keine Aktions- oder neue Icon-API; Consumer-Inhalte bleiben Consumer-verantwortet. | CONFIRMED | Explicit user correction; live Bodywork #status / tobit-ds.css checked 2026-10-06 | Interactive Chip, Tag and Filter require their own confirmed READY scope. |
| DESIGN-011 | DESIGN | Für vorhandene Bodywork-Komponenten sind alle dargestellten Geometrien, Tokens, Zustände, responsiven Darstellungen und Übergänge verbindlich und exakt zu prüfen. Browser-Default-Verhalten gilt nur, soweit Bodywork keine Darstellung oder Interaktion definiert. | CONFIRMED | User decision, 2026-09-17 | Abweichungen benötigen eine dokumentierte chayns-UI-Decision. |

## Selection Controls

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| RADIO-001 | RADIO | RadioGroup verwendet `value`, `defaultValue` und `onValueChange`; `RadioGroup.Radio` besitzt den eigenen `value`, während RadioGroup den gemeinsamen nativen `name` verantwortet. | CONFIRMED | User decision, 2026-09-17 | Native-Prop-, Label-, Disabled- und Group-Accessibility-Vertrag spezifizieren. |
| RADIO-002 | RADIO | RadioGroup.Radio benötigt immer ein sichtbares `children`-Label. | CONFIRMED | User decision, 2026-09-17 | |
| RADIO-003 | RADIO | RadioGroup benötigt ein sichtbares `label`; es wird als native `legend` gerendert. | CONFIRMED | User decision, 2026-09-17 | |
| SEGMENT-001 | SEGMENT | SegmentedControl ist eine Single-Selection-`radiogroup`. `SegmentedControl.Segment` rendert einen nativen Button mit `role="radio"` und verwendet Roving Focus. | CONFIRMED | User decision, 2026-09-17 | Keyboard-, State-, Native-Prop- und Label-Vertrag spezifizieren. |
| SEGMENT-002 | SEGMENT | SegmentedControl.Segment benötigt immer ein sichtbares `children`-Label. | CONFIRMED | User decision, 2026-09-17 | |
| SEGMENT-003 | SEGMENT | SegmentedControl benötigt ein sichtbares `label`; eine Auswahl wird über `value` (controlled) oder `defaultValue` (uncontrolled) verpflichtend festgelegt. | CONFIRMED | User decision, 2026-09-17 | |
| SEGMENT-004 | SEGMENT | Eine optionale `activeLabelOnly`-Darstellung zeigt nur das Label des aktiven Segments, sonst Icons. Alle Segmente benötigen ein Icon. Die Gesamtbreite bleibt beim Auswahlwechsel auch bei unterschiedlich langen Labels konstant; verbleibender Platz steht am Ende. Die bestehenden Segmentabstände, Farben und Radien bleiben erhalten; die abweichende reduzierte Bodywork-Geometrie wird nicht übernommen. Segmentpositionen und Labels werden mit der bestehenden Spring-Dauer und -Kurve animiert, bei Reduced Motion nicht. | CONFIRMED | User decisions and screenshot, 2026-12-07; Bodywork `seg-reduced` checked 2026-12-07 | Specification and readiness assessment. |
| SEGMENT-005 | SEGMENT | In `activeLabelOnly` stellt die Komponente für Segmente mit ausgeblendetem Label selbst einen zugänglichen Tooltip aus dem gerenderten Labeltext bereit, auch bei deaktivierten Segmenten. Diese sind per Pfeiltasten fokussierbar, ändern aber nicht die Auswahl; dafür verwenden sie `aria-disabled` statt nativen `disabled`. Sind alle Segmente deaktiviert, ist das erste Tab-Einstieg. | SUPERSEDED | User decisions, 2026-12-07 | Superseded by SEGMENT-006; accessibility gap remains open. |
| SEGMENT-006 | SEGMENT | Für `activeLabelOnly` bleiben deaktivierte Segmente native `disabled`-Buttons und werden bei der Tastaturnavigation übersprungen; sie erhalten keinen Tooltip. Jedes Segment benötigt ein Icon und ein nicht leeres Text-Label. Auch indirekt komponierte Segmente werden unterstützt; ungültige Inhalte lösen einen klaren Fehler aus. | CONFIRMED | User decisions, 2026-12-07 | Specification and readiness assessment. |
| SEGMENT-007 | SEGMENT | Bei begrenzter Breite wird das aktive Label mit Ellipsis gekürzt. Wenn selbst Icons und bestehende Abstände nicht passen, ist das Control horizontal scrollbar. Positions- und Labelanimationen setzen bei schnellem Wechsel ohne Zurückspringen von der aktuellen Darstellung fort; Reduced Motion deaktiviert sie. | CONFIRMED | User decisions, 2026-12-07 | Specification and readiness assessment. |
| SEGMENT-008 | SEGMENT | Statt eines zugänglichen Tooltips soll ausschließlich natives `title` für ausgeblendete beziehungsweise abgeschnittene Labels verwendet werden, ohne zusätzlichen Tastatur-Tooltip. | SUPERSEDED | User decision, 2026-12-07 | Superseded by SEGMENT-009. |
| SEGMENT-009 | SEGMENT | `activeLabelOnly` verwendet für inaktive aktivierte Segmente und abgeschnittene aktive Labels den zugänglichen Tooltip. Das vollständige Label bleibt der Accessible Name; derselbe Text wird nicht zusätzlich als Beschreibung angesagt. Deaktivierte Segmente erhalten keinen Tooltip. | CONFIRMED | User decisions, 2026-12-07 | Specification and readiness assessment. |

## Banner

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| MESSAGE-004 | MESSAGE | Banner ist ein eigenständiges, schließbares Bereichs-Muster. Es rendert ein natives `aside`, unterstützt `neutral`, `success`, `warning` und `danger`, optionale dekorative Icons sowie controlled/uncontrolled Sichtbarkeit. Eine Close-Aktion benötigt ein lokalisiertes `closeLabel`. | CONFIRMED | Bodywork `#status`, user rework plan, 2026-09-22 | |

## Accordion

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| ACC-001 | ACC | „Wrapped“ wird nicht als Komponentenlogik verwendet. | SUPERSEDED | AGENTS.md | Superseded by ACC-007 (DesignSystem korrigierte Wrapped). |
| ACC-002 | ACC | Grouped Accordions schließen innerhalb der Gruppe gegenseitig. | CONFIRMED | AGENTS.md | |
| ACC-003 | ACC | Standalone Accordions beeinflussen andere nicht. | CONFIRMED | AGENTS.md | |
| ACC-004 | ACC | Verschachtelung ändert Gruppenverhalten nicht automatisch. | SUPERSEDED | AGENTS.md | Superseded by ACC-008 (Wrapped wird automatisch aus Verschachtelung erkannt). |
| ACC-005 | ACC | Accordion verwendet den aktuellen Bodywork-Disclosure-Effekt. Das Layout rastet ein, der sichtbare Inhalt und verschobene Nachbarn federn über `transform`. Beim Schließen bleibt die Panelhöhe bis zum Ende der Bewegung bestehen. Reduced Motion rastet sofort ein. | CONFIRMED | User decision, 2026-12-03; Bodywork | |
| ACC-006 | ACC | Das DesignSystem beschreibt Grouped vs. Standalone eindeutig. | SUPERSEDED | User decision, 2026-09-21 | Superseded by ACC-007/008: three independent Standalone, Grouped and Wrapped representations. |
| ACC-007 | ACC | Es existieren drei Darstellungen: Standalone (Radius 12), Grouped (gemeinsame Fläche Radius 12, Trennlinien, exklusiv) und Wrapped (Radius 10, kompakter, eingerückt). Quelle ist die korrigierte DesignSystem-Fassung. | CONFIRMED | DesignSystem (korrigiert), User decision | |
| ACC-008 | ACC | Wrapped ist keine eigene Komponente und keine explizite Prop; ein Accordion erkennt per React-Context automatisch, dass es innerhalb eines anderen Accordion liegt, und stellt sich dann als Wrapped dar. Gruppierung (Exklusivität) und Wrapped (Verschachtelung) sind unabhängige Mechanismen. | CONFIRMED | User decision | |
| ACC-009 | ACC | Der Header ist ein nativer `<button aria-expanded aria-controls>`; das Panel ist eine `role="region"` mit `aria-labelledby`; eingeklappter Inhalt wird aus Fokusreihenfolge und A11y-Baum entfernt; Disabled nutzt natives `disabled`. | CONFIRMED | Accordion Specification, Accessibility | |
| ACC-010 | ACC | AccordionGroup besitzt den exklusiven Open-Zustand (controlled `openId` / uncontrolled `defaultOpenId`); ein Standalone-/verschachteltes Accordion besitzt seinen Zustand selbst (controlled `open` / uncontrolled `defaultOpen`). | CONFIRMED | Accordion Specification | |
| ACC-011 | ACC | Der initiale Renderzustand eines Accordion muss ohne sichtbaren Zwischenzustand exakt dem tatsächlichen Open/Closed-State entsprechen; es darf beim ersten Rendering keine kurze visuelle Öffnung mit anschließend animierter Schließung auftreten (kein Motion-FOUC). ACC-010 bleibt unverändert; betroffen ist ausschließlich die technische Erstdarstellung/Transition-Aktivierung. | CONFIRMED | Motion Foundation ("State before animation"), Designer feedback (clarified) | Konkrete technische Umsetzung (z. B. Transition erst nach Mount aktivieren) ist Teil der Implementierung, sobald Accordion im Implementation-Gate freigegeben ist. |
| ACC-012 | ACC | Eine optionale, kontrollierte Suche sitzt im Accordion-Kopf als Geschwisterelement des Disclosure-Buttons. Sie gilt nur für den geöffneten Eintrag. Der Consumer filtert und behält den Suchwert beim Schließen. | CONFIRMED | User decision, 2026-12-03; Bodywork Accordions | |

## Dialogs

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| DIALOG-001 | DIALOG | Dialoge sind nicht nur für Confirm vorgesehen. | CONFIRMED | AGENTS.md | |
| DIALOG-002 | DIALOG | Kleine abgeschlossene Eingaben und Auswahlen sind zulässig. | CONFIRMED | AGENTS.md | |
| DIALOG-003 | DIALOG | Komplexe Workflows gehören in Views oder Drawer. | CONFIRMED | AGENTS.md | |
| DIALOG-004 | DIALOG | Escape entspricht grundsätzlich Cancel. | CONFIRMED | AGENTS.md | |
| DIALOG-005 | DIALOG | Backdrop-Dismiss ist standardmäßig aktiv. | CONFIRMED | AGENTS.md | |
| DIALOG-006 | DIALOG | Backdrop-Dismiss ist deaktivierbar. | CONFIRMED | AGENTS.md | |
| DIALOG-007 | DIALOG | Das DesignSystem bildet den erweiterten Dialog-Einsatz ab. | SUPERSEDED | User decision, 2026-09-21 | Superseded by DIALOG-001/002: dialogs support small closed tasks and short forms. |

## Overlays and Tooltips

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| OVERLAY-001 | OVERLAY | Dropdown, Popover, Context Menu und Select sind unterschiedliche UI-Muster. | CONFIRMED | Planning | |
| OVERLAY-002 | OVERLAY | Alte Meeting-Begriffe definieren keine zukünftige öffentliche API. | CONFIRMED | Planning | |
| OVERLAY-003 | OVERLAY | Gemeinsame Overlay-Primitives werden separat spezifiziert. | SUPERSEDED | User decision, 2026-09-21 | Superseded by OVERLAY-004: shared technical Core primitive. |
| OVERLAY-004 | OVERLAY | Popup, Dialog, Tooltip und spätere Overlays verwenden eine gemeinsame technische Core-Primitivschicht für Portal, Layer, Outside-Press und Focus-Grundmechanik; ihre öffentliche Semantik bleibt komponentenspezifisch. | CONFIRMED | User decision, 2026-09-21 | Primitive API und Ownership-Matrix spezifizieren. |
| OVERLAY-005 | OVERLAY | Die gemeinsame Overlay-Primitivschicht bleibt intern. Popup, Dialog und Tooltip veröffentlichen nur ihre jeweils bestätigten semantischen APIs. | CONFIRMED | User decision, 2026-09-21 | Interne Ownership und Testgrenzen in den Component Specifications dokumentieren. |
| POPUP-001 | POPUP | `Popup` wird als eigenständige Core-Basis spezifiziert; konkrete Varianten werden separat beschrieben. | CONFIRMED | User decision, 2026-09-14 | |
| POPUP-002 | POPUP | Eine Popup-Listenvariante verwendet pro Eintrag verpflichtend Icon, sichtbaren Text und `onClick`. | CONFIRMED | User decision, 2026-09-14 | |
| POPUP-003 | POPUP | Der Popup-Open-State wird in der initialen Variante unkontrolliert intern verwaltet. | CONFIRMED | User decision, 2026-09-14 | |
| POPUP-004 | POPUP | Nach `onClick`, Escape und Outside-Click schließt die initiale Popup-Variante. | CONFIRMED | User decision, 2026-09-14 | |
| POPUP-005 | POPUP | Die initiale Popup-Listenvariante verwendet Menu-Semantik, Fokus auf den ersten Eintrag, zyklische Pfeiltasten, Tab zum Schließen mit normalem Fokusfluss, Portal-Rendering, bevorzugt Positionierung unterhalb an der Startkante, Flip und Viewport-Clamping sowie `--z-popover: 1000`. | CONFIRMED | User decisions, 2026-09-14 | Weitere Popup-Varianten benötigen eigene Prüfung. |
| POPUP-006 | POPUP | Popup verwendet `Popup.Trigger` als Owner der Trigger-Native-Props und `Popup.Content` als Owner der Overlay-Surface-Native-Props. `PopupList` bleibt die Menu-spezifische Compound-Variante und setzt allein die Menu-ARIA. | CONFIRMED | Bodywork component finalization plan | Popup- und SplitButton-Specifications sowie Gates vor Implementierung aktualisieren. |
| POPUP-007 | POPUP | `Popup.Content` besitzt ohne `PopupList` keine implizite ARIA-Rolle und verschiebt den Fokus nicht. Nur `PopupList` setzt Menu-ARIA und dessen Menu-Fokusmodell. | CONFIRMED | User decision, 2026-09-17 | Dismissal, positioning und generische Content-Verträge spezifizieren. |
| POPUP-008 | POPUP | Popup unterstützt `open`, `defaultOpen` und `onOpenChange`. Escape und Outside-Press schließen standardmäßig und sind jeweils deaktivierbar. | CONFIRMED | User decision, 2026-09-17 | Event- und Focus-Restoration-Vertrag spezifizieren. |
| TOOLTIP-001 | TOOLTIP | Sichtbare Tooltips nutzen eine eigene zugängliche Komponente. | CONFIRMED | AGENTS.md | |
| TOOLTIP-002 | TOOLTIP | `title` darf ergänzend genutzt werden. | CONFIRMED | AGENTS.md | |
| TOOLTIP-003 | TOOLTIP | `title` ersetzt keinen zugänglichen sichtbaren Hinweis. | CONFIRMED | AGENTS.md | |

## Split Button

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| SPLIT-001 | SPLIT_BUTTON | Split Button besteht aus einer linken primären Aktion und einer rechten Aktion zum Öffnen eines Popups. | CONFIRMED | User input, 2026-09-14 | |
| SPLIT-002 | SPLIT_BUTTON | Split Button zählt als eine Primary Action im abgeschlossenen Action Scope; gleichrangige Alternativen gehören in das Popup. | CONFIRMED | AGENTS.md, user input, 2026-09-14 | |
| SPLIT-003 | SPLIT_BUTTON | Der rechte Trigger verwendet die eigenständige Popup-Komponente und verwaltet deren Öffnung initial unkontrolliert. | CONFIRMED | User input, 2026-09-14 | |
| SPLIT-004 | SPLIT_BUTTON | Die linke und rechte Fläche sind getrennte native Buttons; der Trigger erhält `aria-expanded`/`aria-controls`, verwendet den Popup-Menu-Vertrag und leitet seinen Accessible Name über die sichtbare Primärbeschriftung ab. Varianten und Icons verwenden den bestätigten Button-Vertrag. | CONFIRMED | User decisions, 2026-09-14 | |

## AI

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| AI-001 | AI | KI erfindet keine fehlenden Varianten, APIs, Tokens oder Interaktionsregeln. | CONFIRMED | AGENTS.md, Philosophy | |
| AI-002 | AI | Fehlende Entscheidungen werden als offen erkannt und dokumentiert. | CONFIRMED | AGENTS.md, Philosophy | |
| AI-003 | AI | KI-Code bleibt menschlich verständlich und wartbar. | CONFIRMED | Philosophy, Vision | |
| AI-004 | AI | Dokumentation und maschinenlesbare Spezifikationen gehören zum Produkt. | CONFIRMED | Vision, Philosophy | |
| AI-005 | AI | Das maschinenlesbare Komponenten-Specification-Format ist offen. | SUPERSEDED | User decision, 2026-09-21 | Superseded by AI-006: Markdown with schema-validated frontmatter. |
| AI-006 | AI | Markdown bleibt die normative Component Specification. Standardisierte Frontmatter-Felder werden durch ein JSON Schema validiert. | CONFIRMED | User decision, 2026-09-21 | Frontmatter-Felder, Schema-Ablage und Validator im Specification Format festlegen. |
| AI-007 | AI | Ein KI-Agent muss bei implementierungsrelevanter Mehrdeutigkeit stoppen und eine konkrete Klärungsfrage formulieren; eine plausible Annahme oder Best-Guess-Implementierung ist nicht zulässig. | CONFIRMED | Planning | AI Development Rules |

## Markdown Editor

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| MARKDOWN-001 | MARKDOWN_EDITOR | Link-Toolbar öffnet ein Popup mit Text- und URL-Feld (in dieser Reihenfolge) sowie Abbrechen und Speichern; bestehende Links sind bearbeitbar und zusätzlich entfernbar. URL erhält Fokus. Enter speichert; Escape, Outside-Press und Abbrechen verwerfen den Draft. Linktext ist optional und fällt bei leerem Feld auf die URL zurück. Labels kommen über `linkLabels`. Leere URLs und `javascript:`/`data:` sind unzulässig; andere URLs einschließlich relativer, `mailto:` und `tel:` werden unverändert übernommen. | CONFIRMED | User decisions, 2026-11-26 | MarkdownEditor Specification und Readiness aktualisieren; automatisierte und Accessibility-Verifikation durchführen. |

## Distribution

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| DIST-001 | DIST | React-/TypeScript- und CSS-Artefakte sind unabhängig verteilbar. | CONFIRMED | Architecture | |
| DIST-002 | DIST | Es gibt konzeptionell Baseline CSS plus Patch CSS. | CONFIRMED | Architecture | |
| DIST-003 | DIST | Patch CSS enthält nur Änderungen gegenüber der Baseline. | CONFIRMED | Architecture | |
| DIST-004 | DIST | Patches werden grundsätzlich jährlich in eine neue Baseline überführt. | CONFIRMED | Architecture | |
| DIST-005 | DIST | CSS-Patches setzen keine neue nicht unterstützte DOM-Struktur oder API voraus. | CONFIRMED | Architecture | |
| DIST-006 | DIST | Breaking Structural Changes benötigen koordinierte Komponentenänderungen. | CONFIRMED | Architecture | |
| DIST-007 | DIST | ESM-only ist für die künftige JavaScript-Distribution vorgesehen. | CONFIRMED | Meeting | |
| DIST-008 | DIST | Breaking Changes werden in geplanten Major Releases gebündelt. | CONFIRMED | Meeting | |
| DIST-009 | DIST | Vor Majors kann es eine Preview-/Release-Candidate-Phase geben. | CONFIRMED | Meeting | |
| DIST-010 | DIST | Die vorherige Major erhält danach nur kritische Bugfixes. | CONFIRMED | Meeting | |
| DIST-011 | DIST | CSS-Hosting, Cache, Preload und Versionierung liegen beim Consumer beziehungsweise dessen Plattform. Packages liefern versionierte Artefakte und dokumentieren deren Cache-Vertrag. | CONFIRMED | User decision, 2026-09-21 | Consumer-/Package-Artefaktvertrag dokumentieren. |
| DIST-012 | DIST | Milestone 1 liefert die ESM-only Pakete `@chayns-ui/core` und `@chayns-ui/tokens` mit expliziten JavaScript-, Typ- und CSS-Subpath-Exports. | SUPERSEDED | ADR 0002 | Superseded by DIST-015 (JavaScript-Subpath-Exports entfallen; ein Root-Export bleibt, CSS-Subpath-Exports bleiben unverändert bestehen). |
| DIST-013 | DIST | Core-JavaScript ist side-effect-frei; CSS wird ausschließlich über dokumentierte CSS-Exports explizit importiert. | SUPERSEDED | User decision, 2026-09-21 | Superseded by DIST-014/DIST-016 for bundler consumers; explicit CSS artifacts remain available for Node SSR. |
| DIST-014 | DIST | Ziel ist, dass Consumer beim Import einer Komponente nicht zusätzlich manuell deren CSS importieren müssen. Der bestätigte Mechanismus sind bedingte Package-Exports: Bundler erhalten automatisches CSS, während der reine Node-SSR-Pfad CSS-frei und deterministisch bleibt. | CONFIRMED | User decision, 2026-09-21; verified Node `.css`-import constraint | Konkrete Exportbedingungen, Artefaktpfade und Consumer-/SSR-Tests in ADR 0002 und Package-Contracts dokumentieren. |
| DIST-015 | DIST | Automatisches CSS-Loading wird über bedingte Package-Exports angeboten. Ein reiner Node-SSR-Consumer darf weiterhin keine CSS-Datei importieren; dafür bleibt ein expliziter CSS-Artefaktpfad verfügbar. | CONFIRMED | User decision, 2026-09-21 | Supersedes the unconditional explicit-import default in OPEN-007; exact package export conditions remain implementation work. |
| DIST-016 | DIST | Bundler erhalten über die `browser`-/`import`-Bedingungen automatisch CSS; der Node-/SSR-Pfad bleibt CSS-frei und verweist auf JS- und Type-Artefakte. | CONFIRMED | User decision, 2026-09-21 | Package-Exports, Artefaktpfade und Consumer-Tests aktualisieren. |
| DIST-015 | DIST | `@chayns-ui/core` und `@chayns-ui/layout` liefern nur noch einen Root-JavaScript-Export (`.`) statt zusätzlicher JavaScript-Subpath-Exports je Komponente (z. B. vormals `./button`); Typ-Exports laufen über denselben Root-Export. CSS-Subpath-Exports (`./button.css`, `./card.css`, …) bleiben unverändert bestehen und sind von dieser Änderung nicht betroffen; DIST-013 gilt unverändert weiter. Baumschütteln (Tree-Shaking) wird stattdessen ausschließlich über side-effect-freies JavaScript und `preserveModules` sichergestellt statt über zusätzliche Subpath-Entry-Points; `tooling/verify-tree-shaking.mjs` prüft entsprechend nur noch den Root-Import. Zugleich wird die Datei-/Ordnerkonvention vereinheitlicht: jede Komponente (auch interne Unterkomponenten wie `ButtonIcon`, `ListItemBody`, `AccordionGroup`, `AvatarGroup`, `NavigationItems`, `TabsIcon`, `AppLayoutIcon`) erhält einen eigenen Ordner unter `src/components/`, während Stories und Tests je Package zentral unter `stories/` beziehungsweise `tests/` statt neben der jeweiligen Komponente liegen. | CONFIRMED | Merge von `feature/app-layout` (Commit „Consolidate component exports and standardize file structure“) nach `main`, User-Anweisung 2026-09-14 („Merge den aktuellsten Stand des Feature-Branch“) | Ersetzt DIST-012. Löst damit auch die zuvor offene Frage nach der verbindlichen Ordnerkonvention (co-lokiert vs. zentralisiert) zugunsten der zentralisierten `stories/`/`tests/`-Struktur. |

## Milestone 1 Platform and Button

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| PLATFORM-001 | PLATFORM | Node 24.19.0, pnpm 11.22.0, TypeScript 6.0.3, React 19.2 und Vite 8 bilden die moderne Milestone-1-Baseline. | CONFIRMED | ADR 0001 | TypeScript 7 nach Toolchain-Support erneut prüfen. |
| PLATFORM-002 | PLATFORM | Der Browservertrag entspricht Vite 8 Baseline Widely Available: Chrome/Edge 111, Firefox 114 und Safari 16.4 oder neuer; keine Legacy-Polyfills. | CONFIRMED | ADR 0001 | |
| PLATFORM-003 | PLATFORM | Library-Module sind import-time SSR-safe und erzeugen deterministisches Markup; eventtragende Nutzung liegt in der Client Boundary des Consumers. | CONFIRMED | ADR 0001 | |
| PLATFORM-004 | PLATFORM | Die Milestone-1-Toolchain-Baseline (PLATFORM-001: Node 24.19.0, React 19.2 zum Entwickeln/Testen) ist von der minimalen Consumer-Anforderung zu unterscheiden. `peerDependencies.react` wird auf `>=18 <20` gelockert, damit Consumer-Projekte mit React 18 oder 19 kompatibel bleiben; `engines.node` wird auf `>=18` gelockert (Node 18 LTS deckt ESM vollständig ab). Da `ref`-as-prop erst ab React 19 existiert, behalten Komponenten, die einen `ref` weiterreichen (aktuell AppLayout, Tabs), `forwardRef`, solange die Range React 18 einschließt; Button/IconButton reichen aktuell keinen `ref` durch und sind davon nicht betroffen. | CONFIRMED | Developer feedback, User decision 2026-09-14 ("ab 18") | Node-Mindestversion `>=18` ist eine plausible Annahme (LTS, ESM-Support) und war nicht explizit vom User bestätigt; bei Bedarf korrigieren. Package.json-Werte (`packages/core`, `packages/layout`, root `engines`) und ADR 0001 sind entsprechend zu aktualisieren. |
| BUTTON-006 | BUTTON | Milestone 1 unterstützt genau `primary`, `outline`, `ghost` und `danger`; `variant` ist erforderlich. | CONFIRMED | Approved M1 plan | |
| BUTTON-007 | BUTTON | `IconButton` ist ein separater Export mit zugänglichem Namen und Consumer-geliefertem Regular-/optionalem Active-Icon. | SUPERSEDED | Approved M1 plan | Superseded by BUTTON-012. |
| BUTTON-008 | BUTTON | Button und IconButton sind native Buttons, verwenden standardmäßig `type="button"`, reichen kompatible native Props/Events und den Ref zum Button durch und verwenden natives `disabled`. | CONFIRMED | Approved M1 plan | |
| BUTTON-009 | BUTTON | Loading, lokale S/M/L-Prop, Polymorphie, Navigation, Toggle und Selected State sind in Milestone 1 nicht Teil der API. | SUPERSEDED | Approved M1 plan | Superseded by BUTTON-016 for the loading state. |
| BUTTON-010 | BUTTON | Button und IconButton verwenden den vollständigen aufgelösten Focus-Ring-Farbwert mit bestätigter Ringgröße; teiltransparente Referenzringe werden nicht als alleiniger Focus Indicator verwendet. | SUPERSEDED | Button foundation transfer, Accessibility | Superseded by BUTTON-014 (DesignSystem-konformer abgesetzter box-shadow-Ring). |
| BUTTON-011 | BUTTON | Milestone 1 verwendet keine zeitgesteuerte Button-Motion; Active-Transform ist unmittelbar und die Disabled-Zuordnung je Variante ist in der Button Specification festgelegt. | SUPERSEDED | Button foundation transfer, Button Specification | Superseded by BUTTON-015 nach Übernahme der `tobit-ds.css`-Duration-/Easing-Werte; die Disabled-Zuordnung je Variante bleibt unverändert gültig. |
| BUTTON-012 | BUTTON | `IconButton` erhält genau einen FontAwesome-Classic-Icon-Namen wie `fa-paperclip` und erzeugt Regular für Ruhe sowie Solid für Hover/Active selbst. Milestone 1 setzt dafür ein vorhandenes Regular-/Solid-Paar voraus. | CONFIRMED | User decision, DesignSystem prototype “Buttons & Aktionen” | Single-Weight-, Brand- und Custom-Icons sind nicht Teil des Milestone-1-Vertrags. |
| BUTTON-013 | BUTTON | Button erhält sichtbaren Label-Inhalt über `children` und optional genau ein führendes FontAwesome-Classic-Icon über `icon`; Regular-/Solid-Gewichte werden wie beim IconButton intern gesetzt. | CONFIRMED | User decision, DesignSystem prototype “Buttons & Aktionen” | |
| BUTTON-014 | BUTTON | Der Fokus-Indikator ist ein abgesetzter `box-shadow`-Ring mit abgeschwächter Akzentfarbe (`--focus-ring-size`, `rgba(var(--focus-ring-rgb), var(--focus-ring-alpha-strong))`) statt eines vollflächigen `outline`; Primary kombiniert Ring und `--shadow-btn`, Forced Colors nutzt einen `ButtonText`-Outline-Fallback. Der Ring liegt außerhalb der Buttonfläche und hebt sich sichtbar ab. Entspricht der DesignSystem-Referenz. | CONFIRMED | User decision (Q1), DesignSystem | Ersetzt BUTTON-010. |
| BUTTON-015 | BUTTON | Button und IconButton erhalten eine kurze, ausschließlich `transform`-basierte Hover-/Active-Transition (150 ms, `ease`), übernommen aus der kanonischen `.tr`-Klasse in `tobit-ds.css` (`transition: ... transform .15s ease ...`); Farbe, Schatten und Border bleiben instant, da nur `transform` MOTION-002/MOTION-008-konform animierbar ist. Ersetzt die bisherige Annahme einer vollständig zeitlosen Button-Motion (BUTTON-011). Die dritte, in der DesignSystem-Prosa erwähnte Easing-Kurve für Mikrointeraktionen war in den geprüften statischen Assets nicht mit einem konkreten Bezier-Wert auffindbar (nur generisches `ease`); dies ist keine Blockade, aber als Wissenslücke vermerkt (siehe OPEN-023). | SUPERSEDED | DesignSystem `tobit-ds.css` (`.tr`, `.btn-anim`), Designer feedback, MOTION-008 | Superseded by BUTTON-017. |
| BUTTON-018 | BUTTON | Button exposes optional `radius` with pill (default, 999px), md (10px) and sm (6px). Only the surface radius changes. | CONFIRMED | User and Bodywork Buttons, 2026-12-03 | Density-independent. |
| BUTTON-020 | BUTTON | Button and IconButton support optional controlled isActive for ghost only. It owns aria-pressed, persists accent/Solid state without forcing press transforms, and leaves toggling to consumer onClick. | CONFIRMED | Explicit user confirmation, 2026-12-08 | Omitted preserves existing native behavior; disabled/loading retain their existing priority. |
| BUTTON-021 | BUTTON | Button, IconButton and both SplitButton controls support disableHoverLift, default false. It disables only hover translation; colors, paired icons and active press transforms remain. | CONFIRMED | Explicit user API and behavior confirmation, 2026-12-08 | Existing Reduced Motion, disabled, focus and popup behavior remain unchanged. |
| BUTTON-022 | BUTTON | IconButton matches the height of a single-line text Button of the same variant and density, replacing ctrl-h sizing. SplitButton's text half determines its height; the menu trigger stretches without adding vertical padding. Text Button sizing remains unchanged. | CONFIRMED | User instruction, 2026-12-09 | Use 1.1em plus twice btn-py, plus the existing 3px total outline border; no new token or size API. |
| BUTTON-024 | BUTTON | Alle Varianten von Button, IconButton und SplitButton besitzen bei gleichem Inhalt und gleicher Density dieselbe Höhe und Breite wie ihre jeweilige Ghost-Variante. Button nutzt für alle Varianten sp-4 horizontal; Outline-Ränder werden innerhalb der Ghost-Außenmaße kompensiert. IconButton bleibt quadratisch, SplitButton behält k14 am Trigger. | CONFIRMED | User instruction and explicit width/height confirmation, 2026-12-09 | Ersetzt die variantenabhängigen Außenmaße aus BUTTON-022. Keine neue Size-API, Tokens oder Änderung an Fokus, Motion und Semantik. |
| BUTTON-023 | BUTTON | Ghost Button, IconButton und beide SplitButton-Hälften erhalten grundsätzlich keinen Hover-Lift und keinen dekorativen Schatten, unabhängig von disableHoverLift. Farb-/Icon-Feedback, Druckskalierung und der sichtbare Tastatur-Fokusring bleiben erhalten. | CONFIRMED | User correction referencing Bodywork, 2026-12-09 | Präzisiert BUTTON-019/021 für Ghost. Live-Bodywork-Abruf am 2026-12-09 liefert HTTP 404; keine neue visuelle Messung behauptet. |
| BUTTON-017 | BUTTON | Button übernimmt Bodywork #motion/.btn-anim: Hover -1px und brightness(1.06), Druck translateY(0) scale(.97); transform 140ms ease, shadow/filter 180ms ease. IconButton übernimmt .icon-btn/.tr: Hover -2px mit geprüftem Akzentschatten, Druck translateY(0) scale(.9), transform 150ms und übrige .tr-Eigenschaften 200ms ease. Druck hat Vorrang vor Hover. Reduced Motion unterdrückt Transforms/Transitions; native Disabled-/Loading-Semantik und bestätigte Varianten bleiben erhalten. | SUPERSEDED | Explicit user motion instruction; live Bodywork HTML/CSS checked 2026-10-06 | Supersedes BUTTON-015; exact Bodywork transitions are documented exceptions to the general motion rule. |
| BUTTON-019 | BUTTON | Button and IconButton use the current Bodywork micro duration and enter curve for their documented transitions. | CONFIRMED | User, 2026-12-03, Bodywork .btn-anim/.tr | Replaces the literal timings in BUTTON-017. |
| BUTTON-016 | BUTTON | Button und IconButton unterstützen `loading`. Während `loading=true` bleiben sichtbare Beschriftung beziehungsweise Accessible Name stabil, ein Regular-Spinner wird angezeigt, `aria-busy="true"` gesetzt und native `disabled` angewendet. Reduced Motion deaktiviert nur die Spinnerrotation. | CONFIRMED | User decision, Bodywork Buttons state matrix and loading examples, 2026-09-22 | Specification, Storybook and behavior tests cover the state. |

## Card

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| CARD-001 | CARD | Card ist eine rein präsentationale Fläche: nativer `<div>` mit `--surface`, 1px `--border` und Radius 16, ohne intrinsisches Padding und ohne Interaktions-/Business-Logik. | SUPERSEDED | DesignSystem `.card`, User decision | CARD-004 supersedes the no-padding contract; CARD-006 defines current hover motion. |
| CARD-002 | CARD | Der einzige optionale visuelle Modifier ist `elevated` (fügt `--shadow-card` hinzu); es gibt keine Farb-/Emphasis-Varianten. | SUPERSEDED | Card Specification | Superseded by CARD-004: hover elevation is automatic and no public elevation prop exists. |
| CARD-003 | CARD | Interaktive Card-Muster werden vom Consumer über ein natives interaktives Kind komponiert; Card selbst besitzt keine Klick-/Keyboard-Semantik. | CONFIRMED | Card Specification, Accessibility | |
| CARD-004 | CARD | Card besitzt standardmäßiges internes Padding und hebt sich auf hover-fähigen Geräten automatisch mit `--shadow-hover` an. Es gibt keine öffentliche `elevated`-Prop. Der optionale semantische `Card.Header`-Part besitzt eigene Header-/Ref-Verantwortung und kann ein führendes Icon in einer kleinen Fläche anzeigen. | CONFIRMED | User rework clarification, Bodywork Card reference, 2026-09-22 | |
| CARD-005 | CARD | Card ergänzt den bestehenden Hover-Schatten um `translateY(-1px)` mit `transform 0.15s ease`, entsprechend dem bestätigten Button-Verhalten. Bei Reduced Motion entfallen Anheben und Transition; der Schatten bleibt. Keine neue Aktion, Prop oder Variante. | SUPERSEDED | User correction, 2026-10-06; checked Button / Bodywork .tr reference | Superseded by CARD-006 after checking the actual Bodywork Card motion. |
| CARD-006 | CARD | Card übernimmt Bodywork `.lift`: -4px, transform 220ms cubic-bezier(.22,.61,.36,1), Schatten 220ms ease, kein Druck-Effekt. Das Header-Icon wird bei Hover der gesamten Card Solid; seine Fläche skaliert auf 1.08 (280ms Eintrittskurve) und wechselt von surface-alt/accent zu accent/on-accent (220ms ease). Reduced Motion unterdrückt Transforms/Transitions, erhält Farbe und Schatten. Keine neue API oder Semantik. | CONFIRMED | Explicit user correction; Bodywork #motion, .lift, .card-icon checked 2026-10-06 | Supersedes CARD-005; existing CARD-004 geometry retained. |
| CARD-007 | CARD | `disableHover?: boolean` unterdrückt die gesamte dekorative Card-Hover-Behandlung (Lift, Schatten und Header-Icon-Feedback), damit eine Card visuell inline bleibt. Die Prop wird nicht an den DOM-Root weitergereicht und verändert weder Semantik noch Interaktivität. | CONFIRMED | User decision, 2026-10-07 | Card specification, tests and Storybook evidence updated. |
| CARD-008 | CARD | Optionale direkte Parts `Card.Header`, `Card.Content` und `Card.Footer` teilen die Card in gepolsterte Bereiche; Header und Footer haben unten beziehungsweise oben eine durchgehende Trennlinie `1px solid var(--border-soft)`. Bei Parts entfällt das Root-Padding. Bestehende direkte Inhalte behalten ihr Padding durch automatische Einhüllung; dabei darf sich ihre DOM-Struktur ändern. Content ist ein `div`, Footer ein `footer`; Parts müssen direkte React-Children sein. | CONFIRMED | User decisions, 2026-12-07 | Card specification and readiness assessment. |

## List

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| LIST-001 | LIST | List ist ein nativer `<ul>`, ListItem ein `<li>`; die Zeilenaktion ist genau ein natives Element (`<a>` bei `href`, `<button>` bei `onClick`, sonst `<div>`). `href` hat Vorrang vor `onClick`. | CONFIRMED | DesignSystem row treatment, List Specification | |
| LIST-002 | LIST | Sekundäre Zeilen-Controls liegen im `trailing`-Slot als Geschwister der Zeilenaktion, niemals verschachtelt in ihr (gültige interaktive Semantik). | CONFIRMED | List Specification, Accessibility | |
| LIST-003 | LIST | Der Unread-Indikator wird nicht nur über Farbe vermittelt; bei Bedeutung liefert `unreadLabel` einen lokalisierten visually-hidden Namen. Titel und Subtitle sind einzeilig und kürzen per Ellipsis statt Schrift zu verkleinern. | CONFIRMED | List Specification, Accessibility | |
| LIST-004 | LIST | Milestone 1 hat kein Selection-, Virtualisierungs-, Mehrspalten-, Drag-and-drop- oder Swipe-Modell. | CONFIRMED | List Specification | |
| LIST-005 | LIST | Der bestehende `trailing`-Slot ist die öffentliche API für Metadaten oder sekundäre Controls auf der rechten Seite und bleibt Geschwister der Zeilenaktion. | CONFIRMED | User input 2026-09-14, List specification | |
| LIST-006 | LIST | Der `unread`/`unreadLabel`-Vertrag aus LIST-003 wird durch ein generisches Konzept ersetzt: `trailing` bleibt ein frei komponierbarer `ReactNode`, zusätzlich stellt chayns UI optionale, vorgefertigte „Standard-Content“-Unterkomponenten für wiederkehrende rechte Slot-Inhalte bereit (z. B. ein generischer Status-/Akzent-Indicator ohne chat-spezifische „unread“-Semantik), die Consumer wahlweise in `trailing` komponieren. Der bisherige boolesche `unread`/`unreadLabel`-Vertrag entfällt zugunsten dieses Kompositionsmodells. | CONFIRMED | Developer feedback, User decision 2026-09-14 | Exakter Komponenten-/Prop-Name ist Teil der List-Specification-Revision, kein Registerdetail. |
| LIST-007 | LIST | `ListItem` wird im vorgesehenen pre-stable Minor entfernt und durch `List.Item` ersetzt. `List` bleibt Owner des nativen `<ul>`, `List.Item` Owner des `<li>` und `List.Item.Action` der einzige interaktive Owner. Vergleichbare Breaking Changes benötigen nach 1.0 ein Major Release. | CONFIRMED | Bodywork component finalization plan | Die Specification definiert die semantischen Parts und die genaue Migration. |
| LIST-008 | LIST | Der neutrale Statusindikator ist `List.Item.Status`. Hat er Bedeutung, benötigt er einen Accessible Name; eine ausdrücklich dekorative Verwendung wird aus dem Accessibility Tree ausgeblendet. | CONFIRMED | User decision, 2026-09-17 | Visuelle Darstellung, API und Platzierung spezifizieren. |
| LIST-009 | LIST | List.Item.Status rendert als festen kleinen Statuspunkt; ein bedeutungstragender Punkt benötigt `label`. | CONFIRMED | User decision, 2026-09-17 | Farbe und Geometry benötigen bestätigtes Component-Mapping. |
| LIST-010 | LIST | List.Item adds appearance default/three-line with ListItemAppearances enum; Body adds sender/info/status ReactNode slots. Existing Title/Description/Leading/Action composition remains. Three-line follows checked Bodywork list-item geometry and two-line preview, with text-3 replacing muted for small secondary text by explicit approval. | CONFIRMED | Bodywork Dreizeilig and user answers, 2026-12-08 | Current List specification/readiness define the bounded extension; no new public Compound Parts or selection model. |
| LIST-011 | LIST | List.Item accepts hoverActions with id/icon/onClick/title like MessageBubble. Actions animate over the first text line from the right on hover/focus, covering metadata and if needed sender; native action buttons remain siblings of the primary Action. | CONFIRMED | User screenshot and explicit confirmation, 2026-12-08 | Existing MessageBubble icon styling/motion and accessible Tooltip contract apply; List specification defines DOM ownership and keyboard access. |
| LIST-012 | LIST | List.Item shares the popup hover-action contract in MBUB-020, including native sibling triggers, portal persistence and content-owned close/selection. | CONFIRMED | User confirmations, 2026-12-08 | Existing plain click actions remain compatible; no public Compound Part or new selection model. |
| LIST-013 | LIST | Hover-action backgrounds inherit the current List.Item background color, including hover/current states and consumer styling, rather than assigning separate hover/surface-alt colors. | CONFIRMED | Explicit user confirmation, 2026-12-08 | Hidden overlays do not paint over resting content; icon backgrounds remain transparent. |
| LIST-014 | LIST | List.Item accepts optional boolean active (default false). Active rows use accent-201 in both appearances, overriding hover and the existing current background. Hover-action overlays inherit the active row background; icon buttons remain transparent. | CONFIRMED | User instruction, 2026-12-09 | Visual state only; no automatic ARIA, selection, focus or interaction changes. |

## Avatar

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| AVATAR-001 | AVATAR | Avatar bildet aus dem ersten und letzten Namenswort maximal zwei großgeschriebene Initialen; bei einem Namenswort wird nur dessen erster Buchstabe verwendet. | CONFIRMED | User input 2026-09-14 | |
| AVATAR-002 | AVATAR | Avatar unterstützt optional `src`; ohne verwendbares Bild werden die Initialen angezeigt. | CONFIRMED | User input 2026-09-14 | Bildfehler- und Accessible-Name-Verhalten spezifizieren. |
| AVATAR-003 | AVATAR | Avatar unterstützt einen frei komponierbaren optionalen Badge-/Bottom-Slot. | CONFIRMED | User input 2026-09-14 | Dekorative versus interaktive Badge-Semantik spezifizieren. |
| AVATAR-004 | AVATAR | Der Initialen-Fallback verwendet eine deterministisch aus dem Namen abgeleitete Farbe aus `--accent`, `--accent-hover` oder `--accent-active` mit `--on-accent` als Vordergrund. | SUPERSEDED | User input 2026-09-14, Avatar specification | Superseded by AVATAR-007. |
| AVATAR-005 | AVATAR | Avatar unterstützt die Bodywork-Größen `small`, `default` und `large`, gemappt auf 36, 44 und 52 px; dies ist keine globale S/M/L-API. | SUPERSEDED | User decision, 2026-09-21, Bodywork `#medien` | Ersetzt die frühere AVATAR-005-Entscheidung. |
| AVATAR-006 | AVATAR | `AvatarGroup` komponiert Avatar-Children überlappend, begrenzt mit `max` die sichtbaren Tiles auf `max - 1` Avatare plus eine dekorative `+N`-Restkachel und wendet `size` auf alle Children an. | CONFIRMED | User input 2026-09-14, Avatar specification | |
| AVATAR-007 | AVATAR | Der Initialen-Fallback leitet den Hue mit einem deterministischen Character-Code-Hash aus dem Namen ab und verwendet HSL mit 65% Sättigung. Er verwendet 25% Helligkeit im Light Mode und 70% im Dark Mode, damit der zentral aufgelöste `--on-accent`-Vordergrund (weiß beziehungsweise nahezu schwarz) WCAG 2.2 AA kontrastiert. | CONFIRMED | User decision, 2026-09-23 | Replaces AVATAR-004. |
| AVATAR-008 | AVATAR | Avatar unterstützt optional `backgroundColor` als CSS-Farbwert. Die Prop wird nur hinter einem gerenderten Bild angewendet; der Initialen-Fallback behält seine deterministische Farbe. Bei gesetzter Prop hat sie Vorrang vor `style.backgroundColor`. | CONFIRMED | User input 2026-12-09 | |

## Attachment

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| ATTACHMENT-001 | ATTACHMENT | Core stellt eine wiederverwendbare `Attachment`-Komponente für Datei-Items bereit: Name, MIME-Type, Byte-Größe und Locale; optionale Preview, Download-URL mit lokalisierter Download-Beschriftung und Remove-Callback mit lokalisierter Remove-Beschriftung. Ohne Preview zeigt sie ein MIME-basiertes Datei-Icon. Download ist ein nativer Link in Ghost-IconButton-Optik; Entfernen ist ein Ghost IconButton. Beide unterdrücken Hover-Lift. `MessageComposer` rendert die Komponente direkt aus Attachment-Daten; `SideKickInput` verwendet denselben Vertrag. | CONFIRMED | User input 2026-12-09 | Mime-Familien und dezimale Byte-Formatierung sind in der Attachment-Spezifikation festgelegt. |
| ATTACHMENT-002 | ATTACHMENT | `Attachment.size` ist eine Bytezahl und wird anhand der verpflichtenden BCP-47-`locale`-Prop mit dezimalen Einheiten (1 kB = 1.000 Byte) formatiert. Die Typzeile zeigt einen kurzen MIME-basierten Namen (z. B. PDF, TXT, PNG), bei unbekannten Typen den MIME-Type. | CONFIRMED | User answers 2026-12-09 | Keine Locale wird abgeleitet; Größenformatierung und MIME-Namen sind in der Specification definiert. |
| ATTACHMENT-003 | ATTACHMENT | Das gesamte Attachment ist allgemein auf maximal 24rem und höchstens die verfügbare Containerbreite begrenzt. Der Dateiname bleibt einzeilig, wird bei Platzmangel mit Ellipsis gekürzt und steht vollständig im nativen `title` des Namen-Elements. Preview und Aktionen bleiben sichtbar. Composer-Items wachsen nicht über diese Breite hinaus. | CONFIRMED | User answer 2026-12-09 | Gilt auch außerhalb von MessageComposer/SideKickInput; keine neue Größen-Prop oder Token. |
| ATTACHMENT-004 | ATTACHMENT | `onDownload: () => void` ersetzt `downloadUrl`. Bei vorhandenem Callback erscheint ein nativer Ghost IconButton mit `disableHoverLift` und verpflichtendem lokalisiertem `downloadLabel`. Die Anwendung verantwortet URLs, Download-Ausführung und Fehler; die Komponente ruft nur den Callback ohne Argumente auf. Disabled sperrt beide Aktionen nativ. | CONFIRMED | User input 2026-12-09 | Ersetzt den Download-URL-/Link-Vertrag aus ATTACHMENT-001; gilt auch für MessageComposer und SideKickInput. Geometrie, Tokens und Motion unverändert. |

## Milestone 1 Token Transfer

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| TOKEN-007 | TOKEN | Zusätzlich zur Button-Grundlage wurden für Card/List/Accordion benötigte Foundation-Tokens 1:1 aus der kanonischen `tobit-ds.css` übernommen (u. a. k-Skala, `--surface`, `--border`, `--text-3`, `--muted`, `--hover`, `--accent`, `--shadow-card`, `--fs-body`/`--fs-caption`/`--fs-meta`, `--icon`), inklusive Light-/Dark-Werten. Kalibrierte Bestandsfarben (z. B. `--danger`) wurden nicht überschrieben. | CONFIRMED | DesignSystem `tobit-ds.css`, Token catalogue | |

# Open Technical Decisions

Diese Tabelle bewahrt die ursprünglichen OPEN-IDs. Geschlossene Punkte zeigen ihre bestätigte Auflösung; verbleibende OPENs werden nicht durch Implementierung stillschweigend gelöst.

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| OPEN-001 | OPEN | Konkrete npm-Paketgrenzen und Package-Namen. | CONFIRMED | ADR 0002 | `@chayns-ui/core`, `@chayns-ui/tokens`. |
| OPEN-002 | OPEN | Package Manager. | CONFIRMED | ADR 0001 | pnpm. |
| OPEN-003 | OPEN | Workspace-/Monorepo-Tooling. | CONFIRMED | ADR 0001 | pnpm Workspaces ohne Orchestrator. |
| OPEN-004 | OPEN | Bundler. | CONFIRMED | ADR 0001, ADR 0002 | Vite Library Mode, ES-only. |
| OPEN-005 | OPEN | CSS-Build-Pipeline. | CONFIRMED | ADR 0002 | Standard-CSS; explizite Artefakte/Exports. |
| OPEN-006 | OPEN | Design-Token-Quelldatei und Token-Build-Technologie. | CONFIRMED | ADR 0002 | DTCG-shaped JSON und Style-Dictionary-kompatible Generierung. |
| OPEN-007 | OPEN | Mechanismus zum Laden benötigter CSS-Chunks. | SUPERSEDED | User decision, 2026-09-21 | Superseded by DIST-014/DIST-015: conditional exports for bundlers, explicit artifact path for Node SSR. |
| OPEN-008 | OPEN | Hosting-/CDN-/AWS-Struktur. | SUPERSEDED | User decision, 2026-09-21 | Superseded by DIST-011: hosting, CDN, cache and preload are Consumer/platform responsibility. |
| OPEN-009 | OPEN | Theme-Resolver-Implementierung. | SUPERSEDED | User decision, 2026-09-21 | Superseded by COLOR-006: resolver belongs to the Tokens package. |
| OPEN-010 | OPEN | Technische Context-Mechanismen zwischen Containern und Children. | SUPERSEDED | User decision, 2026-09-21 | Superseded by CORE-017: React Context for confirmed semantic Compound APIs. |
| OPEN-011 | OPEN | Maschinenlesbares Komponenten-Specification-Format. | SUPERSEDED | User decision, 2026-09-21 | Superseded by AI-006: Markdown with schema-validated frontmatter. |
| OPEN-012 | OPEN | Storybook-/Dokumentationsplattform und Integration. | CONFIRMED | ADR 0003 | Storybook 10.4 React-Vite. |
| OPEN-013 | OPEN | Testing-Stack. | CONFIRMED | ADR 0003 | Vitest, Testing Library, Storybook browser tests und manuelle A11Y-Evidenz. |
| OPEN-014 | OPEN | Release-Automatisierung. | CONFIRMED | ADR 0003 | Changesets für Intent/Changelog; kein Publish-Workflow in M1. |
| OPEN-015 | OPEN | Komponenten-Datei- und Ordnerstruktur. | CONFIRMED | ADR 0002, Component Development Standard | Colocated domain folder, public root/subpath barrels, CSS und Tests. |
| OPEN-016 | OPEN | Öffentliche Form-Control-Composition/API. | SUPERSEDED | User decision, 2026-09-21 | Superseded by CORE-018: Form Controls use documented Compound Parts. |
| OPEN-017 | OPEN | Technische Overlay-Primitives. | SUPERSEDED | User decision, 2026-09-21 | Superseded by OVERLAY-004: shared technical Core primitive. |
| OPEN-018 | OPEN | Quelle und Vertrag der aktiven Locale für locale-sensitive Formatierung sowie unterstützte Formatting-Locales. | SUPERSEDED | User decision, 2026-09-21 | Superseded by CORE-016: Application/Product supplies resolved locale context. |
| OPEN-019 | OPEN | Produktweite Timezone-Policy für benutzerseitig dargestellte Zeitwerte. | SUPERSEDED | User decision, 2026-09-21 | Superseded by CORE-016: Application/Product owns timezone policy. |
| OPEN-020 | OPEN | Ob RTL als Produktanforderung unterstützt wird und welche Produktpatterns dadurch betroffen sind. | SUPERSEDED | User decision, 2026-09-21 | Superseded by CORE-016: no RTL implementation before an explicit product requirement. |
| OPEN-022 | OPEN | Strategie für von chayns UI selbst verantwortete sichtbare Standardtexte, falls eine Core Component solche Texte benötigt. | SUPERSEDED | User decision, 2026-09-21 | Superseded by CORE-016: Core receives resolved content and owns no fachliche default text. |
| OPEN-023 | OPEN | Systemweite Motion-Duration-/Easing-Token-Werte (Motion Primitives) sind noch nicht vollständig aus dem DesignSystem in den Token Catalogue übertragen; insbesondere die dritte, in der DesignSystem-Prosa erwähnte Easing-Kurve für Mikrointeraktionen war in den geprüften statischen Assets nicht mit einem konkreten Bezier-Wert auffindbar. Blockiert jede über BUTTON-015 hinausgehende Motion-Erweiterung, die eigene Timing-Werte benötigen würde. | SUPERSEDED | User decision, 2026-09-21; DesignSystem token catalogue | Superseded by TOKEN-010, MOTION-009 and MOTION-010. Remaining token-catalogue gaps are tracked by TOKEN-006. |

# Superseded Decisions

| ID | Category | Decision | Status | Source | Follow-up |
|---|---|---|---|---|---|
| OPEN-021 | OPEN | Translation-Infrastruktur einschließlich Missing-Translation-Policy und stabiler Message-ID-/Key-Konvention. | SUPERSEDED | Planning | Superseded by CORE-009: Textstring-System ist die bestehende Translation Infrastructure; Fallbacks und IDs liegen dort. |

# Design Follow-ups

Die folgenden Punkte sind bereits zur Abstimmung mit Design vorgesehen:

* Accordion: Grouped vs. Standalone statt „Wrapped“.
* Definition von Action Scopes und Primary Actions.
* Danger als destruktiv statt ausschließlich unwiderruflich.
* Erweiterter Einsatzbereich von Dialogen.
* Lokale Größenvarianten ausdrücklich pro Komponente dokumentieren.
* Komplexe Layout- und App-Layout-Regeln weiter spezifizieren.
* Erweiterte Button-Motion über BUTTON-015 hinaus: blockiert an OPEN-023 (fehlende dritte Easing-Kurve für Mikrointeraktionen).
* AppLayout-Sidebar-Motion (`grid-template-columns`, LAYOUT-019): als einzige weitere layout-triggernde Ausnahme neben Accordion unter MOTION-008 bestätigt; keine zusätzlichen Layout-Property-Ausnahmen ohne gleichwertige Performance-Prüfung.

# Maintenance Rules

## Adding a decision

Eine neue verbindliche Entscheidung erhält:

1. eine Kategorie,
2. die nächste freie ID dieser Kategorie,
3. einen eindeutigen Decision-Text,
4. Status,
5. Source,
6. gegebenenfalls Follow-up.

## Changing a decision

Bestätigte Entscheidungen werden nicht stillschweigend überschrieben. Bei einer Änderung wird die alte Entscheidung auf `SUPERSEDED` gesetzt, eine neue Entscheidung mit neuer ID angelegt und aufeinander verwiesen. Rein sprachliche Präzisierungen ohne Bedeutungsänderung dürfen dieselbe Decision aktualisieren.

## Open decisions

OPEN-Punkte werden nicht durch Implementierung stillschweigend geschlossen. Vor Umsetzung müssen sie besprochen, dokumentiert und auf `CONFIRMED`, `TECH REVIEW` oder einen anderen geeigneten Status aktualisiert werden.

## Source of Truth

Das Register ist die schnelle Entscheidungsübersicht; ausführlichere Dokumente liefern Kontext und Begründung. Widersprüche müssen geklärt werden, statt eine Quelle stillschweigend zu bevorzugen.

## Confirmed additions — 2026-10-06

| ID | Category | Decision | Status | Source | Follow-up |
| --- | --- | --- | --- | --- | --- |
| PLATFORM-005 | PLATFORM | Modern standardized ECMAScript source preserves existing React, Node and browser consumer compatibility. No experimental ESNext runtime APIs or automatic minimum-version increase. | CONFIRMED | User structured answer 2026-10-06 | Existing build targets remain. |
| LAYOUT-037 | LAYOUT | Tabs appearance is attached (existing default) or underline (peer views on a shared surface). Both preserve the compound/state/keyboard contract. | CONFIRMED | User structured answer 2026-10-06 | Screenshot and dashboard SCSS are the authorized underline reference; tokens, density and accessibility apply; external spacing stays consumer-owned. |
| LAYOUT-038 | LAYOUT | `AppLayout.Navigation.Item` accepts the existing Core `Badge` through an optional `badge` slot. It appears at inline-end after the label and before a separate disclosure control; when collapsed it overlaps the upper-end corner while remaining visible. In both states it has compact count geometry with a `--k18` minimum; one digit is round and longer contents form a pill. The Badge has no hover effect. Position changes follow a straight path with the existing spring and `transform`, without shifting the item label; reduced motion disables the transition. This applies recursively to nested Navigation.Items. | CONFIRMED | User decision, clarification and supplied screenshot, 2026-12-10 | Storybook: `Layout/AppLayout:NavigationBadges`. |
| LAYOUT-039 | LAYOUT | When AppLayout's sidebar collapses, navigation labels begin fading after `--dur-micro`, using the existing `--dur-micro` duration and `--ease-exit`. Expansion remains immediate; reduced motion disables the animation. | CONFIRMED | User clarification, 2026-12-10 | Supersedes the previous delay of `--dur-spring`. |
| AI-008 | AI | Each component specification has schema-validated Markdown frontmatter with name, package, category, status, useWhen, doNotUseWhen, alternatives, sourceReferences, checkedOn and stories. | CONFIRMED | User structured answer 2026-10-06 | Implement AI-006 via local dependency-free validation; AI-007 resolves the former duplicate AI-006 identifier for the ambiguity rule. |
| NAV-001 | NAVIGATION | Breadcrumb uses items with label/href/icon and native nav props; only the terminal current item omits href. Pagination uses controlled page/pageCount/onPageChange, localized labels, at most seven numeric/ellipsis positions and previous/next controls. | CONFIRMED | User structured answer 2026-10-06 | Initial Pagination excludes table-specific totals/range/page-size composition. |
| INPUT-011 | INPUT | Slider initially represents one native range value with label, native value/defaultValue/onChange and required formatValue for visible and spoken output. | CONFIRMED | User structured answer 2026-10-06 | Multi-thumb ranges require a separate gate. |
| INPUT-012 | INPUT | Stepper initially uses controlled value/min/max/step/onValueChange plus label, decreaseLabel, increaseLabel and formatValue; no direct text input or press-and-hold repetition. | CONFIRMED | User structured answer 2026-10-06 | Decimal precision 0–6, default 0, confirmed in further contracts below. |
| TOOLTIP-004 | TOOLTIP | Tooltip uses its Children element as trigger and opens on hover, focus or mobile click; Bodywork Tooltip & Dropdown is the visual reference. | CONFIRMED | User structured answer 2026-10-06 | First touch retains the action and opens the explanation; full contract confirmed below. |
| SCOPE-001 | SCOPE | Dialog and Drawer modernization belongs initially to the global chayns dialog API; the selected library additions are Tooltip, Breadcrumb, Pagination, Slider and Stepper. Existing PopupList supplies the dropdown action-menu function. | CONFIRMED | User structured answer 2026-10-06 | No new global dialog API in this change. |

## Implementation-discovered audit gaps — 2026-10-06

| ID | Area | Gap | Status | Scope |
|---|---|---|---|---|
| AUDIT-001 | Tabs | Automatically propose the first enabled DOM-order entry for missing/invalid selection, including removal/disable. Uncontrolled adopts it; controlled notifies once per invalid value/candidate pair and waits for the parent. While waiting, the first enabled entry remains focusable. No enabled entries means no selection. | CONFIRMED | User structured answers 2026-10-06; no forced initial-value API. |
| AUDIT-002 | SegmentedControl | Same automatic proposal/adoption and focus-entry contract as AUDIT-001. Existing keyboard selection behavior remains. | CONFIRMED | User structured answers 2026-10-06. |
| AUDIT-003 | AccordionGroup | Nested groups retain exclusivity, one shared 12px frame and separators, with Wrapped compact spacing/inherited indentation. Group context ends at item content; a nested group owns independent state. | CONFIRMED | User structured answer 2026-10-06; nested combination READY documented in Accordion specification/assessment. |

These gaps do not authorize a guessed implementation or a blanket accessibility
release claim. The user subsequently resolved these contracts below; Tooltip and
Stepper now have bounded READY assessments. Manual release evidence remains separate.

## Further component contracts — confirmed 2026-10-06

- Tooltip preserves the first touch action and opens its explanation alongside it.
  Non-interactive localized content, one ref-/native-prop-capable child, merged
  description, immediate hover/focus/touch opening, persistent hoverable surface,
  blur/outside/Escape dismissal and no focus transfer are confirmed. Escape suppresses
  reopening until a fresh interaction; native disabled triggers are unsupported.
- Stepper supports decimal precision 0–6, default 0. Scaled safe integers enforce
  exact values, positive step, ordered bounds and min-based step alignment; invalid
  configuration is rejected. Native root div props/ref address the named group;
  controls are native buttons, boundaries disable them, localized formatValue output
  is visible and politely announced. No text entry or hold-to-repeat.

- User confirmed the Stepper Slider-label pattern and Tooltip centered upper geometry,
  existing viewport fallback, constrained-width wrapping and native trigger prop/ref
  mapping. precision defaults to 0. Tooltip and Stepper have bounded READY assessments.
- Git access will be supplied by the user before transferring the prepared release MR.

## Confirmed on 2026-12-03

- The global token stylesheet provisions Roboto and Font Awesome 7 from the chayns CDN. Root text uses the density-dependent Bodywork body role. Per-component stylesheet imports and typography roles remain part of the public integration contract.
- Button supports public pill, md and sm radii. Action and SideKick motion follow the current Bodywork timings, including immediate composer height changes and spring translation of the controls.
- MessageBox supports neutral, admin and warning notices, a semantic heading, decorative icon and action. Static notices use note semantics. Only an explicitly urgent dynamic warning uses alert.
- Product patterns are Business components with typed consumer adapters for data, permissions and mutations. Dialog and Drawer specification and implementation are deferred by the user.

## Bodywork component implementation, 2026-12-03

The [confirmed scope decisions](../03-components/bodywork-implementation-decisions-2026-12-03.md)
record the user's approval of the remaining Core and Business product choices.
Read each component's current specification and readiness assessment before editing
its public API or implementation.
