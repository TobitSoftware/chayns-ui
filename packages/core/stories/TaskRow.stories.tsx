import usage from '../../../docs/03-components/task-row/task-row-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import List from '../src/components/list/List.js';
import TaskRow from '../src/components/task-row/TaskRow.js';

const meta = {
  title: 'Core/TaskRow',
  component: TaskRow,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    title: 'Budget Q3 freigeben',
    completionLabel: 'Budget als erledigt markieren',
    priority: 'urgent',
    priorityLabel: 'Dringend',
    completed: false,
    deadline: { dateTime: '2026-12-03', label: 'Heute', due: true },
    assignee: { name: 'Eva Fischer' },
  },
} satisfies Meta<typeof TaskRow>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Tasks: Story = {
  render: (args) => (
    <List>
      <TaskRow
        {...args}
        source={{ href: '#nachricht', label: 'Aus E-Mail' }}
        onCompletionChange={() => undefined}
      />
      <TaskRow
        {...args}
        title="Rechnung an die Kanzlei"
        completionLabel="Rechnung als erledigt markieren"
        priority="info"
        priorityLabel="Info"
        completed
      />
    </List>
  ),
};
