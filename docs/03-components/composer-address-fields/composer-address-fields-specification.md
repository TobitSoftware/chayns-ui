---
{
  "name": "ComposerAddressFields",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": ["Lay out controlled recipient and subject rows inside a ComposerFrame."],
  "doNotUseWhen": ["Use a standalone SearchBox for selection outside a composer."],
  "alternatives": ["SearchBox"],
  "combinations": ["ComposerFrame", "SearchBox"],
  "sourceReferences": ["../composer-frame/composer-frame-specification.md", "../multi-channel-composer/multi-channel-composer-specification.md"],
  "checkedOn": "2026-12-15",
  "stories": ["Core/ComposerAddressFields:Fields", "Business/MultiChannelComposer:Addressing"]
}
---
# ComposerAddressFields

The [ComposerFrame specification](../composer-frame/composer-frame-specification.md)
defines the complete controlled layout, native prop/ref, keyboard, accessibility,
token, responsive and motion contract. The user-provided Bodywork HTML and CSS
were checked on 2026-12-15. The Business Addressing story exercises the shared
rows and buttons; Core Fields shows composition in isolation. No unresolved
design-review item blocks this scope. Manual screenreader, visual, zoom and
forced-color review remain release obligations.
