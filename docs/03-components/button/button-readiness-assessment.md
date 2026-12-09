# Button and IconButton — Component Implementation Readiness Gate

## Gate Metadata

- Component Name: Button and IconButton
- Component Category: Core
- Component Specification: `button-specification.md`
- Specification Status: READY FOR IMPLEMENTATION
- Relevant Decision IDs: BUTTON-001–006, BUTTON-008–013, ICON-001–003, CORE-001–007, A11Y-001–007, DENSITY-001–005, PLATFORM-001–003, DIST-012–013
- Foundation Dependencies: token catalogue Milestone 1 transfer; density, typography, motion and accessibility mappings; generated token output tests
- Related Components: future Link only
- Review Context: Approved Milestone 1 plan, authoritative Design System transfer and user-approved paired-icon API reviewed 2026-08-21
- Gate Date: 2026-08-21
- Gate Result: READY

## Gate Checks

READY correction 2026-12-09, BUTTON-024: all variants match Ghost height and
width for the same content/density. Shared specification defines padding and
border compensation, including IconButton squares and both SplitButton halves.
Existing focus, semantics and motion are unchanged; no design-review point is
open. MatchingControlHeights records the S/M/L and disabled comparison matrix;
browser execution remains required, not implied by this gate.

READY correction 2026-12-09, BUTTON-023: Ghost Button, IconButton and both
SplitButton controls never lift on hover or receive decorative shadows.
Existing focus rings, color/icon feedback and press scaling remain intact.
The user correction supplies the bounded decision; the Bodywork endpoint
returned HTTP 404. GhostWithoutElevation defines browser regression evidence;
its presence does not claim successful execution. No new design-review point,
token, API or geometry is introduced.

READY extension 2026-12-09, BUTTON-022: IconButton matches the existing
single-line Button height per variant/density; SplitButton follows its text
half. Exact geometry and unchanged semantics are specified in the shared
specification. MatchingControlHeights provides browser regression cases;
executed evidence is not implied by this authorization.

READY extension confirmed 2026-12-08: disableHoverLift suppresses hover
translation only for Button/IconButton; the shared specification defines
default behavior, active priority and unchanged native/accessibility behavior.
Executed evidence: NoHoverLift stories exist for all three components. A live
Chromium pointer check covers all four variants, both SplitButton controls,
no hover translation, persistent Regular/Solid switching and retained press
scaling. Prop forwarding/removal unit cases, existing button stories, package
build, types, lint and documentation checks pass.

The user-confirmed 2026-12-08 controlled ghost-toggle extension is READY for
Button and IconButton within the specification's exact isActive/aria-pressed,
disabled/loading, icon and styling contract. Existing Bodywork tokens apply;
no new geometry, motion or selection infrastructure is introduced.

Executed extension evidence: Button and IconButton GhostToggle browser stories
exercise controlled pointer/keyboard activation and persistent paired-icon state.
The targeted button unit suite includes controlled rerenders, native
aria-pressed compatibility, invalid variants and disabled/loading toggles.
Package build, TypeScript, lint and component-documentation checks pass.
Manual screenreader, theme and zoom acceptance remain release requirements.

