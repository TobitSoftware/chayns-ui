import { forwardRef, useId } from 'react';
import type { ImageGalleryProps } from './ImageGallery.types.js';

const ImageGallery = forwardRef<HTMLDivElement, ImageGalleryProps>(function ImageGallery(
  {
    images,
    layout = 'attachments',
    totalCount,
    formatRemaining,
    describeRemaining = formatRemaining,
    onOpen,
    detail,
    className,
    ...rootProps
  },
  ref,
) {
  const countId = useId();
  const attachments = layout === 'attachments';
  const visible = attachments ? images.slice(0, 4) : images;
  const remaining = attachments ? Math.max(images.length, totalCount ?? 0) - visible.length : 0;
  const isSingle = attachments && visible.length === 1 && remaining === 0;
  const selectedIndex = detail ? images.findIndex(({ id }) => id === detail.imageId) : -1;
  const image = images[selectedIndex];
  const selection =
    image && detail
      ? detail.render({
          image,
          index: selectedIndex,
          previous: images[selectedIndex - 1],
          next: images[selectedIndex + 1],
        })
      : null;

  return (
    <div
      {...rootProps}
      className={['chayns-image-gallery', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      <div
        className="chayns-image-gallery__tiles"
        data-layout={layout}
        data-single={isSingle || undefined}
      >
        {visible.map(({ id, src, alt, label, aspectRatio }, index) => {
          const showCount = remaining > 0 && index === visible.length - 1;
          return (
            <button
              key={id}
              className="chayns-image-gallery__tile"
              type="button"
              style={!attachments && aspectRatio ? { aspectRatio } : undefined}
              aria-label={label}
              aria-describedby={showCount ? countId : undefined}
              onClick={() => onOpen(id)}
            >
              <img src={src} alt={alt} loading="lazy" />
              {showCount ? (
                <>
                  <span className="chayns-image-gallery__count" aria-hidden="true">
                    {formatRemaining(remaining)}
                  </span>
                  <span id={countId} hidden>
                    {describeRemaining(remaining)}
                  </span>
                </>
              ) : null}
            </button>
          );
        })}
      </div>
      {selection}
    </div>
  );
});
ImageGallery.displayName = 'ImageGallery';

export default ImageGallery;
