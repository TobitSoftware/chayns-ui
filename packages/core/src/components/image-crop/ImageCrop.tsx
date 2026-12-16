import CropViewport from './CropViewport.js';
import {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useCallback,
  useRef,
  useState,
  type ComponentPropsWithRef,
} from 'react';
import FileUpload from '../file-upload/FileUpload.js';
import Button from '../button/Button.js';
import Slider from '../slider/Slider.js';

interface Size {
  width: number;
  height: number;
}
export interface View {
  x: number;
  y: number;
  zoom: number;
}
const initial = { x: 0, y: 0, zoom: 1 };
export interface ImageCropProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'dangerouslySetInnerHTML' | 'onCancel'
> {
  source?: File | string;
  outputSize: Size;
  onConfirm: (blob: Blob) => void;
  onCancel: () => void;
  labels: {
    heading: string;
    chooseLabel: string;
    requirements: string;
    preview: string;
    instructions: string;
    zoom: string;
    formatZoom: (zoom: number) => string;
    formatPosition: (x: number, y: number) => string;
    loading: string;
    error: string;
    cancel: string;
    confirm: string;
  };
}

function bounds(image: HTMLImageElement, size: Size, view: View) {
  const scale =
    Math.max(size.width / image.naturalWidth, size.height / image.naturalHeight) * view.zoom;
  const width = image.naturalWidth * scale,
    height = image.naturalHeight * scale;
  const dx = Math.max(0, (width - size.width) / 2),
    dy = Math.max(0, (height - size.height) / 2);
  const x = Math.min(dx, Math.max(-dx, view.x)),
    y = Math.min(dy, Math.max(-dy, view.y));
  return { x, y, width, height, left: x - dx || 0, top: y - dy || 0 };
}

const ImageCrop = forwardRef<HTMLDivElement, ImageCropProps>(function ImageCrop(
  { source, outputSize, labels, onConfirm, onCancel, className, ...root },
  ref,
) {
  const { width, height } = outputSize;
  if (![width, height].every((n) => Number.isSafeInteger(n) && n > 0))
    throw new RangeError('ImageCrop needs positive integer dimensions');
  const [file, setFile] = useState<File>();
  const [previous, setPrevious] = useState(source);
  if (previous !== source) {
    setPrevious(source);
    setFile(undefined);
  }
  const input = file ?? source;
  const [loaded, setLoaded] = useState<{ input: File | string; image?: HTMLImageElement }>();
  const image = loaded?.input === input ? loaded?.image : undefined;
  const [view, setView] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  const generation = useRef(0);
  const invalidate = useCallback(() => {
    generation.current++;
  }, []);
  useLayoutEffect(() => {
    setSaving(false);
    setFailed(false);
    setView(initial);

    return invalidate;
  }, [input, width, height, invalidate]);
  useEffect(() => {
    if (input === undefined) {
      setLoaded(undefined);
      return;
    }
    const img = new Image();
    const url = typeof input === 'string' ? input : URL.createObjectURL(input);
    img.crossOrigin = 'anonymous';
    img.onload = () => setLoaded({ input, image: img });
    img.onerror = () => setLoaded({ input });
    img.src = url;
    return () => {
      img.onload = null;
      img.onerror = null;
      if (typeof input !== 'string') URL.revokeObjectURL(url);
    };
  }, [input]);
  useLayoutEffect(() => {
    if (!image) return;
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) {
      setFailed(true);
      return;
    }
    const rect = bounds(image, { width, height }, view);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(image, rect.left, rect.top, rect.width, rect.height);
  }, [image, width, height, view]);
  function update(next: View) {
    if (!image || saving) return;
    const { x, y } = bounds(image, outputSize, next);
    setView({ x, y, zoom: next.zoom });
  }
  function zoomTo(zoom: number) {
    const factor = zoom / view.zoom;
    update({ x: view.x * factor, y: view.y * factor, zoom });
  }
  function confirm() {
    if (!canvas.current || saving) return;
    const current = ++generation.current;
    setSaving(true);
    setFailed(false);
    function finish(blob: Blob | null) {
      if (current !== generation.current) return;
      setSaving(false);
      if (blob) onConfirm(blob);
      else setFailed(true);
    }
    try {
      canvas.current.toBlob(finish, 'image/png');
    } catch {
      finish(null);
    }
  }
  return (
    <div {...root} ref={ref} className={['chayns-image-crop', className].filter(Boolean).join(' ')}>
      <FileUpload
        heading={labels.heading}
        requirements={labels.requirements}
        chooseLabel={labels.chooseLabel}
        accept="image/*"
        disabled={saving}
        onFiles={(files) => {
          if (files[0]) setFile(files[0]);
        }}
      />
      {image && (
        <>
          <CropViewport
            ref={canvas}
            key={width + 'x' + height}
            width={width}
            height={height}
            labels={labels}
            view={view}
            saving={saving}
            update={update}
            zoomTo={zoomTo}
          />
          <Slider
            label={labels.zoom}
            value={view.zoom}
            min={1}
            max={4}
            step={0.1}
            disabled={saving}
            formatValue={labels.formatZoom}
            onChange={(e) => zoomTo(e.currentTarget.valueAsNumber)}
          />
        </>
      )}
      {input !== undefined && loaded?.input !== input && (
        <span role="status">{labels.loading}</span>
      )}
      {(failed || (loaded && loaded.input === input && !image)) && (
        <span role="alert">{labels.error}</span>
      )}
      <div className="chayns-image-crop__actions">
        <Button
          variant="outline"
          onClick={() => {
            invalidate();
            setSaving(false);
            onCancel();
          }}
        >
          {labels.cancel}
        </Button>
        <Button variant="primary" loading={saving} disabled={!image} onClick={confirm}>
          {labels.confirm}
        </Button>
      </div>
    </div>
  );
});
ImageCrop.displayName = 'ImageCrop';
export default ImageCrop;
