---
'@chayns-ui/core': minor
'@chayns-ui/business': minor
'@chayns-ui/layout': major
---

Load every component stylesheet only once. Component CSS files no longer import other stylesheets such as `icon.css` or `button.css`.

Breaking: load `@chayns-ui/core/styles.css` once, before the Layout or Business styles. If you import single CSS files instead, also import the dependencies listed in the package README.