| # | Check | Result | Evidence / Reason |
|---|---|---|---|
| 01 | Specification Exists | PASS | Normative Button/IconButton specification exists in this directory. |
| 02 | Specification Status | PASS | Status is READY FOR IMPLEMENTATION with zero blockers. |
| 03 | Source Decisions | PASS | Repository decisions, approved M1 plan and ADRs are cited. |
| 04 | Component Category and Architecture Boundary | PASS | Generic visible action UI is Core; no business/chayns API behavior. |
| 05 | Purpose and Selection Boundary | PASS | Action, navigation and IconButton boundaries are explicit. |
| 06 | Anatomy and Composition | PASS | Native root, required label, optional leading Button icon and required IconButton icon are fixed. |
| 07 | Semantic Contract | PASS | Native button and accessible-name rules are complete. |
| 08 | Public API Contract | PASS | Props, required unions, defaults, ref and exclusions are exact. |
| 09 | DOM Contract | PASS | One native root; only documented decorative icon spans and internally weighted FontAwesome elements. |
| 10 | Variants | PASS | Exactly primary, outline, ghost and danger; variant required. |
| 11 | Local Size Variants vs Density | PASS | No local S/M/L; global S/M/L mapping is generated and tested. |
| 12 | State Model | PASS | default, hover, active, focus-visible and disabled are complete. |
| 13 | State Combinations and Priority | PASS | disabled and enabled-state precedence is explicit. |
| 14 | State Ownership | PASS | No React/application state; native/CSS states only. |
| 15 | Context Dependencies | PASS | No React Context; resolved CSS inheritance only. |
| 16 | Token Availability | PASS | Every consumed variable exists in generated baseline CSS. |
| 17 | Density | PASS | S/M/L selectors and every consumed density formula are tested. |
| 18 | Color and Theme | PASS | Variant/state roles and calibrated reference modes are documented and contrast-checked. |
| 19 | Typography | PASS | Direct Body size, weight and line-height evidence; no letter-spacing invention. |
| 20 | Accessibility | PASS | Name, role, state, target, zoom/reflow, contrast and manual matrix specified. |
| 21 | Keyboard | PASS | Native Tab/Shift+Tab/Space/Enter and disabled behavior specified. |
| 22 | Focus | PASS | `:focus-visible` softened-accent `box-shadow` ring (`--focus-ring-alpha-strong`) with forced-colors outline fallback and no programmatic focus. |
| 23 | Motion | PASS | BUTTON-017: exact checked Bodywork Button/IconButton hover/press transitions, disabled guards and Reduced Motion. |
| 24 | Internationalization and Content | PASS | Consumer-resolved localizable content; no locale inference or fragments. |
| 25 | Responsive and Layout Behavior | PASS | Wrapping, constrained width and square IconButton are explicit. |
| 26 | Container Interaction | PASS | Container owns placement, external spacing and action scope. |
| 27 | Loading and Async | PASS | Explicitly unsupported; native disabled remains available. |
| 28 | Error / Invalid | N/A | Stateless action controls do not own validation/error presentation. |
| 29 | Dependencies | PASS | React peer only; explicit token/Core CSS; host-supplied FontAwesome Classic/Brands and no bundled icon runtime. |
| 30 | Escape Hatches and Overrides | PASS | Native props/className limits and prohibited accessibility overrides are clear. |
| 31 | Test Contract | PASS | Runtime, type, SSR, story, package and manual cases are enumerated. |
| 32 | Visual Verification Contract | PASS | State/mode/density/content screenshot matrix is defined. |
| 33 | AI Usage Contract | PASS | Selection, context and forbidden assumptions are machine-readable. |
| 34 | Open Decisions | PASS | Remaining global OPENs are reviewed and non-blocking for this component. |
| 35 | Repository Preconditions | PASS | Workspace, tokens, Core build, tests and Storybook are established and green. |
| 36 | Required Reviews / Approvals | PASS | User approved the scoped M1 plan and paired-icon API; technical evidence transfer is documented. |
| 37 | Implementation Plan Is Decision-Free | PASS | Implementation tasks map directly to the complete specification. |

## Blocking Items

No blocking items.

## N/A Justifications

- Check 28: Button and IconButton neither validate values nor render invalid/error states.

## Final Assessment

- Total PASS: 36
- Total BLOCK: 0
- Total N/A: 1
- Open Implementation Blockers: 0
- Gate Result: READY

This READY result authorizes implementation only for the Button and IconButton contracts in the referenced specification. It does not authorize other components or unresolved global foundations.

## Bodywork motion correction — 2026-10-06

READY extends to BUTTON-017 following the explicit user instruction to use
Bodywork `#motion`, `.btn-anim`, `.icon-btn` and `.tr` (live HTML/CSS checked
2026-10-06). Exact transforms, timing, easing, filter/shadow and token mapping
are recorded in the normative Motion Contract. Rest, hover, overlapping press,
release, disabled and Reduced Motion are checked through the existing Button and
IconButton stories, with native keyboard activation retained. No props, variants,
dependencies or tokens are added, and no open design review blocks this correction.

## Button radius, 2026-12-03

READY for BUTTON-018. Bodywork Buttons, radius examples and the user-confirmed API establish Pill 999px, MD 10px and SM 6px across densities and interaction states. Core/Button:Radii displays all three via the public prop. Verify computed corners at S/M/L and equal bounds for equal content. Existing Reduced Motion, forced-colors, native semantics, target and keyboard contracts apply. Open design-review items for this change: none.

READY for BUTTON-019. On 2026-12-03 the current Bodywork `.btn-anim` and `.tr` timings were checked against the released motion tokens (140ms and the enter curve). Existing Button/IconButton state stories cover hover/press, focus, disabled and Reduced Motion.
