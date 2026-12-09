import { forwardRef } from 'react';
import type { ForwardRefExoticComponent, PropsWithoutRef, RefAttributes } from 'react';

import IconButton from '../icon-button/IconButton.js';
import Icon from '../icon/Icon.js';
import type { AttachmentProps } from './Attachment.types.js';
import type { IconName } from '../icon/Icon.types.js';

const archiveMimeTypes = new Set([
  'application/gzip',
  'application/vnd.rar',
  'application/x-7z-compressed',
  'application/x-rar-compressed',
  'application/x-tar',
  'application/x-gzip',
  'application/x-zip-compressed',
  'application/zip',
]);

const spreadsheetMimeTypes = new Set([
  'application/vnd.ms-excel',
  'application/vnd.oasis.opendocument.spreadsheet',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/csv',
]);

const presentationMimeTypes = new Set([
  'application/vnd.ms-powerpoint',
  'application/vnd.oasis.opendocument.presentation',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
]);

const wordMimeTypes = new Set([
  'application/msword',
  'application/vnd.oasis.opendocument.text',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const textLikeMimeTypes = new Set([
  'application/json',
  'application/rtf',
  'application/xml',
  'application/yaml',
  'text/yaml',
]);

const shortTypeNames: Record<string, string> = {
  'application/gzip': 'GZ',
  'application/json': 'JSON',
  'application/msword': 'DOC',
  'application/pdf': 'PDF',
  'application/rtf': 'RTF',
  'application/xml': 'XML',
  'application/yaml': 'YAML',
  'application/vnd.ms-excel': 'XLS',
  'application/vnd.ms-powerpoint': 'PPT',
  'application/vnd.oasis.opendocument.presentation': 'ODP',
  'application/vnd.oasis.opendocument.spreadsheet': 'ODS',
  'application/vnd.oasis.opendocument.text': 'ODT',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PPTX',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'XLSX',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
  'application/vnd.rar': 'RAR',
  'application/x-7z-compressed': '7Z',
  'application/x-rar-compressed': 'RAR',
  'application/x-tar': 'TAR',
  'application/x-zip-compressed': 'ZIP',
  'application/zip': 'ZIP',
  'image/jpeg': 'JPG',
  'image/svg+xml': 'SVG',
  'text/csv': 'CSV',
  'text/html': 'HTML',
  'text/markdown': 'MD',
  'text/plain': 'TXT',
};

const normalizeMimeType = (mimeType: string): string => {
  const normalized = mimeType.split(';', 1)[0]?.trim().toLowerCase() ?? '';
  const parts = normalized.split('/');
  if (parts.length !== 2 || !parts[0] || !parts[1])
    throw new Error('Attachment requires a valid MIME type.');
  return normalized;
};

const getMimePresentation = (mimeType: string) => {
  const normalized = normalizeMimeType(mimeType);
  let icon: IconName = 'fa-file';

  if (normalized === 'application/pdf') icon = 'fa-file-pdf';
  else if (normalized.startsWith('image/')) icon = 'fa-file-image';
  else if (normalized.startsWith('audio/')) icon = 'fa-file-audio';
  else if (normalized.startsWith('video/')) icon = 'fa-file-video';
  else if (spreadsheetMimeTypes.has(normalized)) icon = 'fa-file-excel';
  else if (presentationMimeTypes.has(normalized)) icon = 'fa-file-powerpoint';
  else if (archiveMimeTypes.has(normalized)) icon = 'fa-file-zipper';
  else if (
    normalized.startsWith('text/') ||
    wordMimeTypes.has(normalized) ||
    textLikeMimeTypes.has(normalized)
  )
    icon = 'fa-file-lines';

  const subtype = normalized.split('/')[1] ?? normalized;
  const shortName =
    shortTypeNames[normalized] ??
    (normalized.startsWith('image/') || normalized.startsWith('audio/') || normalized.startsWith('video/')
      ? subtype.replace(/^x-/, '').replace(/\+xml$/, '').toUpperCase()
      : normalized);

  return { icon, normalized, shortName };
};

const formatFileSize = (size: number, locale: string) => {
  if (!Number.isFinite(size) || size < 0)
    throw new Error('Attachment size must be a finite non-negative byte count.');
  if (!locale.trim()) throw new Error('Attachment requires a BCP-47 locale.');

  const units = ['B', 'kB', 'MB', 'GB', 'TB'] as const;
  let value = size;
  let unitIndex = 0;
  while (value >= 1000 && unitIndex < units.length - 1) {
    value /= 1000;
    unitIndex += 1;
  }
  if (
    unitIndex > 0 &&
    unitIndex < units.length - 1 &&
    Math.round(value * 10) / 10 >= 1000
  ) {
    value /= 1000;
    unitIndex += 1;
  }

  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: unitIndex === 0 ? 0 : 1,
  }).format(value);
  return `${formatted} ${units[unitIndex]}`;
};

const Attachment: ForwardRefExoticComponent<
  PropsWithoutRef<AttachmentProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, AttachmentProps>(function Attachment(
  {
    className,
    disabled = false,
    downloadLabel,
    downloadUrl,
    locale,
    mimeType,
    name,
    onRemove,
    preview,
    removeLabel,
    size,
    ...divProps
  },
  ref,
) {
  if (!name.trim()) throw new Error('Attachment requires a nonempty name.');
  if (downloadUrl !== undefined && !downloadUrl.trim())
    throw new Error('Attachment downloadUrl must not be empty.');
  if (downloadUrl !== undefined && !downloadLabel?.trim())
    throw new Error('Attachment requires a localized downloadLabel when downloadUrl is set.');
  if (onRemove && !removeLabel?.trim())
    throw new Error('Attachment requires a localized removeLabel when onRemove is set.');

  const mime = getMimePresentation(mimeType);
  const formattedSize = formatFileSize(size, locale);

  return (
    <div
      {...divProps}
      className={['chayns-attachment', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      <span aria-hidden="true" className="chayns-attachment__preview">
        {preview ?? <Icon icon={mime.icon} interactive={false} />}
      </span>
      <span className="chayns-attachment__text">
        <span className="chayns-attachment__name" title={name}>
          {name}
        </span>
        <span className="chayns-attachment__details">
          {mime.shortName} · {formattedSize}
        </span>
      </span>
      {downloadUrl ? (
        <a
          aria-disabled={disabled || undefined}
          aria-label={downloadLabel}
          className={[
            'chayns-icon-button',
            'chayns-icon-button--ghost',
            'chayns-button--no-hover-lift',
            'chayns-attachment__action',
            'chayns-attachment__download',
          ].join(' ')}
          download
          href={disabled ? undefined : downloadUrl}
          tabIndex={disabled ? -1 : undefined}
        >
          <Icon icon="fa-download" />
        </a>
      ) : null}
      {onRemove ? (
        <IconButton
          aria-label={removeLabel}
          className="chayns-attachment__action"
          disabled={disabled}
          disableHoverLift
          icon="fa-xmark"
          onClick={onRemove}
          variant="ghost"
        />
      ) : null}
    </div>
  );
});

Attachment.displayName = 'Attachment';
export default Attachment;
