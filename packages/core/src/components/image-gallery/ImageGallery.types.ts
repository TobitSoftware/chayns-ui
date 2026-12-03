import type { ComponentPropsWithRef, ReactNode } from 'react';

export enum ImageGalleryLayouts {
  Attachments = 'attachments',
  Masonry = 'masonry',
}
export const IMAGE_GALLERY_LAYOUTS = ['attachments', 'masonry'] as const;
export type ImageGalleryLayout = (typeof IMAGE_GALLERY_LAYOUTS)[number];

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  label: string;
  /** Width divided by height for Masonry. */
  aspectRatio?: number;
}

export interface GalleryDetail {
  image: GalleryImage;
  index: number;
  previous: GalleryImage | undefined;
  next: GalleryImage | undefined;
}

export interface ImageGalleryProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  images: readonly GalleryImage[];
  layout?: ImageGalleryLayout;
  totalCount?: number;
  formatRemaining: (count: number) => string;
  /** Supplies the localized reading of the extra count, such as “3 weitere Bilder”. */
  describeRemaining?: (count: number) => string;
  onOpen: (id: string) => void;
  detail?: { imageId: string; render: (selection: GalleryDetail) => ReactNode };
}
