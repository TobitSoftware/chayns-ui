---
{
  "name":"DateRangePicker",
  "package":"@chayns-ui/core",
  "category":"Core",
  "status":"implemented",
  "useWhen":["Confirm an inclusive local date interval in a compact field."],
  "doNotUseWhen":["Select a time or edit dates inline."],
  "alternatives":["CalendarDatePicker","DateTimePicker"],
  "combinations":["Accordion"],
  "sourceReferences":["date-range-picker-specification.md#metadata","../../01-decisions/ui-decision-register.md"],
  "checkedOn":"2026-12-22",
  "stories":["Core/DateRangePicker:Travel"]
}
---
# DateRangePicker

## Metadata

RANGE-001 · READY · 2026-12-22. Bodywork DesignSystem #/komponenten/auswahl,
Datum & Zeit, Reisezeitraum returned 404. User approved existing patterns as
the reference. No outstanding design review. Storybook Core/DateRangePicker Travel.

Use a DateTimePicker trigger with a floating label, wrapping value and native
button ref/props. Own type, children, value, change, popup relationship and
name from label and displayed value. Consumer click runs first and may cancel.
Required label, locale, today, firstWeekday, labels (CalendarDatePicker labels
plus apply/cancel) and controlled value (null or complete inclusive local dates).
Format with Intl.DateTimeFormat.formatRange. No parsing or time zone conversion.

Open a native modal dialog anchored to the button on desktop, bottom sheet
with CommandPalette --backdrop-dialog through 640px. Use DateTimePicker
surface, border, k12 radius, k8 padding and shadow-pop, no new motion.
Focus the active date, keep Tab inside. CalendarDatePicker range owns navigation,
selection, earlier restart, same-day completion and announcements. Disable Apply
until complete. Close before notifying onChange once for changed days only.
Escape, outside press, Cancel and external date changes discard, restore focus
to the available trigger. Disable closes. Test month/DST boundaries, localized
labels, narrow widths, keyboard and controlled changes.
