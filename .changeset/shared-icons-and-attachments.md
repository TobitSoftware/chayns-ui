---
"@chayns-ui/core": minor
"@chayns-ui/business": minor
"@chayns-ui/layout": patch
---

Add a public `Icon` component with inherited color and font size, Regular-to-Solid hover feedback, informative and explicitly controlled weights, and shared rendering across Core, Layout and Business.

Add a reusable `Attachment` component with optional previews, MIME-based fallback icons, download and remove actions, and responsive widths capped at 24rem. Long file names truncate with ellipsis and expose the full name through `title`.

**Migration required:** MessageComposer and SideKickInput attachments now use structured file data. Replace `content` with `name`, `mimeType`, byte `size`, explicit `locale`, and optional `preview`, retaining each item's `id`. Replace the composer-level `onAttachmentRemove` callback with an item-level `onRemove` callback and `removeLabel`. Downloads require both `downloadUrl` and `downloadLabel`.

Add `Avatar.backgroundColor` for transparent images and `List.Item.active` with an `--accent-201` background that takes precedence over hover and extends behind hover actions.

Add `disableHoverLift` to Button, IconButton and SplitButton. Match IconButton heights to single-line text buttons and reduce SplitButton trigger padding to avoid increasing the control height.
