# Avatar - Component Implementation Readiness Gate

## Gate Metadata

- Component Name: Avatar
- Component Category: Core
- Component Specification: `avatar-specification.md`
- Specification Status: READY FOR IMPLEMENTATION
- Relevant Decision IDs: AVATAR-001-003, AVATAR-006-008, A11Y-001-007,
  DENSITY-005-006
- Foundation Dependencies: `--k36`, `--k44`, `--k52`, `--on-accent`,
  `--ctrl-h`, `.theme-dark`, `.theme-auto`
- Related Components: ListItem
- Gate Date: 2026-09-21
- Gate Result: READY

## Gate Checks

| # | Check | Result | Evidence / Reason |
|---|---|---|---|
| 01 | Specification Exists | PASS | Normative specification exists. |
| 02 | Specification Status | PASS | Specification is READY FOR IMPLEMENTATION. |
| 03 | Source Decisions | PASS | Avatar decisions are confirmed in AVATAR-001-003 and AVATAR-006-008. |
| 04 | Category and Boundary | PASS | Avatar is a presentational Core component with no business logic. |
| 05 | Purpose and Selection Boundary | PASS | Identity presentation is separated from status and business data. |
| 06 | Anatomy and Composition | PASS | Image/initials fallback, decorative badge slot, and AvatarGroup composition are defined. |
| 07 | Semantic Contract | PASS | Root accessible name and decorative badge behavior are defined. |
| 08 | Public API Contract | PASS | `AvatarProps`, image-only `backgroundColor`, its precedence over `style.backgroundColor`, and fallback behavior are confirmed. |
| 10 | Variants | PASS | No color or behavior variants are proposed. |
| 11 | Local Size Variants vs Density | PASS | Avatar exposes the Bodywork `small`/`default`/`large` geometry at 36/44/52 px; this is separate from global density. |
| 12 | State Model | PASS | Image failure switches to initials. |
| 16 | Token Availability | PASS | Geometry, color, and contrast tokens are confirmed. |
| 20 | Accessibility | PASS | Accessible name and decorative badge behavior are specified. |
| 31 | Test Contract | PASS | Initials, image fallback, badge, group overflow, size override, and server rendering are covered. |
| 32 | Visual Verification Contract | PASS | Image/fallback, badge, group overlap, density, and theme states are defined. |
| 34 | Open Decisions | PASS | No blocking open decisions remain. |

## Blocking Items

The Avatar specification authorizes implementation within the documented
contract.

## Confirmed API extension, 2026-12-09

AVATAR-008 confirms optional image-only `backgroundColor`. The prop accepts a
CSS color value, takes precedence over `style.backgroundColor` while an image
is rendered, and does not affect the deterministic initials fallback. The
specification and tests include these cases; the implementation remains within
the component's READY scope.

## Bodywork recheck, 2026-12-03

The Medien examples distinguish individual k36/k44/k52 tiles from default group
tiles sized to ctrl-h with a 10px overlap. Core/Avatar and Core/AvatarGroup show
the size, theme and overflow cases. The S/M/L reference check measures the
outer width and height including the group's surface border.

## Clickable presentation - 2026-12-24

READY for the user-specified cursor and hover ring of an Avatar with `onClick`
(AVATAR-009). It reuses `--accent-200`; no API, token or motion is added. Bodywork
returned HTTP 404 on 2026-12-24, so the user's instruction is the reference. Semantics
and focus are unchanged. Storybook evidence: `Core/Avatar:Clickable` and
`Layout/AppLayout:FooterAvatar`. No unresolved design-review point remains.
