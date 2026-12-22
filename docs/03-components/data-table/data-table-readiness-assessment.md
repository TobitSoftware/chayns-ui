# DataTable readiness assessment

2026-12-03 · **READY for the native reading table described in the specification.**

The user confirmed application-controlled rows, column widths and priorities, sort and selection proposals, pagination and a visible compact sort action. The Bodywork data section supplies the wide grid and the 760px and 520px container treatments. See the specification for geometry, token, keyboard, reduced-motion and content contracts. No design review blocks this scope. Rich editing, drag reordering, a grid keyboard model, data fetching, bulk transactions and filter design require separate contracts.

Planned evidence: Core/DataTable:TeamMembers for controlled sorting, mixed selection and page changes; Core/DataTable:Compact for persistent sorting and readable secondary values. Compare wide/medium/narrow in a browser, inspect the accessibility tree, run keyboard and forced-color checks. Screenreader and complete visual acceptance are separate release checks.


### Administration · READY · 2026-12-16

actionLabel replaces the empty action header with a visually hidden scoped th label. Allow at least 42px for the existing Switch track even in compact and small density layouts. The compact layout still removes the header. Require each control to carry its full localized row and action name. Check keyboard focus across updates. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: ModelActions.

### Settings · READY · 2026-12-22

ADMIN-013. Optional boolean showActionLabel defaults to false. With actions and actionLabel, show the scoped header above 520px. Share the intrinsic action track across rows, reserve at least the existing control width, wrap long labels and retain fs-micro and text-3. At 520px and below keep the compact layout and the required full action name per row. No changes to focus, order, native props or motion. Verify ModelActions, VisibleActions and CompactActions. Confirmed user decision supplementing [Bodywork Settings](https://tappqa.tobit.com/Bodywork/Designsystem/#/leitfaeden/settings). No pending design review for this scope.
