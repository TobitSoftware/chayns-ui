import { useState } from 'react';
import usage from '../../../docs/03-components/ai-approval/ai-approval-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import AiApproval from '../src/components/ai-approval/AiApproval.js';
import type {
  AiApprovalProps,
  AiApprovalRecord,
} from '../src/components/ai-approval/AiApproval.js';

const proposed: AiApprovalRecord = {
  objectId: 'message-1',
  proposalId: 'proposal-1',
  operationKey: 'calendar-1',
  origin: 'Sidekick',
  title: 'Termin eintragen',
  details: 'Projekt-Review · Freitag um 10 Uhr',
  state: 'proposed',
  status: 'Wartet auf Freigabe',
};

function Example(args: AiApprovalProps) {
  const [record, setRecord] = useState(proposed);
  return (
    <AiApproval
      {...args}
      adapter={{
        record,
        approve: () => {
          setRecord({
            ...proposed,
            state: 'success',
            status: 'Termin eingetragen',
            log: { href: '#teamtalk', label: 'Protokoll öffnen' },
          });
          return Promise.resolve();
        },
      }}
    />
  );
}
Example.displayName = 'AiApprovalExample';
const meta = {
  title: 'Business/AiApproval',
  component: AiApproval,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    adapter: { record: proposed },
    labels: {
      approve: 'Eintragen',
      reject: 'Ablehnen',
      retry: 'Erneut versuchen',
      pending: 'Wird ausgeführt …',
      failure: 'Der Termin konnte nicht eingetragen werden.',
    },
  },
} satisfies Meta<typeof AiApproval>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Approval: Story = {
  render: Example,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Eintragen' }));
    await expect(await canvas.findByRole('link', { name: 'Protokoll öffnen' })).toBeVisible();
    await expect(canvas.getByRole('status')).toHaveTextContent('Termin eingetragen');
  },
};

export const FailedRetry: Story = {
  args: {
    adapter: {
      record: { ...proposed, state: 'error', status: 'Der Termin konnte nicht gespeichert werden' },
      retry: () => Promise.resolve(),
    },
  },
};

export const ReadOnlyProposal: Story = {
  args: { adapter: { record: proposed } },
};
