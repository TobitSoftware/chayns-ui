---
{
  "name": "VerificationBadge",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Expose confirmed identity status beside a name or avatar."
  ],
  "doNotUseWhen": [
    "Choose the components whose documented use case fits the task."
  ],
  "alternatives": [],
  "combinations": [],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/DesignSystem/#/komponenten/status",
    "../bodywork-implementation-decisions-2026-12-03.md"
  ],
  "checkedOn": "2026-12-03",
  "stories": [
    "Core/VerificationBadge:VerifiedIdentity"
  ]
}
---
# VerificationBadge

B7 confirms that only an already verified identity receives the mark.
The span uses role img and a caller-provided aria-label and forwards other
compatible props/ref. The icon is decorative and never a focus target.
The consumer controls placement and chooses when verification is shown.
Bodywork .badge-verify checked 2026-12-03. k16 circle, accent and on-accent,
fs-micro × .85 with a Regular check. No local size or motion. Avatar inset
belongs to the parent badge slot and the parent must convey the status to
assistive technology if its slot is decorative. Core/VerificationBadge
VerifiedIdentity demonstrates the accessible label after a name.
