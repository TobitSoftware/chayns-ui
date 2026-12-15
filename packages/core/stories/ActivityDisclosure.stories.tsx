import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within, userEvent } from 'storybook/test';
import ActivityDisclosure from '../src/components/activity-disclosure/ActivityDisclosure.js';
import Button from '../src/components/button/Button.js';
import usage from '../../../docs/03-components/activity-disclosure/activity-disclosure-usage.md?raw';

const actions = [
  { id: 'calendar', label: 'Kalender geprüft' },
  { id: 'mail', label: 'Einladungen gelesen' },
  { id: 'schedule', label: 'Termine zusammengefasst' },
  { id: 'answer', label: 'Antwort wird generiert' },
];
const meta = {
  title: 'Core/ActivityDisclosure',
  component: ActivityDisclosure,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: { actions },
} satisfies Meta<typeof ActivityDisclosure>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Running: Story = {};
export const Completed: Story = {
  args: {
    completedLabel: '4 Aktionen ausgeführt',
    actions: [...actions.slice(0, 3), { id: 'answer', label: 'Antwort generiert' }],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: '4 Aktionen ausgeführt' });
    await userEvent.click(trigger);
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
    await userEvent.keyboard(' ');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  },
};

function Example() {
  const [step, setStep] = useState(0);
  const current = [
    { id: 'calendar', label: 'Kalender wird geprüft' },
    { id: 'mail', label: 'Einladungen werden gelesen' },
    { id: 'schedule', label: 'Termine werden zusammengefasst' },
    actions[3]!,
    { id: 'answer', label: 'Antwort generiert' },
  ][step]!;
  return (
    <>
      <ActivityDisclosure
        actions={[...actions.slice(0, Math.min(step, 3)), current]}
        {...(step === 4 ? { completedLabel: '4 Aktionen ausgeführt' } : {})}
      />
      <Button variant="outline" onClick={() => setStep((step + 1) % 5)}>
        {step === 4 ? 'Neu starten' : step === 3 ? 'Abschließen' : 'Nächste Aktion'}
      </Button>
    </>
  );
}
Example.displayName = 'Example';
export const Sequence: Story = {
  render: Example,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole('button', { name: 'Nächste Aktion' });
    await userEvent.click(next);
    const trigger = canvas.getByRole('button', { name: 'Einladungen werden gelesen' });
    await userEvent.click(trigger);
    await userEvent.click(next);
    await userEvent.click(next);
    await userEvent.click(canvas.getByRole('button', { name: 'Abschließen' }));
    await expect(trigger).toHaveAccessibleName('4 Aktionen ausgeführt');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
  },
};
export const LongLabels: Story = {
  args: {
    actions: [
      ...actions,
      {
        id: 'comparison',
        label:
          'Kalendereinträge und Terminverschiebungen aus allen freigegebenen Kalendern werden miteinander verglichen',
      },
    ],
  },
};
