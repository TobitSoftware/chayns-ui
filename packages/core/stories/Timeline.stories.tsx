import usage from '../../../docs/03-components/timeline/timeline-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import Timeline from '../src/components/timeline/Timeline.js';

const meta = {
  title: 'Core/Timeline',
  component: Timeline,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
} satisfies Meta<typeof Timeline>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Activity: Story = {
  args: {
    items: [
      {
        id: 'mail',
        icon: 'fa-paper-plane',
        dateTime: '2026-12-03T09:30:00+01:00',
        timeLabel: 'Heute um 09:30 Uhr',
        content: (
          <>
            <strong>Eva Fischer</strong> hat eine Nachricht gesendet.
          </>
        ),
        source: { href: '#nachricht', label: 'Nachricht öffnen' },
      },
      {
        id: 'task',
        icon: 'fa-circle-check',
        tone: 'success',
        dateTime: '2026-12-03T09:00:00+01:00',
        timeLabel: 'Heute um 09:00 Uhr',
        content: (
          <>
            <strong>Thomas Dahm</strong> hat die Aufgabe abgeschlossen.
          </>
        ),
      },
      {
        id: 'member',
        icon: 'fa-user-plus',
        tone: 'warning',
        dateTime: '2026-12-02T15:00:00+01:00',
        timeLabel: 'Gestern um 15:00 Uhr',
        content: (
          <>
            <strong>System</strong> hat Thea Mau eingeladen.
          </>
        ),
      },
    ],
  },
};
