import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within, userEvent } from 'storybook/test';
import ActivityDisclosure from '../src/components/activity-disclosure/ActivityDisclosure.js';
import ActivityStatus from '../src/components/activity-status/ActivityStatus.js';
import Badge from '../src/components/badge/Badge.js';
import Button from '../src/components/button/Button.js';
import usage from '../../../docs/03-components/activity-disclosure/activity-disclosure-usage.md?raw';

const actions = [
  { id: 'file', label: 'Kampagnen_2026.xlsx gelesen' },
  {
    id: 'web',
    label: '4 Quellen im Web gelesen',
    details: (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-1)' }}>
        {['heise.de', 't3n.de', 'statista.com', 'handelsblatt.com'].map((domain) => (
          <a key={domain} href={'https://' + domain}>
            <Badge disableHover>{domain}</Badge>
          </a>
        ))}
      </div>
    ),
  },
  {
    id: 'analysis',
    label: 'Daten ausgewertet',
    details: (
      <pre>
        <code>{'gesamt = sum(umsatz)\nprint(gesamt)'}</code>
      </pre>
    ),
  },
  { id: 'image', label: 'Bild erstellt', details: 'Das Motiv liegt im Querformat vor.' },
];
const meta = {
  title: 'Core/ActivityDisclosure',
  component: ActivityDisclosure,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: { actions, completedLabel: '4 Arbeitsschritte' },
} satisfies Meta<typeof ActivityDisclosure>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Completed: Story = {};
export const Details: Story = {
  args: { durationLabel: '11 Sek.' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: '4 Arbeitsschritte · 11 Sek.' });
    await userEvent.click(trigger);
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
    await userEvent.click(canvas.getByRole('button', { name: '4 Quellen im Web gelesen' }));
    await expect(canvas.getAllByRole('link')).toHaveLength(4);
    await userEvent.click(canvas.getByRole('button', { name: 'Daten ausgewertet' }));
    await expect(canvas.getByRole('code')).toHaveTextContent('sum(umsatz)');
    await expect(canvas.getAllByRole('link')).toHaveLength(4);
  },
};

const running = [
  'Datei wird gelesen',
  'Quellen werden gesucht',
  'Daten werden ausgewertet',
  'Bild wird erstellt',
];
function Example() {
  const [step, setStep] = useState(0);
  const current = actions[step];
  return (
    <div className="chayns-storybook-example-stack">
      {current ? (
        <ActivityStatus action={{ id: current.id, label: running[step]! }} />
      ) : (
        <>
          <p>
            Die Auswertung ist abgeschlossen. Hier ist der erste Entwurf für das Kampagnenmotiv.
          </p>
          <ActivityDisclosure actions={actions} completedLabel="4 Arbeitsschritte" />
        </>
      )}
      <Button variant="outline" onClick={() => setStep((step + 1) % (actions.length + 1))}>
        {!current ? 'Neu starten' : step === actions.length - 1 ? 'Abschließen' : 'Nächste Aktion'}
      </Button>
    </div>
  );
}
Example.displayName = 'Example';
export const Sequence: Story = {
  render: Example,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole('button', { name: 'Nächste Aktion' });
    await userEvent.click(next);
    await expect(canvas.queryByRole('list')).toBeNull();
    await expect(canvas.getAllByRole('button')).toHaveLength(1);
    await userEvent.click(next);
    await userEvent.click(next);
    await userEvent.click(canvas.getByRole('button', { name: 'Abschließen' }));
    await expect(canvas.queryByRole('status')).toBeNull();
    const trigger = canvas.getByRole('button', { name: '4 Arbeitsschritte' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    await userEvent.keyboard(' ');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  },
};
