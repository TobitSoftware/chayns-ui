---
'@chayns-ui/layout': major
---

Add accessible chevron controls for overflowing Tabs in both appearances. In
AppLayout, adjust the attached panel's upper-left corner to match the first
visible tab, including its inactive background.

**Migration required:** every `Tabs.List` must supply non-empty, localized
`scrollLeftLabel` and `scrollRightLabel` props for the new controls.
