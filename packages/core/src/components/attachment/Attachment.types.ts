import type { ComponentPropsWithRef, ReactNode } from 'react';

interface AttachmentBaseProps {
  /** @description Displayed file name. */
  name: string;

  /** @description MIME type used for the fallback icon and type label. */
  mimeType: string;

  /** @description File size in bytes, formatted with `locale`. */
  size: number;

  /** @description Explicit BCP-47 locale used to format the file size. */
  locale: string;

  /** @description Decorative preview content in place of the MIME icon. */
  preview?: ReactNode;

  /** @description Keeps actions visible but unavailable. */
  disabled?: boolean;
}

type DownloadActionProps =
  | {
      /** @description Delegates download handling to the application. */
      onDownload: () => void;
      downloadLabel: string;
    }
  | { onDownload?: never; downloadLabel?: never };

type RemoveActionProps =
  | { onRemove: () => void; removeLabel: string }
  | { onRemove?: never; removeLabel?: never };

export type AttachmentItemProps = AttachmentBaseProps & DownloadActionProps & RemoveActionProps;

type NativeAttachmentProps = Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'dangerouslySetInnerHTML'
>;

export type AttachmentProps = NativeAttachmentProps & AttachmentItemProps;

export type ComposerAttachment = AttachmentItemProps & { readonly id: string };
