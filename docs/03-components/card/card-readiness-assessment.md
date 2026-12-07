# Card — Component Implementation Readiness Gate

## Gate Metadata

- Component Name: Card
- Component Category: Core
- Component Specification: `card-specification.md`
- Specification Status: READY FOR IMPLEMENTATION
- Relevant Decision IDs: CORE-001–007, CARD-003–004, CARD-006–007, A11Y-001–007, DENSITY-001–005, DIST-012–013
- Foundation Dependencies: token transfer for `--surface`, `--surface-alt`, `--border`, `--shadow-hover`, `--accent`, `--on-accent`
- Related Components: List, Accordion
- Review Context: Design System `.card` surface transferred 1:1 from `tobit-ds.css`; user authorized Milestone-1 implementation of Card/List/Accordion
- Gate Date: 2026-08-21
- Gate Result: READY

## Section extension — 2026-12-07

READY extends to CARD-008 and the direct-part, native-element, padding, divider and compatibility contracts in the specification. Bodywork `#karten` was checked on 2026-12-07; it does not define these sections, so the explicit user decision supplies their geometry and `--k16` / `--border-soft` mapping. `Core/Card:Sections` is the Storybook evidence for the new composition; the existing hover and Reduced Motion behavior is unchanged. No section DESIGN REVIEW remains open.

## Gate Checks

| # | Check | Result | Evidence / Reason |
|---|---|---|---|
| 01 | Specification Exists | PASS | Normative Card specification exists in this directory. |
| 02 | Specification Status | PASS | READY FOR IMPLEMENTATION with zero blockers. |
| 03 | Source Decisions | PASS | Design System `.card` rule and repository decisions cited. |
| 04 | Component Category and Boundary | PASS | Generic visible surface is Core; no business/chayns API behavior. |
| 05 | Purpose and Selection Boundary | PASS | Presentational surface vs interactive components is explicit. |
| 06 | Anatomy and Composition | PASS | `div` root, optional direct parts and padded wrappers for consecutive direct content. |
| 07 | Semantic Contract | PASS | Non-semantic `div`; no imposed role or name. |
| 08 | Public API Contract | PASS | Native Card and direct Header, Content and Footer props and refs; existing direct content remains supported. |
| 09 | DOM Contract | PASS | Exactly one native root; class merge order defined. |
| 10 | Variants | PASS | `disableHover` is a documented visual opt-out for inline surfaces; it suppresses the complete decorative hover treatment without changing Card semantics. |
| 11 | Local Size Variants vs Density | PASS | No local S/M/L; geometry density-independent per DS. |
| 12 | State Model | N/A | Card has no interactive states. |
| 13 | State Combinations | N/A | No states to combine. |
| 14 | State Ownership | PASS | Stateless; no React state. |
| 15 | Context Dependencies | PASS | No Context; CSS inheritance only. |
| 16 | Token Availability | PASS | `--surface`, `--surface-alt`, `--border`, `--border-soft`, `--shadow-hover`, `--accent`, `--on-accent` exist in generated baseline CSS. |
| 17 | Density | PASS | Geometry intentionally density-independent, matching DS. |
| 18 | Color and Theme | PASS | Only resolved variables; light/dark/high-contrast/color-deficiency covered. |
| 19 | Typography | N/A | Card sets no typography. |
| 20 | Accessibility | PASS | Non-interactive surface; no name/role/focus obligations; no focus trap. |
| 21 | Keyboard | N/A | Not interactive. |
| 22 | Focus | N/A | Not focusable. |
| 23 | Motion | PASS | CARD-006: checked Bodywork lift/icon transitions, no press effect and Reduced Motion suppression. |
| 24 | Internationalization and Content | PASS | Renders content verbatim; no locale/direction assumptions. |
| 25 | Responsive and Layout | PASS | Block surface; container owns placement and spacing. |
| 26 | Container Interaction | PASS | Container owns external spacing and placement. |
| 27 | Loading and Async | N/A | Not supported by a static surface. |
| 28 | Error / Invalid | N/A | Card owns no validation/error state. |
| 29 | Dependencies | PASS | React peer only; explicit token/Core CSS; no runtime deps. |
| 30 | Escape Hatches and Overrides | PASS | Native props/className allowed; no interactivity repurposing. |
| 31 | Test Contract | PASS | Render, sections, compatibility wrappers, header/icon, native forwarding, consumed `disableHover` and SSR cases enumerated. |
| 32 | Visual Verification Contract | PASS | Flat, hover, hover-disabled, header/icon and section dividers defined. |
| 33 | AI Usage Contract | PASS | Selection, context and forbidden assumptions are explicit. |
| 34 | Open Decisions | PASS | No blocking OPENs; media remains out of scope. |
| 35 | Repository Preconditions | PASS | Workspace, tokens, Core build, tests and Storybook are green. |
| 36 | Required Reviews / Approvals | PASS | User authorized Milestone-1 Card implementation. |
| 37 | Implementation Plan Is Decision-Free | PASS | Tasks map directly to the complete specification. |

## Blocking Items

No blocking items.

## N/A Justifications

- Checks 12, 13, 21, 22, 27, 28: Card is a static, non-interactive surface with no states, keyboard, focus, async or error behavior.
- Check 19: Card imposes no typography.

## Final Assessment

- Total PASS: 30
- Total N/A: 7
- Total BLOCK: 0
- Gate Result: READY

This READY result authorizes implementation only for the Card contract in the referenced specification.

## Bodywork hover correction — 2026-10-06

READY extends to CARD-006 after the explicit user correction and fresh inspection
of Bodywork `#motion`, `.lift` and `.card-icon` in the live HTML / `tobit-ds.css`.
The specification records exact lift, timing, easing, icon scaling and color tokens;
Reduced Motion suppresses decorative transforms and transitions. Checked states:
rest, whole-Card hover, pointer down without press effect, leave and Reduced Motion.
Storybook evidence: `Core/Card:Default`. Native semantics and CARD-004 geometry
remain confirmed; no API, token or variant is added. No open design review blocks
this scope. CARD-005's Button comparison is superseded.


## Bodywork review, 2026-12-03

Checked #karten .lift.card and .card-icon; surface and icon use the short entrance curve. The component stories listed in the specification are the runtime examples. The [December audit](../bodywork-audit-2026-12-03.md) distinguishes property comparisons from manual acceptance.
