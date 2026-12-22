# ContextMenu readiness

**READY — 2026-12-03.** B8 establishes the visible trigger and optional contextual opening. The checked Bodywork sample fixes item order, dimensions and state roles. Popup preserves the existing focus, event and keyboard contracts. Core/ContextMenu SecondaryActions shows the keyboard path.


### Administration · READY · 2026-12-16

contentProps except children and dangerouslySetInnerHTML targets Popup.Content with merged class and its own ref. Inner menu retains focus, name and keyboard ownership. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: ScopedContent.

## POPUP-014 · READY · 2026-12-18

The requested correction reuses the checked Bodywork #feedback geometry,
tokens and B8 states. The local transformed ThemeScope reproduction confirms
that preventing focus scroll alone leaves the menu misplaced. Check
ScopedContent with click and secondary click, placement, hit testing, focus,
scroll offsets, command activation, Escape and cleanup in Chromium and WebKit.
No new design review. General host overlay ordering remains outside scope.

## POPUP-015 · READY · 2026-12-18

The requested six preferences use the existing Bodywork #feedback geometry
and tokens checked on 2026-12-03. Direction follows ContextMenuContent in
chayns-components. No new visual states, motion or open design questions.
Verify Alignment and ScopedContent in Chromium and WebKit for all six anchors,
automatic placement, collisions, secondary click, focus and keyboard dismissal.


## MENU-022 · READY · 2026-12-22

Core/ContextMenu DestructiveOnly. Retain the checked B8 mapping. Render a separator only between populated ordinary and destructive groups. Test both homogeneous cases, single delete and mixed order.

User-confirmed extension to the existing Bodywork mapping. DesignSystem returned HTTP 404. No pending design review, new motion or change to other native prop/ref contracts.
