# Attachment — Component Implementation Readiness Gate

## Gate Metadata

- Component Name: Attachment
- Component Category: Core
- Component Specification: `attachment-specification.md`
- Specification Status: READY FOR IMPLEMENTATION
- Relevant Decision IDs: ATTACHMENT-001-004
- Foundation Dependencies: existing spacing, surface, border, typography,
  IconButton and locale-aware `Intl.NumberFormat`
- Related Components: MessageComposer, FileUpload, IconButton
- Gate Date: 2026-12-09
- Gate Result: READY

## Gate Checks

| # | Check | Result | Evidence / Reason |
|---|---|---|---|
| 01 | Specification Exists | PASS | Component specification and usage contract are documented. |
| 02 | Specification Status | PASS | Scope is READY FOR IMPLEMENTATION. |
| 03 | Source Decisions | PASS | ATTACHMENT-001-004 record the user's API, visual, action, formatting and bounded-width decisions. |
| 04 | Category and Boundary | PASS | Presentation-only Core component; upload/business work stays external. |
| 05 | Purpose and Selection Boundary | PASS | File identity and actions are distinct from FileUpload's selection/upload responsibilities. |
| 06 | Anatomy and Composition | PASS | Preview/icon, text metadata and optional trailing actions are defined. |
| 07 | Semantic Contract | PASS | Non-interactive div and native download/remove buttons are specified. |
| 08 | Public API Contract | PASS | Required identity/locale data, optional preview/actions and action label rules are explicit. |
| 09 | MIME Behavior | PASS | MIME families, icons, known labels and unknown fallback are recorded. |
| 10 | Size Formatting | PASS | Byte input, locale source, decimal units and rounding behavior are defined. |
| 11 | Responsive/Layout | PASS | Global 24rem/container maximum, non-growing composer items, filename ellipsis with supplementary native title, and stable preview/actions are confirmed. |
| 12 | Accessibility | PASS | Accessible action labels, focus, disabled behavior and decorative preview/icon are specified. |
| 13 | Theme/Motion | PASS | Existing tokens, forced colors and no additional motion are specified. |
| 14 | Tests/Visual Evidence | PASS | MIME, formatting, actions, props, SSR and visual states are enumerated. |
| 15 | Open Decisions | PASS | No component-specific implementation blockers remain. |

## Reference and scope

The user-provided attachment screenshot was checked on 2026-12-09 and is the
visual composition reference. The component adds no upload service, picker,
validation state, dependency, token or global locale source.

## Bounded MessageComposer / SideKickInput extension

`MessageComposer` now creates the public Core `Attachment` from structured
attachment records; each record carries its own optional `onRemove`. A
`onDownload` delegates the download action to the application. `SideKickInput` forwards those same
records and continues snapshotting their ordered IDs. These changes do not
alter upload ownership, optimistic send ordering or the draft payload.

This gate authorizes implementation only within the linked specification and
the corresponding MessageComposer/SideKickInput attachment contracts.

## Width refinement — 2026-12-09

ATTACHMENT-003 authorizes the global 24rem/container maximum and native filename
title. Core/Attachment:LongName and Narrow provide the corresponding Storybook
cases; actual browser/zoom acceptance remains an execution requirement.
No new Bodywork measurement or change to action, theme or motion behavior is claimed.

## Download callback refinement — 2026-12-09

ATTACHMENT-004 supersedes the download URL/link contract with `onDownload: () => void`.
Both actions use native ghost IconButtons with `disableHoverLift`, localized
names and native disabled behavior. Applications own download URLs, execution
and errors. MessageComposer and SideKickInput forward the callback unchanged;
composer locking disables both actions. This bounded API/semantics change is READY.
Existing screenshot/Bodywork geometry, tokens and motion remain unchanged.
Core/Attachment:Actions and Core/MessageComposer attachment examples record
the revised API; callback, keyboard and disabled tests are required evidence,
not a claim of executed browser verification. No DESIGN REVIEW point is opened.
