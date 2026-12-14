---
{
  "name": "CalendarSourceList",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Show grouped calendars with their colour and let the user toggle their visibility."
  ],
  "doNotUseWhen": [
    "Select options without a calendar colour; use Checkbox directly."
  ],
  "alternatives": ["Checkbox"],
  "combinations": ["CalendarTimeGrid", "CalendarDatePicker", "Button", "IconButton"],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/#/muster/kalender",
    "../../01-decisions/ui-decision-register.md"
  ],
  "checkedOn": "2026-12-14",
  "stories": ["Core/CalendarSourceList:Grouped"]
}
---
# CalendarSourceList

CAL-014 defines this Core composition. It owns no data loading; the consumer
passes `groups` of `{ id, label, sources }` and controls each source's
`checked` state. `onToggle(id, checked)` reports the native checkbox change.
Each source has `id`, `name`, optional `color` and optional `action` node. An
optional `footer` node follows the groups. The root `div` forwards compatible
native props and the ref; `children` and the native `onToggle` are omitted.

Each group renders a level-3 heading and a `List` labelled by that heading. A
row holds an 8px colour dot (Bodywork `.cal-account`, checked 2026-12-14), the
standard `Checkbox` labelled by the calendar name and the optional trailing
action. The dot is decorative and hidden from assistive technology; the name
identifies the calendar. A missing colour falls back to `--muted` (CAL-002).
Forced colors draw the dot in `CanvasText`. Checkbox keeps its own geometry,
focus ring and motion; Checkbox gets no colour prop.

Group heading `--fs-body` 500 `--text`; groups are separated by `--k16`,
heading and list by `--k4`; dot, checkbox and action by `--k8`. Long names wrap.
There is no own motion. Keyboard behaviour is native: Tab reaches each checkbox
and action, Space toggles.

Unit tests cover headings, list names, actions, footer and toggles. Storybook
`Grouped` toggles a calendar. Browser and screenreader checks remain required
before release.
