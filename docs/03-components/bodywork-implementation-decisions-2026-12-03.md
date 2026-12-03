# Confirmed Bodywork implementation decisions

The user confirmed proposals A1–A2, B1–B8 and C1–C8 on 2026-12-03.
Bodywork governs the visible details. The existing native-prop, accessibility,
localization and component-specific readiness rules apply to each scoped
implementation. Dialogs and drawers remain deferred.

| ID | Confirmed behavior |
| --- | --- |
| A1 | The additional Gregorian month grid is inline in its first scope. Wheel navigation remains available through DateTimePicker. |
| A2 | The consumer sets the first weekday and supplies localized labels. |
| B1 | A native numeric text input may show a visible unit with a spoken description. An error takes precedence over pending validation. The counter stays separate. |
| B2 | Lower and upper range thumbs keep their identities and cannot cross. An animated number receives formatted content. Digits roll while separators and signs switch directly. |
| B3 | Selection and drop propose files. The app owns start, stable file IDs, validation, progress, failures, cancellation and retry. |
| B4 | The app supplies preview text. A timeline item can link to its source. Its actor is text unless the app provides an actor link. |
| B5 | The attachment count includes all remaining images when known. A clicked image opens first and navigation follows the supplied order. |
| B6 | Completed setup steps are reachable and future steps remain locked. The app owns command shortcuts, commands and their effects. |
| B7 | The app supplies display state for tags and reactions and may update it optimistically. Verification is a confirmed adapter state. |
| B8 | Retry requires an app-provided action. Informational toasts expire and toasts with actions persist. A context menu has a visible trigger and may also open on right-click. |
| C1 | Each message-priority group sorts newest first and loads more independently. |
| C2 | Autosave conflicts preserve the local draft. Partial delivery is tracked per channel and retries only failed channels. |
| C3 | The adapter's service ensures a single execution and log entry per approved operation across reconnects. |
| C4 | New comments are announced and inserted when requested during reading. Revoked comments retain their position as marked entries. |
| C5 | The adapter provides radar values, scale, trend text, canonical identity and per-field rights. |
| C6 | Parallel events are placed side by side. All-day and spanning events appear above the time grid. The adapter refreshes availability before sending and returns updated proposals on conflict. |
| C7 | Completed tasks can reopen when the adapter permits. The adapter owns deadlines and escalations. |
| C8 | The first notes scope uses Markdown. A conflict preserves the local revision. Copying a generated document into a shared destination requires explicit approval. |

Technical contracts and verification belong in the individual specifications.
