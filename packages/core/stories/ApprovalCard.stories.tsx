import usage from '../../../docs/03-components/approval-card/approval-card-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import ApprovalCard from '../src/components/approval-card/ApprovalCard.js';
import { APPROVAL_STATES } from '../src/components/approval-card/ApprovalCard.types.js';

const labels = {
  proposed: 'Wartet auf Freigabe',
  running: 'Wird ausgeführt …',
  success: 'Termin eingetragen',
  error: 'Der Termin konnte nicht gespeichert werden',
  rejected: 'Abgelehnt',
};

const meta = {
  title: 'Core/ApprovalCard',
  component: ApprovalCard,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    title: 'Termin eintragen',
    origin: 'Sidekick',
    state: 'proposed',
    status: labels.proposed,
  },
} satisfies Meta<typeof ApprovalCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--k12)', maxInlineSize: 480 }}>
      {APPROVAL_STATES.map((state) => (
        <ApprovalCard
          key={state}
          title="Termin eintragen"
          origin="Sidekick"
          state={state}
          status={labels[state]}
        >
          Projekt-Review · Freitag um 10 Uhr
        </ApprovalCard>
      ))}
    </div>
  ),
};
