import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Button, MessageBox } from '@chayns-ui/core';
import usage from '../../../docs/03-components/message-box/message-box-usage.md?raw';

const meta = {
  title: 'Core/MessageBox',
  component: MessageBox,
  tags: ['autodocs'],
  args: {
    heading: 'Hinweis zur Aufbewahrung',
    children: 'Gelöschte Nachrichten bleiben 30 Tage im Papierkorb.',
  },
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
} satisfies Meta<typeof MessageBox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Neutral: Story = {};
export const Admin: Story = {
  args: {
    tone: 'admin',
    heading: 'Hinweis für Administratoren',
    icon: 'fa-shield-halved',
    children: 'Diese Einstellung gilt für alle Mitglieder deines Teams.',
  },
  render: (args) => (
    <MessageBox {...args} action={<Button variant="outline">Einstellungen prüfen</Button>} />
  ),
};
export const Warning: Story = {
  args: {
    tone: 'warning',
    icon: 'fa-triangle-exclamation',
    heading: 'Vor dem Fortfahren beachten',
    children: 'Die neue Frist gilt auch für bestehende Inhalte.',
  },
};
function DynamicWarning() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="chayns-storybook-example-stack">
      <Button variant="outline" onClick={() => setVisible(true)}>
        Frist prüfen
      </Button>
      {visible && (
        <MessageBox tone="warning" role="alert" heading="Frist beachten">
          Die Frist endet heute.
        </MessageBox>
      )}
    </div>
  );
}
DynamicWarning.displayName = 'DynamicWarning';
export const UrgentWarning: Story = {
  render: () => <DynamicWarning />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Frist prüfen' });
    await userEvent.click(button);
    await expect(canvas.getByRole('alert', { name: 'Frist beachten' })).toBeVisible();
    await expect(button).toHaveFocus();
  },
};
