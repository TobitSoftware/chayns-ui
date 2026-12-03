import usage from '../../../docs/03-components/relationship-trend/relationship-trend-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import RelationshipTrend from '../src/components/contact-profile/RelationshipTrend.js';

const meta = {
  title: 'Core/RelationshipTrend',
  component: RelationshipTrend,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    title: 'Beziehungsradar',
    trendLabel: 'Steigend',
    increasing: true,
    firstLabel: 'vor 8 Wo.',
    lastLabel: 'diese Woche',
    low: 0,
    high: 100,
    summary: 'Die Aktivität stieg über acht Wochen von 32 auf 100.',
    samples: [32, 24, 48, 40, 62, 55, 78, 100].map((value, index) => ({
      value,
      id: String(index),
      label: `Woche ${index + 1}: ${value}`,
    })),
  },
} satisfies Meta<typeof RelationshipTrend>;
export default meta;
type Story = StoryObj<typeof meta>;
export const WeeklyTrend: Story = {};
