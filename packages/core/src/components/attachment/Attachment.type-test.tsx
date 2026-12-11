import { Attachment } from '../../index.js';
import type { AttachmentProps, ComposerAttachment } from '../../index.js';

const attachment: AttachmentProps = {
  name: 'Report.pdf',
  mimeType: 'application/pdf',
  size: 1024,
  locale: 'en-US',
  onDownload: () => undefined,
  downloadLabel: 'Download report',
  onRemove: () => undefined,
  removeLabel: 'Remove report',
};

const nativeAttributes = <Attachment {...attachment} data-testid="attachment" />;

const composerAttachment: ComposerAttachment = {
  id: 'report',
  name: 'Report.pdf',
  mimeType: 'application/pdf',
  size: 1024,
  locale: 'en-US',
  onRemove: () => undefined,
  removeLabel: 'Remove report',
};

// @ts-expect-error a download action requires its accessible name
const missingDownloadName: AttachmentProps = { ...attachment, downloadLabel: undefined };
// @ts-expect-error a remove action requires its accessible name
const missingRemoveName: AttachmentProps = { ...attachment, removeLabel: undefined };
// @ts-expect-error an attachment item requires a stable ID
const missingComposerId: ComposerAttachment = { ...composerAttachment, id: undefined };

// @ts-expect-error download URLs are application-owned, not an Attachment prop
const downloadUrl: AttachmentProps = { ...attachment, downloadUrl: '/report.pdf' };
// @ts-expect-error a download action requires a callback
const missingDownloadCallback: AttachmentProps = { ...attachment, onDownload: undefined };

void [
  attachment,
  nativeAttributes,
  composerAttachment,
  missingDownloadName,
  missingRemoveName,
  missingComposerId,
  downloadUrl,
  missingDownloadCallback,
];
