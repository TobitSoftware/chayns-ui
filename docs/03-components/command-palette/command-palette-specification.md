---
{
  "name": "CommandPalette",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Provide rapid keyboard access to app-owned commands and navigation."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/komponenten/navigation",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/CommandPalette:SearchResults"
  ]
}
---
# CommandPalette

B6 confirms that the app registers the opening shortcut and controls open,
query, results and commands. Palette itself provides a native modal dialog for
this specific Bodywork pattern, with dialog/ref props and explicit localized
name. There is no generic published Dialog. Escape, named close action and
backdrop request close. Open focuses the native search input. Native modal
behavior restricts focus and returns it to the originating element when
closed. The consumer may supply the visible opener ref to cover browsers
where a pointer click does not focus a button. Query and filtering remain controlled. Results use focusable native
buttons. Down from the input focuses the first result; Up/Down in results
moves through the visible result list. Enter/Space activate a focused result.
The container handles native keyboard/pointer events after the consumer.
Selecting a command requests closure and invokes the chosen command once.
Visible navigation remains available outside the palette.

Bodywork #navigation and command overlay, checked 2026-12-03. 600px width
clamped by 40px viewport margin, 15vh top, radius 16 and exact shadow.
Search row k12 gap and k16/k20 padding. Results max 380px scroll,
k12 gap, k10/k18 insets, k32 icon tile radius 8, fs-body/500 and fs-caption
category. Close hint uses fs-micro and 2px/7px radius 6. The panel and
backdrop follow dialog-in/out with short/spring and short-out respectively.
Reduced motion keeps opacity. The application supplies prompts, labels,
result order and command effects. Core/CommandPalette SearchResults
covers initial focus, keyboard selection and Escape.
