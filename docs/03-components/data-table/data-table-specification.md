---
{
  "name": "DataTable",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": ["Compare several properties of peer records in a native reading table."],
  "doNotUseWhen": ["Editing cells or arrow-key navigation requires a separate grid pattern."],
  "alternatives": ["List"],
  "combinations": ["Button", "Badge", "Avatar"],
  "sourceReferences": ["https://tappqa.tobit.com/Bodywork/Designsystem/#/komponenten/daten"],
  "checkedOn": "2026-12-03",
  "stories": ["Core/DataTable:ModelActions","Core/DataTable:VisibleActions","Core/DataTable:LongActionHeading","Core/DataTable:CompactActions","Core/DataTable:Wide", "Core/DataTable:TeamMembers", "Core/DataTable:Medium", "Core/DataTable:Compact", "Core/DataTable:Empty"]
}
---
# DataTable

The application supplies the ordered page of rows, unique row/column IDs and resolved content. Each column has a label, a CSS grid track width for the wide layout, a primary/status/secondary priority and optional sorting. The first displayed data column is the primary identity. Supply one primary, at most one status and any secondary columns. Each row supplies cells keyed by column ID, a localized compact detail summary and optional trailing action. The summary contains the secondary values and status needed in the compact presentation. Keep interactive row actions in the trailing actions slot so they remain reachable. Cell formatting, sorting, page requests, selection persistence, bulk operations and filters belong to the application.

Direct native props and the forwarded ref address the table. The component owns children and uses the visible caption as its accessible name unless the consumer supplies a native naming attribute. The optional toolbar supplies application actions and explanatory state or filter content. The native table contains column headers, data rows and cells. Native sort buttons set a proposal (ascending for a new column, opposite direction for the current column). Only the actively sorted column header has aria-sort. Reset delegates to the consumer's default sort. The consumer returns to page one after changing sort or filters. Optional selection supplies selected IDs, names and a callback. Select-all adds or removes only loaded IDs and reports mixed state for a partial page. The individual native checkbox and its label express selection. Optional pagination supplies preformatted range/total/page-size text and previous/next actions with availability. Empty/error/status content and retry actions are supplied through composition. No locale assumptions, implicit data mutation or asynchronous operations.

Bodywork HTML and tobit-ds.css, 2026-12-03: surface, 1px border, 16px radius; toolbar k16/k20. Header surface-2, 42px minimum, fs-micro/700 and 0.6px tracking. Rows 64px minimum, inline k12, border-soft; hover uses hover and selection uses surface-alt. Selection and action tracks k44. The reference data tracks are minmax(180px,1.7fr), minmax(90px,.8fr), minmax(100px,.9fr), minmax(110px,1fr). Widths are externally supplied for other column sets. At 760px show primary, optional status and actions with secondary values in the detail row (k6, fs-meta); at 520px show the primary, optional selection/actions at k32 and detail at k8. The user confirmed visible sort controls above narrow records, including columns moved into the detail row. At 520px and below the toolbar also takes over the loaded-page checkbox, so the complete column header can collapse and each action has one visible focus target. Native checkbox semantics, a visible minus/check and at least 24px hit area apply to the 18-unit visual mark. Header and rows can grow to fit zoom and localized content. Small header labels use the established text-3 role for AA contrast. Default resting colors use text roles on surface; high contrast and forced colors follow host tokens/system controls. Pointer hover is supplementary. Native Tab/Shift+Tab, Enter/Space and visible focus are sufficient; no roving focus, hidden focus stops, local density size or required motion.

Verify public exports, standalone CSS, native/ref forwarding, keyboard selection and sort, loaded-page selection preserving off-page IDs, page boundaries, empty rows, small layouts, accessible naming and localized content. No open design review for this bounded API. Manual AT/visual sign-off is still required.


### Administration · READY · 2026-12-16

actionLabel replaces the empty action header with a visually hidden scoped th label. Allow at least 42px for the existing Switch track even in compact and small density layouts. The compact layout still removes the header. Require each control to carry its full localized row and action name. Check keyboard focus across updates. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: ModelActions.

### Settings · READY · 2026-12-22

ADMIN-013. Optional boolean showActionLabel defaults to false. With actions and actionLabel, show the scoped header above 520px. Share the intrinsic action track across rows, reserve at least the existing control width, wrap long labels and retain fs-micro and text-3. At 520px and below keep the compact layout and the required full action name per row. No changes to focus, order, native props or motion. Verify ModelActions, VisibleActions and CompactActions. Confirmed user decision supplementing [Bodywork Settings](https://tappqa.tobit.com/Bodywork/Designsystem/#/leitfaeden/settings). No pending design review for this scope.
