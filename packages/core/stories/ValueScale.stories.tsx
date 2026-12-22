import DataTable from '../src/components/data-table/DataTable.js';
import type { Meta, StoryObj } from '@storybook/react-vite';
import usage from '../../../docs/03-components/value-scale/value-scale-usage.md?raw';
import ValueScale from '../src/components/value-scale/ValueScale.js';

const meta = {
  title: 'Core/ValueScale',
  component: ValueScale,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ValueScale>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  args: { value: 3, max: 5, 'aria-label': 'Kosten', 'aria-valuetext': '3 von 5', children: '€' },
};

export const ModelCosts: Story = {
  args: { value: 3, max: 5, 'aria-label': 'Kosten', 'aria-valuetext': '3 von 5', children: '€' },
  render: () => (
    <DataTable
      caption="Modellkosten"
      columns={[{ id: 'cost', label: 'Kosten', priority: 'primary', width: '1fr' }]}
      rows={[0, 3, 5].map((value) => ({
        id: String(value),
        detail: '',
        cells: {
          cost: (
            <ValueScale
              fixedWidth
              value={value}
              max={5}
              aria-label="Kosten"
              aria-valuetext={value + ' von 5'}
            >
              €
            </ValueScale>
          ),
        },
      }))}
    />
  ),
};
