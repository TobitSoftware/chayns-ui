import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Tokens/Scrollbars',
  render: () => (
    <div
      role="region"
      aria-label="Scrollbarer Bereich"
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The scroll region itself must receive native keyboard scrolling commands.
      tabIndex={0}
      style={{ width: 240, height: 140, overflow: 'auto', background: 'var(--surface)' }}
    >
      <div style={{ minHeight: 420, padding: 'var(--sp-4)' }}>
        <p>Der Inhalt lässt sich mit Tastatur, Maus und Touch scrollen.</p>
        <button type="button">Fokussierbarer Inhalt</button>
      </div>
    </div>
  ),
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// Native hover and keyboard scrolling are exercised by verify-storybook-native-controls.
export const NativeScrollbars: Story = {};
