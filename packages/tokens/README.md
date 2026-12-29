# @chayns-ui/tokens

Resolved chayns UI baseline, color and patch CSS plus an SSR-safe accent-color resolver. CSS
artifacts are compiled with Dart Sass during the package build.

```ts
import { cssVar, resolveThemeColors } from '@chayns-ui/tokens';
import '@chayns-ui/tokens/baseline.css';
import '@chayns-ui/tokens/patch.css';

const themeColors = resolveThemeColors('#005eb8');
const buttonPadding = cssVar('--btn-py');
```

`baseline.css` (also exported as `token.css`) includes the scale, motion, color and font stylesheets. It loads Roboto 300/400/500/700 and Font Awesome 7 from `https://api.chayns-static.space` and sets the inherited root font family and body size (S 12.6px, M 14px, L 15.75px). Applications with a Content Security Policy include the CDN in `style-src` and `font-src`. `fonts.css` alone registers the fonts without setting the document size. Their individual exports are available for selective use. Load component CSS separately.

The baseline also applies global native scrollbar styles. On hover-capable devices
outside forced-colors mode, thin scrollbars are transparent until the scroll
container is hovered or contains focus, then use `--border` for the thumb and a
transparent track. This includes hybrid devices such as Windows laptops with a
touchscreen. Devices whose primary input cannot hover and forced-colors modes
retain native scrollbar appearance. The document scrollbar becomes visible
when the pointer is over the page or focus is within it.
With `scrollbar-gutter: auto`, containers using `overflow: auto` reserve space
for classic scrollbars only when their content overflows.
Overlay scrollbars do not reserve space; unsupported browsers keep their native
behavior. Component styles that explicitly hide scrollbars still take precedence.

Chromium on Windows draws arrow buttons on standard scrollbars. Importing
`@chayns-ui/tokens` (for example for `resolveThemeColors`) sets `data-chayns-win`
on `html` in Chrome and Edge on Windows, and the CSS then renders the same
scrollbar without them. Applications that use only the CSS add
`import '@chayns-ui/tokens';` to their entry point. Other platforms are unaffected.

The application sets the returned CSS variables and one of `.theme-light`, `.theme-dark`, or
`.theme-auto` on `html`. `.theme-auto` uses `prefers-color-scheme` to select Light or Dark mode.
It can be combined with `.theme-high-contrast` and `.theme-color-deficiency` like the explicit
mode classes. `resolveThemeColors` calibrates accent colors in OKLCH against the mode surface and
returns the mode-specific accent, hover and active CSS variables. In both standard modes,
the resolver calibrates against `--surface-alt`. It is the darkest of the four backgrounds
in light mode and the lightest in dark mode. This keeps accent text contrast at or above
4.5:1 on `--page`, `--surface`, `--surface-2` and `--surface-alt`.

`scale.css` defaults to density M;
`.theme-density-s` and `.theme-density-l` override only `--sf`. `cssVar` accepts only exported,
known token names, providing autocomplete and type checking in TypeScript-aware IDEs.

`hasColorContrast(foreground, background, minimum)` checks opaque `#RRGGBB`
colors against a WCAG contrast threshold from 1 to 21. Invalid values throw; the
caller supplies the resolved surface and chooses a suitable fallback color.

## Embedded applications

Use `@chayns-ui/tokens/scoped.css` instead of the baseline in a shared host.
It resolves color, scale, typography and motion on the application element with
`.chayns-ui` and its theme classes, and restricts scrollbar styling to that tree.
Typography uses the host's inherited font family and size, with existing text
roles scaled relative to the body role. Normal text uses `--text` and headings
(`h1` to `h6`) use `--accent`, overriding the element colors of the host's chayns CSS. Geometry uses the M scale. Use Core
ThemeScope to supply the theme classes and pass `resolveThemeColors(accent)` as
`themeColors`. Fonts are a separate host import.
