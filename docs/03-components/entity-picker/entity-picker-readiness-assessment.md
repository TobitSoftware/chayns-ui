# EntityPicker · READY · 2026-12-16

Reviewed Bodywork references from SearchBox (Textfelder & Suche and Auswahl &
Formular-Kontrollen, checked 2026-10-15). Reuse its input, chip, compact Avatar
(--k24), --surface, --text, focus ring, list positioning, keyboard and reduced
motion mapping. SectionState supplies loading, empty and error states.
No new design values or pending design review. The approved entity scope,
data contract, native mapping and tests are specified. Storybook evidence
required in Business/EntityPicker (AllKinds, SinglePerson, Remote, FailedSearch).

2026-12-16: The four Storybook scenarios passed in Chromium. At 360px Chromium
and WebKit exposed the localized combobox and listbox names and marked selected
options disabled. Checked keyboard selection, wrapping chips and empty status.


### Administration · READY · 2026-12-16

In assignment mode use a native TextField and List.Item.Action buttons with Avatar, localized action/pending/error. Omit chip callbacks. value is the current assignment set. Filter it by composite identity. Preserve query and announce failures. Tab reaches each action. Enter/Space adds once per ID. Return focus to the input on removal of the focused action only. Abort on unmount. Forward compatible input props, native handlers first with preventDefault cancellation. Test concurrent saves, exclusion, failure and cancellation. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: Assignment.
