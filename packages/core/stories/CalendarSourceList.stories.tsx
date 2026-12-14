import { useState } from 'react';
import usage from '../../../docs/03-components/calendar-source-list/calendar-source-list-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import Button from '../src/components/button/Button.js';
import CalendarSourceList from '../src/components/calendar-source-list/CalendarSourceList.js';
import type { CalendarSourceListProps } from '../src/components/calendar-source-list/CalendarSourceList.types.js';
import IconButton from '../src/components/icon-button/IconButton.js';

function ControlledSources(args: CalendarSourceListProps) {
  const [groups, setGroups] = useState(args.groups);
  return (
    <div style={{ maxInlineSize: 280 }}>
      <CalendarSourceList
        {...args}
        groups={groups}
        onToggle={(id, checked) => {
          setGroups((current) =>
            current.map((group) => ({
              ...group,
              sources: group.sources.map((source) =>
                source.id === id ? { ...source, checked } : source,
              ),
            })),
          );
          args.onToggle(id, checked);
        }}
      />
    </div>
  );
}
ControlledSources.displayName = 'ControlledSources';

const menu = (name: string) => (
  <IconButton variant="ghost" icon="fa-ellipsis" aria-label={`Optionen für ${name}`} />
);

const meta = {
  title: 'Core/CalendarSourceList',
  component: CalendarSourceList,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    groups: [
      {
        id: 'mine',
        label: 'Meine Kalender',
        sources: [
          {
            id: 'work',
            name: 'Kalender',
            color: '#2e9e5b',
            checked: true,
            action: menu('Kalender'),
          },
        ],
      },
      {
        id: 'other',
        label: 'Weitere Kalender',
        sources: [
          { id: 'holidays', name: 'Feiertage', color: '#d92d20', checked: true },
          { id: 'rooms', name: 'Terminkalender', checked: false },
        ],
      },
    ],
    footer: <Button variant="outline">Kalender verwalten</Button>,
    onToggle: fn(),
  },
  render: ControlledSources,
} satisfies Meta<typeof CalendarSourceList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Grouped: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const rooms = canvas.getByRole('checkbox', { name: 'Terminkalender' });
    await userEvent.click(rooms);
    await expect(args.onToggle).toHaveBeenCalledWith('rooms', true);
    await expect(rooms).toBeChecked();
  },
};
