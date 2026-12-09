---
{
  "name": "Attachment",
  "package": "@chayns-ui/core",
  "category": "Core",
  "status": "implemented",
  "useWhen": [
    "Present a file with its name, type, size and optional preview or actions."
  ],
  "doNotUseWhen": [
    "Do not use for file selection, upload progress, validation or persistence."
  ],
  "alternatives": [
    "consumer-provided file presentation"
  ],
  "combinations": [
    "MessageComposer",
    "SideKickInput"
  ],
  "sourceReferences": [
    "User-provided attachment reference image, checked 2026-12-09"
  ],
  "checkedOn": "2026-12-09",
  "stories": [
    "Core/Attachment:MimeFallback",
    "Core/Attachment:WithPreview",
    "Core/Attachment:Actions",
    "Core/Attachment:LongName",
    "Core/Attachment:Narrow"
  ]
}
---
# Attachment — Component Specification

## Selection guide

Use when: Present one file as a compact attachment item with optional preview,
download and removal actions.

Do not use when: Select/upload files, report upload state, validate content, or
persist a file. Those responsibilities remain with the consumer or
`FileUpload`.

## Metadata

- Component Name: Attachment
- Component Category: Core
- Specification Status: READY FOR IMPLEMENTATION
- Owner / Responsible Area: chayns UI Core
- Design Reference: User-provided attachment reference image, 2026-12-09
- Related Components: MessageComposer, FileUpload, IconButton
- Decision IDs: ATTACHMENT-001-003
- Last Reviewed: 2026-12-09

## Purpose and boundaries

`Attachment` presents one file's identity and metadata. It owns only this
presentation and its optional download/remove affordances. It does not own file
selection, upload, validation, storage, retry, or business state.

`MessageComposer` owns the list and creates one `Attachment` per consumer
record. `SideKickInput` forwards the same records unchanged and includes their
ordered IDs in its existing draft snapshot.

## Anatomy and composition

- A compact bordered, rounded row matching the supplied reference.
- Optional `preview` at the leading edge. Preview content is decorative and
  constrained to the preview area; it must not contain interactive controls.
- Without `preview`, a decorative Font Awesome file icon is selected from the
  MIME type.
- The text column shows the file name on one truncated line and a secondary
  line containing the short MIME-derived type name and formatted file size.
- Optional download link and remove button appear at the trailing edge.

No public Compound Parts or file-type-specific component variants are exposed.

## Public API and native contract

```ts
import type { ComponentPropsWithRef, ReactNode } from 'react';

interface AttachmentBaseProps {
  name: string;
  mimeType: string;
  size: number;
  locale: string;
  preview?: ReactNode;
  disabled?: boolean;
}
type DownloadActionProps =
  | { downloadUrl: string; downloadLabel: string }
  | { downloadUrl?: never; downloadLabel?: never };
type RemoveActionProps =
  | { onRemove: () => void; removeLabel: string }
  | { onRemove?: never; removeLabel?: never };
type AttachmentProps = Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'dangerouslySetInnerHTML'
> &
  AttachmentBaseProps &
  DownloadActionProps &
  RemoveActionProps;
```

`name`, `mimeType`, `size`, and `locale` are required. `size` is a finite,
non-negative byte count. `locale` is a required BCP-47 locale and is used only
to format the size; locale is never inferred.

`downloadUrl` requires a complete localized `downloadLabel`. The action is an
`<a href>` so it retains native download/navigation semantics. It uses the
visual classes and icon styling of a ghost IconButton with hover lift disabled.
`onRemove` requires a complete localized `removeLabel`; it renders a native
ghost `IconButton` with hover lift disabled. Missing labels for enabled actions
are developer errors. When disabled, both actions remain visible but disabled:
the button is natively disabled and the link is removed from keyboard
navigation and prevents navigation.

The root is a non-interactive `div`; compatible native `div` props and ref are
forwarded. `children` and `dangerouslySetInnerHTML` are excluded. The optional
preview is hidden from the accessibility tree; the visible file name and
metadata provide the file's text content.

## MIME presentation

