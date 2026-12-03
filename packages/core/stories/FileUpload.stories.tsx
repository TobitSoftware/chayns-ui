import usage from '../../../docs/03-components/file-upload/file-upload-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import Button from '../src/components/button/Button.js';
import FileUpload from '../src/components/file-upload/FileUpload.js';

const meta = {
  title: 'Core/FileUpload',
  component: FileUpload,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    heading: 'Dateien hier ablegen',
    chooseLabel: 'Dateien auswählen',
    separator: 'oder',
    requirements: 'PDF, DOCX, PNG · max. 20 MB',
    multiple: true,
    accept: '.pdf,.docx,.png',
    onFiles: fn(),
  },
} satisfies Meta<typeof FileUpload>;
export default meta;
type Story = StoryObj<typeof meta>;
export const UploadStates: Story = {
  args: {
    files: [
      {
        id: 'pdf',
        name: 'Angebot.pdf',
        state: 'uploading',
        description: '64 % von 8,4 MB hochgeladen',
      },
      { id: 'psd', name: 'Grafik.psd', state: 'error', description: 'Dateityp nicht erlaubt' },
      {
        id: 'docx',
        name: 'Notizen.docx',
        state: 'interrupted',
        description: 'Upload unterbrochen',
        action: (
          <Button variant="ghost" onClick={fn()}>
            Erneut versuchen
          </Button>
        ),
      },
    ],
  },
};
export const SelectFiles: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvasElement.querySelector<HTMLInputElement>('input[type=file]');
    if (!input) throw new Error('Missing file input');
    const pdf = new File(['report'], 'Angebot.pdf', { type: 'application/pdf' });
    await expect(canvas.getByRole('button', { name: 'Dateien auswählen' })).toBeVisible();
    await userEvent.upload(input, pdf);
    await expect(args.onFiles).toHaveBeenCalledWith([pdf]);
  },
};
