import usage from '../../../docs/03-components/note-card/note-card-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import NoteCard from '../src/components/note-card/NoteCard.js';
import Button from '../src/components/button/Button.js';
import Tag from '../src/components/tag/Tag.js';

const meta = {
  title: 'Core/NoteCard',
  component: NoteCard,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    heading: 'Projekt-Kickoff',
    contextLinks: (
      <Tag>
        <a href="#review">Projekt-Review</a>
      </Tag>
    ),
    actions: (
      <Button variant="outline" icon="fa-microphone">
        Diktieren
      </Button>
    ),
    children: <p>Kickoff mit dem Team Fischer. Schwerpunkte für Q3 abgestimmt.</p>,
  },
} satisfies Meta<typeof NoteCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Note: Story = {};
