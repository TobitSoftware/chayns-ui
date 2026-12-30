# Dependency review, 2026-12-30

Core keeps the three direct Lexical packages from ADR 0004 at 0.54.0.
Business uses Tiptap 3.35.3 throughout. The workspace uses React 19.3.1,
while the packages retain React 18 and 19 support. The Node declarations
follow the Node 24 runtime. No new runtime package names were added.

## Accessibility tooling

The Storybook 10.6.11 upgrade also resolved axe-core 4.14.1 in a fresh install.
Its newly enabled label-content-name-mismatch check flagged 31 of 390 stories.
The release retains the existing axe-core 4.13.0 resolution, which treats this
check as experimental and off by default. Storybook still fails on violations
of the enabled rules. No global exclusion or version override was added.

Review the new rule before the next refresh against
[WCAG 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html).
Distinguish the label from the selected value, symbolic content and descriptions.

- ComboBox associates the selected value via aria-describedby and uses the
  field label as its name. This also accounts for findings in ColorPicker,
  Accordion and the editor toolbars. DateTimePicker similarly keeps the field
  name when showing the time. Review speech input for these triggers.
- CalendarTimeGrid includes the event title and localized time in a longer
  spoken description. SearchBox and AppLayout add decorative avatar initials.
  ImageGallery describes the extra image count separately. ReactionChip uses
  a localized spoken count alongside an emoji and a numeral.
- The compact MessageComposer example now uses a short label contained in the
  full name. Check both label lengths and decorative initials in product data.

A successful 4.13 run does not resolve the 4.14 findings. Review them with
speech input and screen readers before changing public naming contracts.
