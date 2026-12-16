import { forwardRef, useRef, useId } from 'react';
import type { ImageCropProps, View } from './ImageCrop.js';
interface CropViewportProps {
  width: number;
  height: number;
  labels: ImageCropProps['labels'];
  view: View;
  saving: boolean;
  update: (view: View) => void;
  zoomTo: (zoom: number) => void;
}
const CropViewport = forwardRef<HTMLCanvasElement, CropViewportProps>(function CropViewport(
  { width, height, labels, view, saving, update, zoomTo },
  ref,
) {
  const hint = useId();
  const drag = useRef<{ id: number; x: number; y: number; start: View } | undefined>(undefined);
  return (
    <>
      <div role="application" aria-label={labels.instructions}>
        <canvas
          width={width}
          height={height}
          ref={ref}
          tabIndex={0}
          aria-label={labels.preview}
          aria-describedby={hint}
          onPointerDown={(e) => {
            if (e.button !== 0 || drag.current || saving) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, start: view };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (d?.id !== e.pointerId) return;
            const rect = e.currentTarget.getBoundingClientRect();
            update({
              ...d.start,
              x: d.start.x + ((e.clientX - d.x) * width) / rect.width,
              y: d.start.y + ((e.clientY - d.y) * height) / rect.height,
            });
          }}
          onPointerUp={(e) => {
            const d = drag.current;
            if (d?.id !== e.pointerId) return;
            drag.current = undefined;
            if (d.x === e.clientX && d.y === e.clientY) {
              const rect = e.currentTarget.getBoundingClientRect();
              update({
                ...view,
                x: view.x + width * (0.5 - (e.clientX - rect.left) / rect.width),
                y: view.y + height * (0.5 - (e.clientY - rect.top) / rect.height),
              });
            }
          }}
          onLostPointerCapture={() => {
            drag.current = undefined;
          }}
          onKeyDown={(e) => {
            if (e.ctrlKey || e.metaKey || e.altKey || saving) return;
            const delta = e.shiftKey ? 10 : 1;
            switch (e.key) {
              case 'ArrowLeft':
                update({ ...view, x: view.x - delta });
                break;
              case 'ArrowRight':
                update({ ...view, x: view.x + delta });
                break;
              case 'ArrowUp':
                update({ ...view, y: view.y - delta });
                break;
              case 'ArrowDown':
                update({ ...view, y: view.y + delta });
                break;
              case '+':
              case '=':
                zoomTo(Math.min(4, Math.round(view.zoom * 10 + 1) / 10));
                break;
              case '-':
                zoomTo(Math.max(1, Math.round(view.zoom * 10 - 1) / 10));
                break;
              default:
                return;
            }
            e.preventDefault();
          }}
        />
      </div>
      <span id={hint}>{labels.instructions}</span>
      <span role="status">{labels.formatPosition(Math.round(view.x), Math.round(view.y))}</span>
    </>
  );
});
CropViewport.displayName = 'ImageCropViewport';
export default CropViewport;
