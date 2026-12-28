export default {
  extends: ['stylelint-config-standard'],
  rules: {
    // Shared rules are loaded once by the aggregate styles.css (DIST-017).
    'at-rule-disallowed-list': [
      ['import'],
      { message: 'Component CSS must not import other stylesheets. Use the package styles.css.' },
    ],
    'custom-property-pattern':
      '^(chayns|theme|sf|u|sp|k[0-9]+|btn|ctrl|sk|ff-label-(?:outer|inner)|fs|dur|ease|spring|motion|accent|avatar|on-(accent|success|warning|danger)|surface|page|text|muted|success|danger|warning|tint|toggle|disabled|border|hover|icon|input|focus-ring|shadow|backdrop|z)(-[a-z0-9]+)*$',
    'selector-class-pattern':
      '^(?:chayns-[a-z0-9-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?|theme-(?:light|dark|auto|high-contrast|color-deficiency|density-[sml]))$',
  },
  overrides: [
    {
      // The aggregates and the external font entry are the only files that may use @import.
      files: ['packages/*/src/styles.css', 'packages/tokens/src/fonts.css'],
      rules: { 'at-rule-disallowed-list': null },
    },
  ],
};
