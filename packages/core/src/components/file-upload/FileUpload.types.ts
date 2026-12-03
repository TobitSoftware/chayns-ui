import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { ButtonIcon } from '../button/Button.types.js';

export enum FileUploadStates {
  Queued = 'queued',
  Uploading = 'uploading',
  Uploaded = 'uploaded',
  Error = 'error',
  Interrupted = 'interrupted',
}
export const FILE_UPLOAD_STATES = [
  'queued',
  'uploading',
  'uploaded',
  'error',
  'interrupted',
] as const;
export type FileUploadState = (typeof FILE_UPLOAD_STATES)[number];

export interface FileUploadItem {
  id: string;
  name: string;
  description: string;
  state: FileUploadState;
  icon?: ButtonIcon;
  action?: ReactNode;
}

export interface FileUploadProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'value' | 'defaultValue' | 'onChange' | 'children' | 'title'
> {
  heading: string;
  chooseLabel: string;
  /** Optional localized text between the drop prompt and the chooser. */
  separator?: string;
  requirements: string;
  files?: readonly FileUploadItem[];
  statusMessage?: string;
  onFiles: (files: readonly File[]) => void;
}
