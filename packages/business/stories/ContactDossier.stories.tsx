import usage from '../../../docs/03-components/contact-dossier/contact-dossier-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import ContactDossier from '../src/components/contact-dossier/ContactDossier.js';

const edit = fn();
const meta = {
  title: 'Business/ContactDossier',
  component: ContactDossier,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    labels: {
      history: 'Beziehungshistorie',
      enrichment: 'Dynamische Anreicherung',
      empty: 'Noch kein Verlauf',
    },
    adapter: {
      identity: { id: 'eva', name: 'Eva Fischer', context: 'Fischer Ingenieurbüro', status: 'Eng' },
      events: [
        {
          id: 'm1',
          icon: 'fa-envelope',
          title: 'Budget Q3 freigeben',
          sourceLabel: 'Mail · Eingang',
          timeLabel: 'vor 2 Std.',
          dateTime: '2026-12-03T09:00:00+01:00',
          href: '#nachricht',
        },
      ],
      channels: [
        {
          id: 'mail',
          icon: 'fa-envelope',
          href: 'mailto:eva@example.com',
          label: 'Eva per E-Mail kontaktieren',
        },
      ],
      fields: [
        {
          id: 'role',
          label: 'Rolle',
          value: 'Geschäftsführerin',
          provenance: 'Von Sidekick ergänzt',
          editLabel: 'Rolle bearbeiten',
        },
      ],
      editField: edit,
    },
  },
} satisfies Meta<typeof ContactDossier>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Contact: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('link', { name: /Budget Q3 freigeben/ })).toHaveAttribute(
      'href',
      '#nachricht',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Rolle bearbeiten' }));
    await expect(edit).toHaveBeenCalledWith('eva', 'role');
  },
};

export const SingleChannel: Story = {
  args: {
    adapter: {
      identity: { id: 'thea', name: 'Thea Mau', context: 'Kundenservice' },
      events: [],
      fields: [],
      channels: [
        { id: 'phone', label: 'Thea anrufen', href: 'tel:+491515550001', icon: 'fa-phone' },
      ],
    },
  },
};
