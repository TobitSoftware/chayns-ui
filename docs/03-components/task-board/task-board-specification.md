---
{
  "name": "TaskBoard",
  "package": "@chayns-ui/business",
  "category": "Business",
  "status": "implemented",
  "useWhen": [
    "Show tasks, extraction proposals and deadlines from an application adapter."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/aufgaben",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Business/TaskBoard:Completion",
    "Business/TaskBoard:CompletedReadOnly"
  ]
}
---
# TaskBoard

C7 confirms controlled tasks, separate requests for completion,
extraction and follow-up, and adapter ownership of deadlines. A completed
task is only re-openable when explicitly permitted. The adapter supplies a
stable item id and does not remove a focused task row while updating its
completion state. Rejected task updates are reported through the
application's result; no optimistic update is assumed. The user must
explicitly accept a task proposal. Its source may stay navigable. Deadline
and follow-up tones and human-readable text come from the adapter. The
root/ref is a native Core Card. Core List, TaskRow, ApprovalCard,
Timeline and SectionState provide visible UI. No task mutation runs at
mount. Tests cover controlled completion, reopen permissions, visible
source links, suggestions and follow-up action callbacks.
