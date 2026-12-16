# Popup — Component Implementation Readiness Gate

- Component Specification: `popup-specification.md`
- Gate Result: READY
- Evidence: CORE-010–012, POPUP-005–008 and confirmed user focus decisions.

| Check | Result | Evidence |
| --- | --- | --- |
| Public API, Context, DOM/ref and slots | PASS | Trigger and Content own exact native targets. |
| State, dismissal and focus | PASS | Controlled/uncontrolled and each dismissal reason are fixed. |
| Accessibility and keyboard | PASS | Generic surface has no role; PopupList owns menu semantics. |
| Tokens, visual layout and tests | PASS | Portal placement, z-layer and verification matrix are explicit. |

Popup is READY for only the linked contract.

## POPUP-009 · READY · 15.12.2026

Nutzerfreigabe für die bestehende HoverAction-Fokusführung als explizite
Popup-Option. Die Bodywork-Referenz der Specification vom 06.10.2026 gilt
für die unveränderte Oberfläche, Positionierung, --surface, --shadow-pop
und --z-popover. Keine neue visuelle Variante oder zusätzliche Animation.
Standard und Menü bleiben erhalten. Name, Fokus, Tab, Escape und Ref-Ziele
sind in der Specification festgelegt. Storybook-Abnahme über AccountPanel
und die bisherigen Popup-Stories. Keine offene Designfrage in diesem Umfang.

AccountPanel und fünf bisherige Popup-Stories liefen in Chromium.
Die interaktive Fläche fokussierte den Workspace-Aufklapper. Tab erreichte
Server und Escape gab den Fokus zurück. Die Unit-Tests umfassen außerdem
Shift+Tab, Fallback-Fokus, kontrolliertes Schließen, mehrere Trennlinien und
den unveränderten generischen Tab-Vertrag.

## POPUP-010/011 · READY · 2026-12-16

User-approved desktop and mobile references supplement the checked Bodywork
Popup and PopupList mapping of 2026-10-06. Reuse --surface, --surface-alt,
--shadow-pop, --ctrl-h, --sp-2, --sp-4 and --focus-ring-size for both modes.
Core/Popup:ResponsiveAccount covers placement, inline expansion, active item,
separators and usage. Scope and accessibility tests per specification. No
unresolved design review in this scope.

Chromium, 2026-12-16: ResponsiveAccount at 920px retained the flyout across
the pointer gap, updated selection and skipped collapsed controls on Tab
after Escape. At 375px touch activated the inline group. Both views inspected.
