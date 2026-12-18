import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import usage from '../../../docs/03-components/typewriter/typewriter-usage.md?raw';
import Typewriter from '../src/components/typewriter/Typewriter.js';
import Button from '../src/components/button/Button.js';

const meta = {
  title: 'Core/Typewriter',
  component: Typewriter,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
  args: { locale: 'de-DE', children: 'Die Antwort erscheint Wort für Wort.' },
} satisfies Meta<typeof Typewriter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Static: Story = {
  render: ({ locale }) => (
    <Typewriter locale={locale}>
      Hel<strong>lo</strong> Welt! Eine Antwort mit <em>Betonung</em> und Satzzeichen.
    </Typewriter>
  ),
};

function Stream() {
  const [step, setStep] = useState(0);
  const chunks = [
    'Die Ant',
    'Die Antwort wird',
    'Die Antwort wird ergänzt',
    'Die Antwort wird ergänzt',
  ];
  return (
    <div className="chayns-storybook-example-stack">
      <Button variant="outline" onClick={() => setStep((step + 1) % chunks.length)}>
        {['Weiter', 'Weiter', 'Stream beenden', 'Neu starten'][step]!}
      </Button>
      <Typewriter locale="de" isStreaming={step < 3}>
        {chunks[step]!}
      </Typewriter>
    </div>
  );
}
Stream.displayName = 'Stream';
export const Streaming: Story = {
  render: Stream,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Weiter' }));
    await canvas.findByText('Antwort');
    await userEvent.click(canvas.getByRole('button', { name: 'Weiter' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Stream beenden' }));
    await canvas.findByText('ergänzt');
  },
};

export const Composition: Story = {
  render: () => (
    <Typewriter locale="de">
      <ul>
        <li>Ein Vorschlag</li>
        <li>Ein weiterer Vorschlag</li>
      </ul>
      <table>
        <tbody>
          <tr>
            <th scope="row">Anzahl</th>
            <td>2</td>
          </tr>
        </tbody>
      </table>
      <form>
        <label>
          Kommentar <input aria-label="Kommentar" />
        </label>
      </form>
      <p data-typewriter-atomic="true">Als Einheit dargestellt</p>
      <Button variant="outline">Übernehmen</Button>
    </Typewriter>
  ),
};

function Skip() {
  const [instant, setInstant] = useState(false);
  return (
    <div className="chayns-storybook-example-stack">
      <Button variant="outline" onClick={() => setInstant(true)}>
        Überspringen
      </Button>
      <Typewriter instant={instant} locale="de">
        {'Die vollständige Nachricht kann jederzeit angezeigt werden. '.repeat(12)}
      </Typewriter>
    </div>
  );
}
Skip.displayName = 'Skip';
export const SkipAndReducedMotion: Story = {
  render: Skip,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Überspringen' }));
    await expect(canvasElement.textContent?.match(/werden\./g)).toHaveLength(12);
  },
};

function Updates() {
  const [message, setMessage] = useState(0);
  const [changed, setChanged] = useState(false);
  return (
    <div className="chayns-storybook-example-stack">
      <Button variant="outline" onClick={() => setMessage(message + 1)}>
        Neue Nachricht
      </Button>
      <Typewriter key={message} locale="de">
        <p>{changed ? 'Bearbeiteter Text' : 'Original'}</p>
        <label htmlFor="typewriter-name">{changed ? 'Vorname' : 'Name'}</label>
        <input id="typewriter-name" onChange={() => setChanged(true)} />
      </Typewriter>
    </div>
  );
}
Updates.displayName = 'Updates';
export const UpdatesAndFocus: Story = {
  render: Updates,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = await canvas.findByRole('textbox', { name: 'Name' });
    await waitFor(() => expect(field).not.toHaveAttribute('inert'));
    await userEvent.type(field, 'Ada');
    await expect(field).toHaveFocus();
    await expect(field).toHaveAccessibleName('Vorname');
    await expect(field).toHaveValue('Ada');
  },
};
