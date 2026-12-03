import usage from '../../../docs/03-components/composer-frame/composer-frame-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import Button from '../src/components/button/Button.js';
import ComposerFrame from '../src/components/composer-frame/ComposerFrame.js';
import TextArea from '../src/components/text-area/TextArea.js';

const meta = {
  title: 'Core/ComposerFrame',
  component: ComposerFrame,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    heading: 'Neue Nachricht',
    status: 'Entwurf gespeichert · 09:12',
    children: <TextArea placeholder="Nachricht" />,
    actions: (
      <Button variant="primary" icon="fa-paper-plane">
        Senden
      </Button>
    ),
  },
} satisfies Meta<typeof ComposerFrame>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Message: Story = {};
