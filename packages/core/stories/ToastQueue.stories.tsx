import { useState } from 'react';
import usage from '../../../docs/03-components/toast-queue/toast-queue-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import Button from '../src/components/button/Button.js';
import ToastQueue from '../src/components/toast-queue/ToastQueue.js';
import type { ToastItem } from '../src/components/toast-queue/ToastQueue.types.js';

const items: ToastItem[] = [
  {
    id: 'error',
    title: 'Versand fehlgeschlagen',
    description: 'Versuche es erneut.',
    tone: 'error',
    dismissLabel: 'Versandmeldung schließen',
    action: <Button variant="ghost">Wiederholen</Button>,
  },
  { id: 'save', title: 'Gespeichert', tone: 'success', dismissLabel: 'Speichermeldung schließen' },
  { id: 'info', title: 'Neuer Entwurf', dismissLabel: 'Entwurfsmeldung schließen' },
  { id: 'calendar', title: 'Kalender aktualisiert', dismissLabel: 'Kalendermeldung schließen' },
];

function QueueExample() {
  const [queue, setQueue] = useState(items);
  return (
    <ToastQueue
      aria-label="Benachrichtigungen"
      items={queue}
      onDismiss={(id) => setQueue((old) => old.filter((item) => item.id !== id))}
    />
  );
}
QueueExample.displayName = 'QueueExample';

const meta = {
  title: 'Core/ToastQueue',
  component: ToastQueue,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: { 'aria-label': 'Benachrichtigungen', items: [], onDismiss: () => undefined },
} satisfies Meta<typeof ToastQueue>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Queue: Story = {
  render: QueueExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dismiss = canvas.getByRole('button', { name: 'Versandmeldung schließen' });
    await expect(canvas.queryByText('Kalender aktualisiert')).toBeNull();
    dismiss.focus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('button', { name: 'Speichermeldung schließen' })).toHaveFocus();
    await waitFor(async () => {
      await expect(canvas.getByText('Kalender aktualisiert')).toBeVisible();
    });
  },
};
