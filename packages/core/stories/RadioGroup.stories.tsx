import Accordion from '../src/components/accordion/Accordion.js';
import { expect, userEvent, within } from 'storybook/test';
import { Radio } from './docs/Radio.js';
import usage from '../../../docs/03-components/radio-group/radio-group-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';

import RadioGroup from '../src/components/radio-group/RadioGroup.js';

const meta = {
  title: 'Core/RadioGroup',
  component: RadioGroup,
  subcomponents: {
    'RadioGroup.Radio': Radio as never,
  },
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
  render: (args) => (
    <RadioGroup {...args}>
      <RadioGroup.Radio value="all">Alle Personen</RadioGroup.Radio>
      <RadioGroup.Radio description="Alle Kontakte können teilnehmen." value="members">
        Nur Mitglieder
      </RadioGroup.Radio>
      <RadioGroup.Radio description="Nur das Administrationsteam kann teilnehmen." value="admins">
        Nur Administratoren
      </RadioGroup.Radio>
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    'aria-label': 'Sichtbarkeit',
    children: null,
    defaultValue: 'all',
    name: 'visibility',
  },
};
export const Disabled: Story = {
  args: {
    children: null,
    defaultValue: 'members',
    disabled: true,
    'aria-label': 'Sichtbarkeit',
    name: 'visibility',
  },
};

const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
const packages = [
  { title: 'Basis', quota: '1 Mio. Credits', price: 50 },
  { title: 'Team', quota: '5 Mio. Credits', price: 200 },
  { title: 'Plus', quota: '10 Mio. Credits', price: 350 },
  { title: 'Internationales Unternehmensentwicklungspaket', quota: '20 Mio. Credits', price: 625 },
  { title: 'Enterprise', quota: '50 Mio. Credits', price: 1250 },
];
function Plans({ count }: { count: number }) {
  return (
    <RadioGroup name={'package-' + count} label="Paket" defaultValue="Team" appearance="cards">
      {packages.slice(0, count).map(({ title, quota, price }) => (
        <RadioGroup.Radio
          key={title}
          value={title}
          quota={quota}
          price={euro.format(price)}
          period="/ Monat"
          status={title === 'Team' ? 'Aktueller Tarif' : null}
          description={count === 5 && title === 'Plus' ? 'Für mehrere Arbeitsbereiche' : null}
          disabled={title === 'Enterprise'}
        >
          {title}
        </RadioGroup.Radio>
      ))}
    </RadioGroup>
  );
}

export const ThreeCards: Story = {
  args: { children: null, name: 'package' },
  render: () => <Plans count={3} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const current = canvas.getByRole('radio', { name: /Team/ });
    current.focus();
    await userEvent.keyboard('{ArrowRight}');
    const plus = canvas.getByRole('radio', { name: /Plus/ });
    await expect(plus).toHaveFocus();
    await expect(plus).toBeChecked();
    await expect(current).not.toBeChecked();
    await userEvent.keyboard('{ArrowLeft}');
  },
};
export const FiveCards: Story = {
  args: { children: null, name: 'package' },
  render: () => <Plans count={5} />,
};

export const InAccordion: Story = {
  args: { children: null, name: 'access' },
  render: () => {
    function choices(scope: string) {
      return (
        <div className="chayns-storybook-example-stack">
          <RadioGroup name={scope + '-access'} label="Sichtbarkeit" defaultValue="members">
            <RadioGroup.Radio value="all">Alle Personen</RadioGroup.Radio>
            <RadioGroup.Radio value="members">Nur Mitglieder</RadioGroup.Radio>
          </RadioGroup>
          <RadioGroup name={scope + '-role'} label="Rolle" appearance="cards" defaultValue="reader">
            <RadioGroup.Radio value="reader">Lesen</RadioGroup.Radio>
            <RadioGroup.Radio value="editor">Bearbeiten</RadioGroup.Radio>
          </RadioGroup>
        </div>
      );
    }
    return (
      <div className="chayns-storybook-example-stack">
        {choices('site')}
        <Accordion title="Projektzugriff" defaultOpen>
          <Accordion.Content>{choices('project')}</Accordion.Content>
        </Accordion>
      </div>
    );
  },
};
