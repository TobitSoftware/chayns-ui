---
{
  "name": "PriorityInbox",
  "package": "@chayns-ui/business",
  "category": "Business",
  "status": "implemented",
  "useWhen": [
    "Combine independent priority feeds from an application adapter."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/kommunikation",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Business/PriorityInbox:GroupedMessages",
    "Business/PriorityInbox:PageError"
  ]
}
---
# PriorityInbox

C1 confirms urgent, important and informational groups, ordered newest
first within the loaded group. Each group can paginate separately. The
consumer provides stable message ids, timestamps, localized priority,
time and origin text, navigation target, manual override and errors.
Pagination and priority changes are requests, and controlled data is the
authority. The informational group is collapsed initially. Titles and
group controls remain localizable; rows use the Core PriorityRow,
List, Accordion and ContextMenu. Failed loads use SectionState and retain
already loaded messages. The native root is a Card div with ref and
compatible native props; group headings are available for navigation.
A manual priority can only be changed when the adapter permits it and
its visible provenance is retained after a reload via the adapter.
