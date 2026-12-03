---
{
  "name": "AiApproval",
  "package": "@chayns-ui/business",
  "category": "Business",
  "status": "implemented",
  "useWhen": [
    "Compose an AI proposal with explicit approval and a typed service adapter."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/ki-sidekick",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Business/AiApproval:Approval",
    "Business/AiApproval:FailedRetry",
    "Business/AiApproval:ReadOnlyProposal"
  ]
}
---
# AiApproval

C3 confirms a consumer adapter that owns execution and TeamTalk audit
logging. All records have object id and proposal id. Each execution has a
stable service idempotency key. Approval, rejection and retry are distinct
requests. The UI never initiates an execution as a side effect of rendering.
A local pending operation blocks repeated clicks until the adapter promise
settles. The persistence guarantee is provided by the service. Permission
callbacks are optional. A rejected adapter promise renders app-provided
failure copy. The adapter then supplies persistent proposed, running,
success, error or rejected state and the recorded result. A recorded log
link can be opened as a native anchor. A successful or rejected record
has no repeat approval action. Allowed retry uses the same service key.
The native root/ref are those of Core ApprovalCard. The approved visual
and Accessibility contracts are inherited without adding CSS. Interaction
acceptance includes repeat activation, denied permissions, errors, retry
and retaining a navigable log link.
