import usage from '../../../docs/03-components/knowledge-notes/knowledge-notes-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import KnowledgeNotes from '../src/components/knowledge-notes/KnowledgeNotes.js';

const save = fn();
const meta = {
  title: 'Business/KnowledgeNotes',
  component: KnowledgeNotes,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    labels: {
      body: 'Notiz',
      save: 'Speichern',
      dictate: 'Diktieren',
      attach: 'Anhang hinzufügen',
      knowledge: 'Wissensdatenbank',
      search: 'Suchen',
      empty: 'Keine Treffer',
      summarize: 'Thread zusammenfassen',
      document: 'Mail-zu-Dokument',
      documentText: 'Dokument',
      accept: 'Übernehmen',
      share: 'Freigeben',
    },
    adapter: {
      note: {
        id: 'kickoff',
        revision: 'r2',
        title: 'Projekt-Kickoff',
        markdown: '- Budget prüfen',
        context: [{ id: 'meeting', href: '#meeting', label: 'Projekt-Review' }],
      },
      query: 'Angebot',
      results: [],
      changeMarkdown: fn(),
      search: fn(),
      save,
      conflict: 'Auf dem Server gibt es eine neuere Fassung.',
    },
  },
} satisfies Meta<typeof KnowledgeNotes>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Conflict: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('textbox', { name: 'Notiz' })).toHaveValue('- Budget prüfen');
    await expect(canvas.getByText('Auf dem Server gibt es eine neuere Fassung.')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Speichern' }));
    await expect(save).toHaveBeenCalledWith('kickoff', 'r2', '- Budget prüfen');
  },
};

export const ReviewDocument: Story = {
  args: {
    adapter: {
      note: { id: 'kickoff', revision: 'r2', title: 'Projekt-Kickoff', markdown: 'Budget prüfen' },
      query: '',
      results: [],
      document: {
        id: 'summary',
        revision: 'r1',
        origin: 'Sidekick',
        markdown: 'Das Budget wird geprüft.',
        status: 'Wartet auf Übernahme',
        accepted: false,
      },
      changeDocument: fn(),
      acceptDocument: fn(),
      shareDocument: fn(),
    },
  },
};
