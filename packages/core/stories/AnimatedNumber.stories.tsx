import { useState } from 'react';
import usage from '../../../docs/03-components/animated-number/animated-number-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import AnimatedNumber from '../src/components/animated-number/AnimatedNumber.js';
import Button from '../src/components/button/Button.js';

function NumberCounter() {
  const [value, setValue] = useState(42);
  return (
    <>
      <p>
        <AnimatedNumber value={String(value)} /> Nachrichten
      </p>
      <Button variant="outline" onClick={() => setValue((old) => old + 4)}>
        Vier hinzufügen
      </Button>
    </>
  );
}
NumberCounter.displayName = 'NumberCounter';
const meta = {
  title: 'Core/AnimatedNumber',
  component: AnimatedNumber,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: { value: '42' },
} satisfies Meta<typeof AnimatedNumber>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Counter: Story = { render: NumberCounter };
export const Formatted: Story = {
  args: { value: '−١٬٢٣٤٫٥٦', digitGlyphs: '٠١٢٣٤٥٦٧٨٩', dir: 'rtl' },
};
