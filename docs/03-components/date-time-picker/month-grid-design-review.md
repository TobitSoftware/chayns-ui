# Bodywork month grid for date selection

Status: DESIGN REVIEW. PICKER-009 confirms the additional presentation.
The existing DateTimePicker retains its documented wheel contract.

## Authoritative reference

Bodywork `#picker` (Date Picker), inspected 2026-12-03. The panel uses surface,
a 1px border and 16px radius. The heading is fs-body / 600. Navigation uses
k32 controls with radius 8, surface-2, border and fs-caption. Date cells are
laid out in six rows of seven equal columns. The demo shows adjacent-month days, a
selected day and navigation across months. Day buttons use k36 and radius 10, with k3 vertical cell padding. Today uses
an inset 2px accent ring and weight 600. The selected day uses accent,
on-accent and weight 600. Outside days are muted and do not select a date
in the demo. Hover feedback uses dur-micro and ease-enter. Local labels
and date formatting belong to the consumer under the current i18n rules.

## Existing contracts to reuse

DateTimePicker already specifies calendar-date normalization, localized
accessible names, native trigger forwarding and optional bounds. Reuse its
date handling for the supported date-only mode. The visible month and focus
are separate from the selected value. A month change alone must not emit a
new selected date. Keyboard operation can follow the [WAI-ARIA APG Date Picker grid conventions](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/), with one day in the Tab sequence and arrow,
Home/End and Page Up/Down navigation. AC testing covers month/year boundaries,
keyboard focus, announcement of the visible month, bounds, wrapped labels,
200% zoom, reduced motion and retaining the wheel examples.

## Product choices needed for READY

- Bodywork displays the chosen date and grid in an inline demo. For the
  actual control, confirm whether the grid is persistent inline, opens from
  the date trigger, or supports both as explicit placements. A popup needs a
  confirmed Escape and dismissal contract. No modal dialog is in scope.
- Bodywork shows a Monday-first Gregorian grid. Confirm whether Monday is
  a product rule or the consumer supplies the first day of week. The consumer
  supplies resolved local text either way.

No product API, modal behavior, locale default or new design tokens are
inferred from the demo. These two choices block implementation. The grid
requires its own Storybook examples for the confirmed placement, selected
date, keyboard navigation, disabled dates and a month boundary before READY
can be verified in code.
