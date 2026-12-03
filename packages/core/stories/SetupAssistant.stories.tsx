import { useState } from 'react';
import usage from '../../../docs/03-components/setup-assistant/setup-assistant-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import SetupAssistant from '../src/components/setup-assistant/SetupAssistant.js';

function SetupExample() {
  const [current, setCurrent] = useState('team');
  return (
    <SetupAssistant
      steps={[
        { id: 'accounts', label: 'Konten verbinden', completed: true },
        { id: 'team', label: 'Team einladen', completed: false },
        { id: 'notifications', label: 'Benachrichtigungen', completed: false },
      ]}
      currentId={current}
      heading={current === 'team' ? 'Mitglieder hinzufügen' : 'Konten verwalten'}
      backLabel="Zurück"
      onStepChange={setCurrent}
      advance={{ label: 'Weiter', onClick: () => setCurrent('team') }}
    >
      Die Einstellungen werden von deiner Anwendung gespeichert.
    </SetupAssistant>
  );
}
SetupExample.displayName = 'SetupExample';

const meta = {
  title: 'Core/SetupAssistant',
  component: SetupAssistant,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    steps: [],
    currentId: 'team',
    heading: 'Mitglieder hinzufügen',
    children: null,
    onStepChange: () => undefined,
  },
} satisfies Meta<typeof SetupAssistant>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Setup: Story = {
  render: SetupExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('button', { name: 'Benachrichtigungen' })).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Konten verbinden' }));
    await expect(canvas.getByRole('heading', { name: 'Konten verwalten' })).toHaveFocus();
  },
};
