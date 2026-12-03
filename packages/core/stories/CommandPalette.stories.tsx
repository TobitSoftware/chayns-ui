import { useRef, useState } from 'react';
import usage from '../../../docs/03-components/command-palette/command-palette-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import CommandPalette from '../src/components/command-palette/CommandPalette.js';
import type { CommandPaletteProps } from '../src/components/command-palette/CommandPalette.types.js';
import Button from '../src/components/button/Button.js';

const run = fn();
function PaletteExample(args: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={opener}
        variant="outline"
        onClick={() => {
          setQuery('');
          setOpen(true);
        }}
      >
        Befehlspalette öffnen
      </Button>
      <CommandPalette
        {...args}
        commands={args.commands.filter(({ label }) =>
          label.toLocaleLowerCase('de-DE').includes(query.toLocaleLowerCase('de-DE')),
        )}
        open={open}
        openerRef={opener}
        query={query}
        onQueryChange={setQuery}
        onOpenChange={setOpen}
      />
    </>
  );
}
PaletteExample.displayName = 'PaletteExample';
const meta = {
  title: 'Core/CommandPalette',
  component: CommandPalette,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: {
    'aria-label': 'Befehlspalette',
    open: false,
    query: '',
    commands: [
      { id: 'notes', icon: 'fa-note-sticky', label: 'Notizen öffnen', category: 'Navigation' },
    ],
    labels: {
      search: 'Aktionen suchen',
      close: 'Schließen',
      escapeHint: 'Esc',
      empty: 'Keine Ergebnisse',
    },
    onOpenChange: () => undefined,
    onQueryChange: () => undefined,
    onCommand: run,
  },
} satisfies Meta<typeof CommandPalette>;
export default meta;
type Story = StoryObj<typeof meta>;
export const SearchResults: Story = {
  render: PaletteExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Befehlspalette öffnen' });
    await userEvent.click(trigger);
    await expect(canvas.getByRole('searchbox', { name: 'Aktionen suchen' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(run).toHaveBeenCalledWith('notes');
  },
};
