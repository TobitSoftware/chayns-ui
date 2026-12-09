import type { AttachmentProps, ComposerAttachment } from '../../index.js';

const attachment: AttachmentProps = {
  name: 'Report.pdf',
  mimeType: 'application/pdf',
  size: 1024,
  locale: 'en-US',
  downloadUrl: '/report.pdf',
  downloadLabel: 'Download report',
  onRemove: () => undefined,
  removeLabel: 'Remove report',
  'data-testid': 'attachment',
};

const composerAttachment: ComposerAttachment = {
  id: 'report',
  name: 'Report.pdf',
  mimeType: 'application/pdf',
  size: 1024,
  locale: 'en-US',
  onRemove: () => undefined,
  removeLabel: 'Remove report',
};

// @ts-expect-error a download link requires its accessible name
const missingDownloadName: AttachmentProps = { ...attachment, downloadLabel: undefined };
// @ts-expect-error a remove action requires its accessible name
const missingRemoveName: AttachmentProps = { ...attachment, removeLabel: undefined };
// @ts-expect-error an attachment item requires a stable ID
const missingComposerId: ComposerAttachment = { ...composerAttachment, id: undefined };

void [attachment, composerAttachment, missingDownloadName, missingRemoveName, missingComposerId];
