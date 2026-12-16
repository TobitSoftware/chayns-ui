---
{
  "name": "ThemeScope",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Theme einer eingebetteten Anwendung isolieren."
  ],
  "doNotUseWhen": [
    "F\u00fcr individuelle Overrides einzelner Controls."
  ],
  "alternatives": [
    "Popup"
  ],
  "combinations": [
    "Popup"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/"
  ],
  "checkedOn": "2026-12-16",
  "stories": [
    "Core/ThemeScope:Default"
  ]
}
---
# ThemeScope · READY · 2026-12-16

One native div per app or independent dialog root, className, style and ref forwarded. Set .chayns-ui, required colorMode light/dark/auto, optional density s/m/l (default m), accessibilityMode standard/high-contrast/color-deficiency and resolved themeColors. Color variables take precedence. No wrapper focus, semantics or motion. All seven direct overlays, PopupList and ContextMenu use the nearest stable internal portal div, otherwise document.body. No modification of document theme. Verify independent themes, live updates, unmount and nested focus. Reuse scoped typography, scale, color, motion and scrollbar mappings plus existing light/dark overrides in Avatar, List and Tabs.

Reviewed 2026-12-16 against the confirmed administration decision and the existing Bodywork mappings of Popup. Live Bodywork returned HTTP 404. No independent design variant or unresolved design review. Inherit typography, density and contrast from the application. No additional motion, fixed text, local sizes or data requests. Keep localized content usable at zoom. Consumers supply complete accessible names. Test native props where applicable, keyboard use, state updates and unmount. Storybook evidence: Core/ThemeScope:Default.
