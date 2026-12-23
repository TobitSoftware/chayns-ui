import type { ComponentPropsWithRef } from 'react';

/** A single controlled profile image. Native button props and ref target the corner action. */
export interface ProfileImagePickerProps extends Omit<
  ComponentPropsWithRef<'button'>,
  | 'name'
  | 'type'
  | 'children'
  | 'dangerouslySetInnerHTML'
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-controls'
  | 'aria-expanded'
  | 'aria-haspopup'
  | 'aria-busy'
> {
  /** Accessible image name and source for fallback initials. */
  name: string;
  /** Current image URL. Omit to show the add action. */
  src?: string | undefined;
  /** Localized labels for the actions, busy announcement and visible failure. */
  labels: {
    add: string;
    actions: string;
    change: string;
    remove: string;
    busy: string;
    error: string;
  };
  /** Save the selected file and update src. Reject on failure. */
  onUpload: (file: File) => Promise<void>;
  /** Confirm and remove the image. Resolve unchanged on cancellation, reject on failure. */
  onDelete: () => Promise<void>;
}
