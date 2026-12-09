import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import usage from '../../../docs/03-components/attachment/attachment-usage.md?raw';
import Attachment from '../src/components/attachment/Attachment.js';

const preview = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 48"><rect x="1" y="1" width="38" height="46" rx="3" fill="#fff" stroke="#d7dce0"/><path d="M7 10h25M7 15h18M7 20h22M7 27h13M7 32h20M7 37h15" stroke="#9aa3aa"/></svg>',
)}`;

const meta = {
  title: 'Core/Attachment',
  component: Attachment,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof Attachment>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MimeFallback: Story = {
  args: {
    locale: 'de-DE',
    mimeType: 'text/plain',
    name: 'tagesbericht-2026-11-05.txt',
    size: 2458,
  },
};

export const WithPreview: Story = {
  args: {
    locale: 'de-DE',
    mimeType: 'application/pdf',
    name: 'Kampagnenplan_Kundenkommunikation.pdf',
    preview: <img alt="" src={preview} />,
    size: 1400000,
  },
};

export const Actions: Story = {
  args: {
    downloadLabel: 'Tagesbericht herunterladen',
    onDownload: fn(),
    locale: 'de-DE',
    mimeType: 'text/plain',
    name: 'tagesbericht-2026-11-05.txt',
    onRemove: () => undefined,
    removeLabel: 'Tagesbericht entfernen',
    size: 2458,
  },
};

export const LongName: Story = {
  args: {
    ...Actions.args,
    name: 'Kampagnenplan_Kundenkommunikation_mit_sehr_langem_Dateinamen.txt',
  },
};

export const Narrow: Story = {
  args: {
    ...LongName.args,
    style: { width: 'min(100%, 320px)' },
  },
};
