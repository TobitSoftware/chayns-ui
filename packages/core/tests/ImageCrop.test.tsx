import { afterEach, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ImageCrop from '../src/components/image-crop/ImageCrop.js';
const labels = {
  heading: 'Upload',
  chooseLabel: 'File',
  requirements: 'PNG',
  preview: 'Preview',
  instructions: 'Drag',
  zoom: 'Zoom',
  formatZoom: String,
  formatPosition: (x: number, y: number) => x + ',' + y,
  loading: 'Loading',
  error: 'Failed',
  confirm: 'Save',
  cancel: 'Cancel',
};
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
it('clamps a cover crop and invalidates pending exports on cancel', async () => {
  const img = document.createElement('img');
  Object.defineProperties(img, { naturalWidth: { value: 200 }, naturalHeight: { value: 100 } });
  vi.stubGlobal('Image', function () {
    return img;
  });
  const drawImage = vi.fn();
  Object.defineProperty(img, 'src', { writable: true });
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    drawImage,
    clearRect: vi.fn(),
  } as unknown as CanvasRenderingContext2D);
  const encode = vi
    .spyOn(HTMLCanvasElement.prototype, 'toBlob')
    .mockImplementation(() => undefined);
  const confirm = vi.fn(),
    cancel = vi.fn(),
    user = userEvent.setup();
  render(
    <ImageCrop
      source="image.png"
      outputSize={{ width: 100, height: 100 }}
      labels={labels}
      onCancel={cancel}
      onConfirm={confirm}
    />,
  );
  fireEvent.load(img);
  expect(drawImage).toHaveBeenLastCalledWith(img, -50, 0, 200, 100);
  screen.getByLabelText('Preview').focus();
  await user.keyboard('{ArrowUp}{ArrowRight}');
  expect(drawImage).toHaveBeenLastCalledWith(img, -49, 0, 200, 100);
  await user.keyboard('+');
  expect(screen.getByRole('slider')).toHaveValue('1.1');
  const save = screen.getByRole('button', { name: 'Save' });
  await user.click(save);
  const blob = new Blob(['test'], { type: 'image/png' });
  act(() => encode.mock.calls[0]![0](blob));
  expect(confirm).toHaveBeenCalledWith(blob);
  await user.click(save);
  await user.click(screen.getByRole('button', { name: 'Cancel' }));
  act(() => encode.mock.calls[1]![0](blob));
  expect(confirm).toHaveBeenCalledTimes(1);
  expect(cancel).toHaveBeenCalledOnce();
});
