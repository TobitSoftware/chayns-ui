import { CardHeader } from './docs/CardHeader.js';
import { CardContent } from './docs/CardContent.js';
import { CardFooter } from './docs/CardFooter.js';
import usage from '../../../docs/03-components/card/card-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import Card from '../src/components/card/Card.js';

const meta = {
  title: 'Core/Card',
  component: Card,
  subcomponents: {
    'Card.Header': CardHeader as never,
    'Card.Content': CardContent as never,
    'Card.Footer': CardFooter as never,
  },
  tags: ['autodocs'],
  argTypes: { children: { control: false, table: { category: 'Content' } } },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Header icon="fa-chart-line">Q3-Budget freigegeben</Card.Header>
      <p>Ein in sich geschlossener Inhalt, der als Ganzes für sich steht.</p>
    </Card>
  ),
};

export const HoverDisabled: Story = {
  args: { disableHover: true },
  render: (args) => (
    <Card {...args}>
      <Card.Header icon="fa-chart-line">Q3-Budget freigegeben</Card.Header>
      <p>Die Oberfläche bleibt beim Überfahren flach.</p>
    </Card>
  ),
};

export const Sections: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Header icon="fa-chart-line">Q3-Budget freigegeben</Card.Header>
      <Card.Content>Ein in sich geschlossener Inhalt.</Card.Content>
      <Card.Footer>Stand: Q3</Card.Footer>
    </Card>
  ),
};
