# ComposerFrame readiness

**READY — 2026-12-03.** C2 and Bodywork #composer checked 2026-12-03 fix header, spacing, surface, footer, names, focus and no motion. Core/ComposerFrame Message covers the frame layout and incoming save text.

**Address fields READY — 2026-12-15.** The user-provided Bodywork HTML and
`tobit-ds.css` establish the row, input and button styling and wrap behavior;
the address-fields contract and reduced-motion treatment are documented in the
specification. Business/MultiChannelComposer addressing stories must exercise
selection, toggles, keyboard and subject. Manual visual, screenreader, zoom and
forced-color review remain outstanding.

**Compact row revision READY — 2026-12-15.** The user requested smaller address
rows and chose a whole-row border for keyboard focus but not mouse clicks; exact
compact spacing was delegated. The specification documents the intentional
Bodywork deviation, token mapping and browser fallback. Core/ComposerAddressFields
and Business/MultiChannelComposer stories cover the rows; keyboard, mouse, zoom,
forced-color and manual visual checks remain release obligations.

**Edge-to-edge content READY — 2026-12-15.** The user explicitly requested a
padding-free composed editor and transparent footer. The specification defines
the scoped slots, ordering, unchanged spacing for other body content and the
intentional footer deviation. Storybook covers layout and composed editors.
