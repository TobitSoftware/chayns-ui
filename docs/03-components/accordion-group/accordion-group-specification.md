---
{
  "name": "AccordionGroup",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Use when related disclosures are mutually exclusive: opening one closes another in the same group."
  ],
  "doNotUseWhen": [
    "Do not use when sections must stay independently open, content must always remain visible, or a workflow has ordered steps."
  ],
  "alternatives": [
    "Accordion",
    "Tabs"
  ],
  "sourceReferences": [
    "https://tappqa.tobit.com/Bodywork/Designsystem/",
    "../accordion/accordion-specification.md"
  ],
  "checkedOn": "2026-10-07",
  "stories": [
    "Core/Accordion:Standalone",
    "Core/Accordion:DefaultOpen",
    "Core/Accordion:Grouped",
    "Core/Accordion:Wrapped",
    "Core/Accordion:Disabled",
    "Core/Accordion:List",
    "Core/Accordion:NestedGroup",
    "Core/Accordion:InsetGroupWithFields"
  ],
  "combinations": [
    "Accordion",
    "TextField",
    "Button"
  ]
}
---
# AccordionGroup — Component Specification

## Selection guide

Use when: Use when related disclosures are mutually exclusive: opening one closes another in the same group.

Do not use when: Do not use when sections must stay independently open, content must always remain visible, or a workflow has ordered steps.

Alternatives: Accordion, Tabs.

This component shares its confirmed API, native/ref, token, accessibility and acceptance
contract with [accordion specification](../accordion/accordion-specification.md).
Read that normative specification before implementation.

## Content composition · ACC-017 · 2026-12-18

Use one `Accordion.Content` for the parent's ordinary content and nested groups.
Every nested group frame aligns with the ordinary content inset, including
existing direct nesting and panels with Leading. Apply the existing inset once
per panel at each level. Lists and ordinary content can share the same block.

## Multiple groups on one page · ACC-018 · 2026-12-18

Bodywork Settings (`#settings`, `.set-group-title`) places a heading outside
each frame with k16 above and k8 below, uppercase fs-caption, weight 500,
1.2px letter spacing. Use text-3 for readable caption contrast in the examples
because muted (#7f7f7f) falls below 4.5:1 on white. The page owns this layout.
No global sibling margins or changes to group membership or exclusivity.


## ACC-022 · READY · 2026-12-22

Core/Accordion NestedReorder. Optional reorder with ordered unique child IDs, canMove(id, final zero-based index), onReorder(id,index), localized handleLabel(id), instructions and announcement(id,index,total). Disabled or disallowed sources cannot move. Group owns pointer capture on grip, nearest scroll edge scrolling, sibling header halves including actions, 2px --accent line (Highlight in forced colors). Enter/Space or click picks up, arrows skip invalid positions, Enter/Space or header click commits. Escape restores grip, Tab, leaving on release, pointer cancellation and changed order cancel. Only changed proposals notify once. Announce confirmed rendered position only. Application owns persistence, restrictions and error feedback.

User-confirmed extension to the existing Bodywork mapping. DesignSystem returned HTTP 404. No pending design review, new motion or change to other native prop/ref contracts.
