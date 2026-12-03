---
{
  "name": "SchedulePlanner",
  "package": "@chayns-ui/business",
  "category": "Business",
  "status": "implemented",
  "useWhen": [
    "Compose a day agenda and shared availability from the application adapter."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/kalender",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Business/SchedulePlanner:Availability",
    "Business/SchedulePlanner:AvailabilityChanged"
  ]
}
---
# SchedulePlanner

C6 confirms an app-owned date, timezone, event timestamps, available
slots and invitations. The Business layer orders overlaps by absolute
start and groups simultaneous intervals. All-day and spanning events
are rendered apart from timed rows. Displayed ranges and sources are
localized by the adapter. Native refs and props map to Core Card.
The user chooses a slot explicitly. Invite sends the selected available
slot id and its availability revision to the service adapter. The
adapter refreshes availability before sending, owns the delivery
result, and can supply a replacement list after a conflict. The UI
does not send on selection or generate a proposal. Follow-up tasks
have a separate callback and permission. Bodywork #kalender controls
presentation through DayAgenda, Card, RadioGroup, Button and SectionState.
