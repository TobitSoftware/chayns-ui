import { useState } from 'react';
import usage from '../../../docs/03-components/image-gallery/image-gallery-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import Button from '../src/components/button/Button.js';
import type { ImageGalleryProps } from '../src/components/image-gallery/ImageGallery.types.js';
import ImageGallery from '../src/components/image-gallery/ImageGallery.js';

const images = [
  {
    id: 'fjord',
    label: 'Bergsee öffnen',
    alt: 'Licht über einem Bergsee',
    src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=480',
    aspectRatio: 1.6,
  },
  {
    id: 'trees',
    label: 'Wald öffnen',
    alt: 'Sonne über einem Nadelwald',
    src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=480',
    aspectRatio: 0.9,
  },
  {
    id: 'sea',
    label: 'Küste öffnen',
    alt: 'Natur an der Küste',
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=480',
    aspectRatio: 1.25,
  },
  {
    id: 'green',
    label: 'Landschaft öffnen',
    alt: 'Tal zwischen grünen Hügeln',
    src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=480',
    aspectRatio: 1.1,
  },
];
const meta = {
  title: 'Core/ImageGallery',
  component: ImageGallery,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    images,
    formatRemaining: (count) => `+${count}`,
    describeRemaining: (count) => `${count} weitere Bilder`,
    onOpen: fn(),
  },
} satisfies Meta<typeof ImageGallery>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Attachments: Story = {
  args: { totalCount: 7 },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const last = canvas.getByRole('button', { name: 'Landschaft öffnen' });
    await expect(last).toHaveAccessibleDescription('3 weitere Bilder');
    last.focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onOpen).toHaveBeenCalledWith('green');
  },
};
export const Masonry: Story = { args: { layout: 'masonry' } };

function GalleryWithDetails(args: ImageGalleryProps) {
  const [selected, setSelected] = useState('');
  return (
    <ImageGallery
      {...args}
      onOpen={setSelected}
      detail={{
        imageId: selected,
        render: ({ image, previous, next }) => (
          <figure className="chayns-storybook-example-stack" style={{ margin: 'var(--k10) 0 0' }}>
            <img alt={image.alt} src={image.src} style={{ maxInlineSize: '100%' }} />
            <figcaption>{image.label}</figcaption>
            <div className="chayns-storybook-example-row">
              <Button
                variant="ghost"
                disabled={!previous}
                onClick={() => {
                  if (previous) setSelected(previous.id);
                }}
              >
                Vorheriges Bild
              </Button>
              <Button
                variant="ghost"
                disabled={!next}
                onClick={() => {
                  if (next) setSelected(next.id);
                }}
              >
                Nächstes Bild
              </Button>
              <Button variant="ghost" onClick={() => setSelected('')}>
                Bild schließen
              </Button>
            </div>
          </figure>
        ),
      }}
    />
  );
}
GalleryWithDetails.displayName = 'GalleryWithDetails';

export const WithDetails: Story = {
  render: GalleryWithDetails,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Wald öffnen' }));
    await expect(canvas.getByRole('figure')).toHaveTextContent('Wald öffnen');
    await userEvent.click(canvas.getByRole('button', { name: 'Nächstes Bild' }));
    await expect(canvas.getByRole('figure')).toHaveTextContent('Küste öffnen');
  },
};
