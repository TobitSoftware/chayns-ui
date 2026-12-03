import usage from '../../../docs/03-components/contact-profile/contact-profile-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import ContactProfile from '../src/components/contact-profile/ContactProfile.js';
import RelationshipTrend from '../src/components/contact-profile/RelationshipTrend.js';

const meta = {
  title: 'Core/ContactProfile',
  component: ContactProfile,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    name: 'Eva Fischer',
    context: 'Fischer Ingenieurbüro',
    historyLabel: 'Beziehungshistorie',
    events: [
      {
        id: 'm1',
        icon: 'fa-envelope',
        title: 'Budget Q3 freigeben',
        sourceLabel: 'Mail · Eingang',
        timeLabel: 'vor 2 Std.',
        dateTime: '2026-12-03T09:00:00+01:00',
        href: '#nachricht',
      },
    ],
    side: (
      <RelationshipTrend
        title="Beziehungsradar"
        trendLabel="Steigend"
        increasing
        firstLabel="vor 8 Wo."
        lastLabel="diese Woche"
        low={0}
        high={100}
        summary="Der Wert ist in den letzten acht Wochen von 32 auf 100 gestiegen."
        samples={[32, 24, 48, 40, 62, 55, 78, 100].map((value, index) => ({
          value,
          id: String(index),
          label: `Woche ${index + 1}: ${value}`,
        }))}
      />
    ),
  },
} satisfies Meta<typeof ContactProfile>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Profile: Story = {};
