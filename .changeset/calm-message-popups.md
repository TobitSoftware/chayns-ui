---
"@chayns-ui/core": minor
---

Support popup content in MessageBubble and List item hover actions through `popup: ({ close }) => ReactNode`. Popups support selection lists, inline date pickers and custom content, with keyboard focus management, Escape and outside dismissal, and persistent action visibility while open. Inline date pickers now allow Escape to reach the containing popup.

Make AI MessageBubbles always occupy 80% of the available width. Give own, other and system bubbles a timestamp-based minimum width while retaining their percentage limits on narrow containers.

Use `--accent-102` for other and AI MessageBubble backgrounds.
