---
{
  "name": "DateTimePicker",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Select a controlled local date, time or combined date and time using the confirmed wheel control."
  ],
  "doNotUseWhen": [
    "Do not use for free text, timezone selection or calendar navigation."
  ],
  "alternatives": [
    "CalendarDatePicker"
  ],
  "sourceReferences": [
    "date-time-picker-specification.md#metadata",
    "../../01-decisions/ui-decision-register.md"
  ],
  "checkedOn": "2026-10-06",
  "stories": [
    "Core/DateTimePicker:Time",
    "Core/DateTimePicker:DateMode",
    "Core/DateTimePicker:InlineDateTime",
    "Core/DateTimePicker:InlineTimeWithEnlargedText"
  ],
  "combinations": [
    "TextField",
    "Button"
  ]
}
---
# DateTimePicker — Component Specification

The additional Bodywork month grid is covered by PICKER-013 and the
[month grid design review](month-grid-design-review.md). This specification
covers the wheel-based control.

## Selection guide

Use when: Select a controlled local date or time using the confirmed wheel control.

Do not use when: Do not use for free text, combined date/time, timezone selection or calendar navigation.

Alternatives: CalendarDatePicker.

## Metadata

- Component Name: DateTimePicker
- Component Category: Core
- Specification Status: IMPLEMENTED
- Owner / Responsible Area: chayns UI Core
- Design Reference: Pre-implementation DateTimePicker POC, confirmed by user on 2026-09-23; no Bodywork reference exists yet.
- Relevant Decision IDs: CORE-001–007, CORE-009, CORE-010, CORE-012, CORE-014, CORE-016, PICKER-001–011
- Foundation Dependencies: `@chayns-ui/tokens`, global density and theme classes
- Related Components: ComboBox (dropdown placement only), TextField (floating-label reference)
- Last Reviewed: 2026-10-07

## Purpose and Boundaries

DateTimePicker is a controlled Core form control for selecting a local date, time or combined date and time from cyclic, pointer-draggable wheels. It owns presentation, temporary open state, wheel interaction, date normalization and accessibility relationships. It does not submit native form data, manage validation, translate consumer text or choose a locale or time zone.

Use it for a constrained date or time selection where the wheel interaction is appropriate. Do not use it for an arbitrary date-time range, a calendar grid, a text entry field, a duration, time-zone selection or native form submission.

## Public API

```ts
type DateTimePickerMode = 'date' | 'date-time' | 'time';
type DateTimePickerMinuteStep = 1 | 5 | 15 | 30;

interface DateTimePickerWheelLabels {
  day: string;
  dayPeriod: string;
  hour: string;
  minute: string;
  month: string;
  year: string;
}

interface DateTimePickerProps
  extends Omit<
    React.ComponentPropsWithRef<'button'>,
    | 'aria-controls'
    | 'aria-expanded'
    | 'aria-haspopup'
    | 'aria-label'
    | 'aria-labelledby'
    | 'children'
    | 'onChange'
    | 'type'
    | 'value'
  > {
  label: string;
  inline?: boolean;
  locale: string;
  minDate?: Date;
  maxDate?: Date;
  minuteStep?: DateTimePickerMinuteStep;
  mode?: DateTimePickerMode;
  onChange: (value: Date) => void;
  placeholder: string;
  value: Date | null;
  wheelLabels: DateTimePickerWheelLabels;
}
```

`mode` defaults to `time`; `minuteStep` defaults to `1` and accepts only `1`, `5`, `15` or `30`. `label`, `placeholder` and all `wheelLabels` are consumer-resolved localizable text. Compatible native button props are forwarded to the trigger except the documented collisions. The trigger type is always `button`; it has no `name` prop or hidden form input. The forwarded ref targets the native trigger button. `inline` defaults to `false`; when `true`, it renders only the wheel area, selection overlay and the mode's required wheel listboxes. It has no trigger, dialog, portal or forwarded native button props.

The consumer owns `value`. Selecting a wheel value immediately calls `onChange` with a new local `Date` while retaining the dropdown. A `null` value displays `placeholder`; the first selection uses the current local date and time as its basis.

## Anatomy and DOM

- Root: positioning-only `div`, or the embedded wheel panel when `inline` is `true`.
- Trigger: one labelled native `button`.
- Label: associated visible floating `label` when no value is selected; a set value replaces it visually.
- Popup: portalled `role="dialog"` in `document.body`, fixed-positioned below the trigger. Absent in inline mode.
- Wheels: one focusable `role="listbox"` per selected unit with button-backed `role="option"` entries.
- Selection: one decorative central overlay per popup using 10% accent opacity.

The component has no public compound parts, Context, local S/M/L prop, loading state, error state or motion prop.

## Modes, Locale and Value Rules

`time` renders hour and minute wheels. The minute wheel contains values from 00 to 59 at the configured `minuteStep`. A controlled minute that is not aligned with the step is display-normalized down to the preceding valid step without calling `onChange`. The resolved locale decides whether it renders 24-hour values or adds a localized day-period wheel for a 12-hour cycle. A German trigger appends `Uhr` to the locale-formatted time.

