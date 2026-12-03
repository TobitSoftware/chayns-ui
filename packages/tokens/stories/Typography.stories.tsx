import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Tokens/Typography',
  render: () => (
    <section aria-label="Typografie">
      <p>Fließtext erbt die Schriftgröße aus der globalen Dichte.</p>
      {[300, 400, 500, 700].map((weight) => (
        <p key={weight} style={{ fontWeight: weight }}>
          Roboto {weight} · ÄÖÜ äöü ß · 0123456789
        </p>
      ))}
      <p>
        <i aria-hidden="true" className="far fa-bell" /> Regular
      </p>
      <p>
        <i aria-hidden="true" className="fas fa-bell" /> Solid
      </p>
    </section>
  ),
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;
export const Small: Story = { globals: { density: 's' } };
export const Medium: Story = { globals: { density: 'm' } };
export const Large: Story = { globals: { density: 'l' } };
