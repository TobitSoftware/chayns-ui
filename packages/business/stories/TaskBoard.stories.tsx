import { useState } from 'react';
import usage from '../../../docs/03-components/task-board/task-board-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import TaskBoard from '../src/components/task-board/TaskBoard.js';
import type { TaskBoardProps } from '../src/components/task-board/TaskBoard.js';

function BoardExample(args: TaskBoardProps) {
  const [completed, setCompleted] = useState(false);
  return (
    <TaskBoard
      {...args}
      adapter={{
        ...args.adapter,
        tasks: [
          {
            id: 'budget',
            title: 'Budget Q3 freigeben',
            completionLabel: 'Budget als erledigt markieren',
            priority: 'urgent',
            priorityLabel: 'Dringend',
            completed,
            canComplete: true,
            canReopen: true,
            source: { href: '#mail', label: 'E-Mail öffnen' },
          },
        ],
        changeCompletion: (_, value) => setCompleted(value),
      }}
    />
  );
}
BoardExample.displayName = 'BoardExample';

const meta = {
  title: 'Business/TaskBoard',
  component: TaskBoard,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    labels: {
      title: 'Meine Aufgaben',
      empty: 'Keine Aufgaben',
      proposals: 'Vorschläge',
      followUps: 'Fristen',
      accept: 'Annehmen',
      reject: 'Verwerfen',
    },
    adapter: {
      tasks: [],
      proposals: [
        {
          id: 'proposal',
          title: 'Aufgabe aus Mail',
          origin: 'Sidekick',
          status: 'Vorgeschlagen',
          details: 'Angebot bis Freitag fertigstellen',
          state: 'proposed',
          canDecide: true,
        },
      ],
      decideProposal: () => undefined,
    },
  },
} satisfies Meta<typeof TaskBoard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Completion: Story = {
  render: BoardExample,
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: 'Budget als erledigt markieren',
    });
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
    await expect(checkbox).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(checkbox).not.toBeChecked();
  },
};

export const CompletedReadOnly: Story = {
  args: {
    adapter: {
      tasks: [
        {
          id: 'one',
          title: 'Rechnung an die Kanzlei',
          completionLabel: 'Abschluss der Rechnung',
          completed: true,
          priority: 'info',
          priorityLabel: 'Info',
        },
      ],
    },
  },
};