MIME types are trimmed, lowercased and stripped of parameters before matching.
The icon families are:

| MIME family/type | Icon | Short type name |
|---|---|---|
| `application/pdf` | `fa-file-pdf` | PDF |
| `image/*` | `fa-file-image` | MIME subtype, uppercased |
| `audio/*` | `fa-file-audio` | MIME subtype, uppercased |
| `video/*` | `fa-file-video` | MIME subtype, uppercased |
| `text/csv` and Excel/OpenDocument spreadsheet MIME types | `fa-file-excel` | CSV, XLS, XLSX or ODS |
| PowerPoint/OpenDocument presentation MIME types | `fa-file-powerpoint` | PPT, PPTX or ODP |
| ZIP, RAR, 7z, TAR and GZIP MIME types | `fa-file-zipper` | ZIP, RAR, 7Z, TAR or GZ |
| other `text/*`, JSON/XML/RTF/YAML and Word/OpenDocument text MIME types | `fa-file-lines` | TXT, MD, HTML, JSON, XML, RTF, YAML, DOC, DOCX or ODT |
| other MIME types | `fa-file` | normalized MIME type |

Known MIME labels are short language-neutral file-type abbreviations. Unknown
MIME values are shown as supplied (after normalization); they are not translated
or inferred from the file name. A supplied preview replaces the MIME icon but
does not change the MIME-derived text label.

## File size formatting

Use decimal units B, kB, MB, GB and TB, dividing by 1,000 at each step. Bytes
are shown as an integer; larger units use at most one fractional digit, with
rounding and decimal separator from `Intl.NumberFormat(locale)`. Zero is `0 B`.

## Interaction, state and accessibility

The download action is a native link; the remove action is a native button.
Both have complete consumer-provided accessible names and visible focus.
Download is only rendered when `downloadUrl` exists; remove is only rendered
when `onRemove` exists. `disabled` preserves the affordance visually but makes
it inoperable and removes the disabled link from sequential keyboard focus.
The component adds no focus target of its own.

Text may truncate only the visible file name; its full string remains available
to assistive technology and is also set as the native `title` on the name
element. The title is supplementary, not the accessible name or a replacement
for an accessible Tooltip component. The size/type line may wrap as needed. Preview and
file-type icons are decorative and never the sole source of file identity.

## Design and layout contract

Match the 2026-12-09 user-provided reference: preview/icon at inline start,
filename and type/size in the flexible middle, optional actions at inline end,
one compact outlined surface with rounded corners. Use existing surface,
border, text and spacing tokens; no new token or local density API. File names
must not force overflow at narrow widths. ATTACHMENT-003 confirms a global
maximum width of `min(100%, 24rem)`, including padding and borders; this applies
to standalone attachments as well as MessageComposer/SideKickInput. Composer
list items use a non-growing 24rem flex basis and shrink to the available
width. The text column shrinks and the single-line filename ends in an
ellipsis while preview and actions retain their dimensions. This is an
explicit user-confirmed layout refinement, not a screenshot-derived measure.
The action controls use the existing
ghost IconButton visual contract and `disableHoverLift`; the download anchor
uses the same appearance while preserving link semantics.

Reduced Motion adds no animation. Forced-colors preserves the border, text,
focus and system link/button affordances. Light/dark/high-contrast, localized
size output, zoom/reflow, long names and narrow width are visual acceptance
cases.

## Test and visual verification contract

Test MIME parsing and all documented icon/label groups plus unknown types,
preview precedence, localized decimal sizes at boundaries, invalid size/locale
and missing action labels, native link/button behavior, disabled action
behavior, accessible action names, native prop/ref forwarding, long-name
truncation, and server rendering.

Visual evidence must cover the supplied reference composition, preview and
MIME-icon fallback, each optional action combination, long localized name,
light/dark/high-contrast/forced-colors and narrow/zoomed layouts.

## Open decisions

No blocking component-specific decisions remain. The component is limited to
file presentation; upload and file lifecycle remain external.

## Readiness

The readiness assessment authorizes implementation within this contract.
