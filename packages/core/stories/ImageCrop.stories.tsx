import type { Meta, StoryObj } from '@storybook/react-vite';
import usage from '../../../docs/03-components/image-crop/image-crop-usage.md?raw';
import ImageCrop from '../src/components/image-crop/ImageCrop.js';
import { fn } from 'storybook/test';
const meta = {
  title: 'Core/ImageCrop',
  component: ImageCrop,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ImageCrop>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  args: {
    outputSize: { width: 1024, height: 1024 },
    labels: {
      heading: 'Bild ablegen',
      chooseLabel: 'Bild auswählen',
      requirements: 'Bilddatei',
      preview: 'Ausschnitt',
      instructions: 'Ziehen, Punkt antippen oder Pfeiltasten verwenden. Plus und Minus zoomen.',
      zoom: 'Zoom',
      formatZoom: (n: number) => n + '×',
      formatPosition: (x: number, y: number) => 'X ' + x + ', Y ' + y,
      loading: 'Lädt …',
      error: 'Bild konnte nicht verarbeitet werden',
      confirm: 'Übernehmen',
      cancel: 'Abbrechen',
    },
    onConfirm: fn(),
    onCancel: fn(),
  },
};

export const WithPreview: Story = {
  args: { ...Default.args, source: './app-icon-main.png' },
};