`date` renders day, localized month and year wheels in the ordering produced by `Intl.DateTimeFormat(...).formatToParts()`. `date-time` renders those date wheels before the time wheels and applies both date boundaries and minute normalization. It uses the local browser time zone. Years span the current year plus/minus 100 unless `minDate` and/or `maxDate` reduce the interval. Changing a month or year clamps the day to the last valid day.

`minDate` and `maxDate` apply to `date` and `date-time`. An externally provided out-of-range date is display-normalized to the nearest boundary without calling `onChange`. Supplying `minDate > maxDate` throws `DateTimePicker requires minDate to be earlier than or equal to maxDate.`

## Interaction, Keyboard and Focus

The trigger calls consumer `onClick` first. If that handler calls `preventDefault()`, the internal toggle does not run. Trigger click toggles the popup. Escape closes the popup from either the trigger or a wheel, then restores focus to the trigger. A pointer press outside closes it and restores focus.

Each wheel supports pointer dragging, mouse-wheel scrolling, click selection, Arrow Up/Down for adjacent values and Home/End for first/last values. Tab follows native order between wheels. The wheel list is repeated and resets away from its physical edges to create a visually unbounded cycle. The central option remains large and opaque; adjacent values are progressively transformed away in perspective. In inline mode, Escape has no close action because there is no popup or trigger to restore. It is not consumed, so a containing popup can perform its confirmed Escape dismissal (hover-action popup composition, 2026-12-08).

## Visual Contract

The popup follows the confirmed POC: surface background, border, popover shadow, a central `rgb(var(--accent-rgb), 0.1)` selection band and a five-row viewport. It is portalled to `document.body` and fixed-positioned from the trigger's viewport rectangle, including viewport-aware repositioning on resize and scroll. Each wheel has a 3D perspective and uses only `transform` and `opacity` for its wheel presentation. Date and combined DateTime selection bands follow the measured wheel content, which is centered when the trigger makes the popup wider. Time wheels are centered in the trigger-wide popup so its selection band does not become too narrow. The date band's inline end uses `--k5` to give its outer year value additional inner space. Combined date-time wheels have a `--k8` visual gap between date and time. The inline panel uses `--k12` padding so its selected area and wheel text retain sufficient separation from its outer border; its selection band spans the full wheel area, increasing the space from its outer selected values to the band edges. The trigger uses its intrinsic content width and reserves the width of its longest valid time display. In date mode, it reserves every valid month/year end-date instead, so choosing a shorter month never reduces the trigger width. A placeholder contributes only while no value is selected, preventing value-dependent width shifts without retaining empty-state width once a value is present. The popup is at least trigger-wide and expands to the measured sum of its Wheel widths when that is larger. Every Wheel is explicitly set to the width of its widest option, so localized month labels are never clipped. The time mode has a 100px minimum inline size. The container owns external placement and optional sizing.

The wheel keeps its five-row viewport at larger text sizes. Its rows, scroll
padding and selection band use the same height, starting at `--k40` and allowing
the text line height to grow. Scroll positioning retains fractional row heights
throughout the repeated cycle. `InlineTimeWithEnlargedText` checks centering
before and after keyboard selection.

## Accessibility

`label` is the trigger's accessible name. When a value is present, the visual label and placeholder are omitted while this accessible name remains available. In inline mode, it labels the wheel `group`. `wheelLabels` name every wheel. The popup is exposed as a dialog, the wheels as listboxes and current wheel entries with `aria-selected`. Native `disabled` disables the trigger and prevents opening; in inline mode it disables each wheel and removes it from tab order. Focus-visible styling uses the established focus-ring tokens. No positive `tabindex`, focus trap or programmatic focus other than close restoration is used.

## Validation and Evidence

Unit tests cover opening/closing, portal ownership, Escape restoration, immediate wheel changes, combined inline selection with minute intervals, stable date sizing, consumer click cancellation and out-of-range normalization. Storybook supplies controlled time, date and inline combined stories. Package CSS is exported as `@chayns-ui/core/date-time-picker.css` and through `@chayns-ui/core/styles.css`.

## Foundation audit — 2026-10-06

The separately approved Wheel POC remains the reference for this component.
Only the central copy of each repeated wheel option participates in the accessibility
tree; options are never individual Tab stops. Each wheel owns focus and exposes its
selected option through aria-activedescendant. Pointer interaction retains wheel
focus, and pointer cancellation ends the gesture. Tests cover repeated copies,
selection, Tab traversal and Escape focus restoration. Consumer refs retain cleanup.

## Picker internals audit — 2026-10-06

The 2026-10-06 width/conditional-label refinement is retained. Locale formatters and
complete time sizing examples are reused when the locale, mode and minute step do
not change; value changes do not rebuild up to 1,440 formatters and hidden sizing
nodes. A memoized internal sizer keeps exact font-dependent longest-content sizing.
Wheel interaction, value/formatting logic and native trigger/popup DOM ownership are
separate internal modules. Public props, selection, widths and accessible names are
unchanged. Regression tests cover value updates, formatter reuse, hidden labels,
wheel keyboard traversal and close-focus restoration. Initial time sizing still renders
all valid examples; this remains a measurable performance cost, not a claim of zero cost.
