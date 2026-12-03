---
{
  "name": "ContactProfile",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Present identity, contact channels and relationship history."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/muster/kontakte",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/ContactProfile:Profile"
  ]
}
---
# ContactProfile

C5 defines the consumer-owned identity, channels and records. The native
root forwards compatible props/ref. A k52 avatar, name and context form the
header. Channels are named native links in supplied order. History entries
are native anchors when an href is supplied and keep a visible time and
source. Optional related data is wrapped in a separate layout column.
Bodywork #kontakte uses 16px card radius, k20/k22 header, k14/k22 channels,
k16/k22 history, border-soft separators, k14 header gap and k8 channel gap.
History rows use k9/k10 and radius 10 with k32 icon tile. At narrow widths
the two columns stack while DOM and focus order remain stable. Focus is
native and visible through List and links. No decorative animation.

Core/ContactProfile also documents the compact RelationshipTrend view
used by the Business dossier. The graph displays the consumer-supplied
numeric scale as proportional bars. Eight weekly bars are shown in
Bodywork, height 64px, k5 gap, radius 4. The latest two use accent, prior
two accent-400 and older surface-alt. The consumer supplies localized
scale/trend information and individual value descriptions. Heading fs-meta
and trend fs-caption. No animation, selection or analytics computation.
