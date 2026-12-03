import usage from '../../../docs/03-components/priority-row/priority-row-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import List from '../src/components/list/List.js';
import PriorityRow from '../src/components/priority-row/PriorityRow.js';

const meta = {
  title: 'Core/PriorityRow',
  component: PriorityRow,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    subject: 'Vertrag freigeben',
    origin: 'Postfach',
    priority: 'urgent',
    priorityLabel: 'Dringend',
    timeLabel: '09:14',
    dateTime: '2026-12-03T09:14:00+01:00',
  },
} satisfies Meta<typeof PriorityRow>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Priorities: Story = {
  render: (args) => (
    <List>
      <PriorityRow {...args} priority="urgent" priorityLabel="Dringend" />
      <PriorityRow
        {...args}
        priority="important"
        priorityLabel="Wichtig"
        subject="Angebot prüfen"
      />
      <PriorityRow {...args} priority="info" priorityLabel="Info" subject="Newsletter" />
    </List>
  ),
};
