---
'@chayns-ui/core': minor
---

Breaking change to the pre-1.0 activity API. Replace running `ActivityDisclosure` calls with `ActivityStatus` and pass the current step as `action`. Import `@chayns-ui/core/activity-status.css` when using individual styles. `ActivityDisclosure` now requires `completedLabel` and shows only completed steps, each with optional expandable React details.
