import usage from '../../../docs/03-components/section-state/section-state-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import Button from '../src/components/button/Button.js';
import SectionState from '../src/components/section-state/SectionState.js';

const meta = {
  title: 'Core/SectionState',
  component: SectionState,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: { state: 'empty', title: 'Keine Nachrichten' },
} satisfies Meta<typeof SectionState>;
export default meta;
type Story = StoryObj<typeof meta>;
export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--k16)', maxWidth: 560 }}>
      <SectionState state="empty" title="Keine Nachrichten">
        Dein Posteingang ist leer.
      </SectionState>
      <SectionState state="loading" title="Wird geladen …" />
      <SectionState
        state="error"
        title="Etwas ist schiefgelaufen"
        action={<Button variant="primary">Erneut versuchen</Button>}
      >
        Daten konnten nicht geladen werden.
      </SectionState>
      <SectionState state="partial" title="Teilweise geladen">
        18 von 24 Einträgen sind verfügbar.
      </SectionState>
      <SectionState state="offline" title="Offline">
        Stand heute, 09:12 Uhr.
      </SectionState>
    </div>
  ),
};
