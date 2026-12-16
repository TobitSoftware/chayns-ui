# Icon — Component Implementation Readiness Gate

- Gate Result: READY
- Gate Date: 2026-12-09
- Relevant Decision: ICON-004
- Specification: [icon-specification.md](icon-specification.md)

The user confirmed the public leaf API, direct hover, explicit controlled
weights, informative Regular icons, native span/ref and labelled semantics,
Brands/custom compatibility and migration across Core, Layout and Business.
Existing Bodywork-derived icon rules, reviewed 2026-10-06, supply the weight
reference; no new geometry, state animation, dependency or font is authorized.

Core/Icon Default, Informative, Controlled and Brands record the intended story
cases. Unit/type/SSR and existing owner stories cover regression requirements;
their presence does not claim successful execution. Manual screenreader,
font, theme and zoom acceptance remain required before release.
No open implementation-relevant product or design decision remains.


### Administration · READY · 2026-12-16

Explicit iconStyle wins over active and hover for a Classic glyph. Use FA7 regular, solid, light, duotone solid or sharp solid. Brands and custom glyphs keep their family. Existing labelled image or decorative semantics remain. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: StylePreview.
