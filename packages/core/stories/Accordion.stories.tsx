import SearchExample from './examples/AccordionSearch.js';
import { AccordionGroupRoot } from './docs/AccordionGroupRoot.js';
import { AccordionHead } from './docs/AccordionHead.js';
import { AccordionHeadContent } from './docs/AccordionHeadContent.js';
import { AccordionHeadLeading } from './docs/AccordionHeadLeading.js';
import { AccordionHeadTrailing } from './docs/AccordionHeadTrailing.js';
import { AccordionContent } from './docs/AccordionContent.js';
import relatedUsage from '../../../docs/03-components/accordion-group/accordion-group-usage.md?raw';
import usage from '../../../docs/03-components/accordion/accordion-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import Accordion from '../src/components/accordion/Accordion.js';
import AccordionGroup from '../src/components/accordion-group/AccordionGroup.js';
import Avatar from '../src/components/avatar/Avatar.js';
import TextArea from '../src/components/text-area/TextArea.js';
import TextField from '../src/components/text-field/TextField.js';

const meta = {
  title: 'Core/Accordion',
  component: Accordion,
  subcomponents: {
    AccordionGroup: AccordionGroupRoot as never,
    'Accordion.Head': AccordionHead as never,
    'Accordion.Head.Content': AccordionHeadContent as never,
    'Accordion.Head.Leading': AccordionHeadLeading as never,
    'Accordion.Head.Trailing': AccordionHeadTrailing as never,
    'Accordion.Content': AccordionContent as never,
  },
  tags: ['autodocs'],
  args: { title: 'Accordion' },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
    controls: { disable: true },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standalone: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-accordion">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <Accordion title="Was ist chayns UI?">
      <Accordion.Content>
        chayns UI ist die modulare Komponentenbibliothek für konsistente chayns-Oberflächen.
      </Accordion.Content>
    </Accordion>
  ),
};

export const DefaultOpen: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-accordion">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <Accordion defaultOpen title="Was ist chayns UI?">
      <Accordion.Content>
        chayns UI ist die modulare Komponentenbibliothek für konsistente chayns-Oberflächen.
      </Accordion.Content>
    </Accordion>
  ),
};

export const Grouped: Story = {
  parameters: { docs: { description: { story: relatedUsage } } },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-accordion">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <AccordionGroup defaultOpenId="lieferung">
      <Accordion id="lieferung" title="Lieferung">
        <Accordion.Content>
          Standardlieferungen sind innerhalb von zwei bis drei Werktagen bei dir.
        </Accordion.Content>
      </Accordion>
      <Accordion id="ruecksendung" title="Rücksendung">
        <Accordion.Content>
          Rücksendungen sind innerhalb von 30 Tagen kostenlos möglich.
        </Accordion.Content>
      </Accordion>
      <Accordion id="zahlung" title="Zahlung">
        <Accordion.Content>Wir akzeptieren die gängigen Zahlungsmethoden.</Accordion.Content>
      </Accordion>
    </AccordionGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole('button', { name: 'Lieferung' });
    const second = canvas.getByRole('button', { name: 'Rücksendung' });

    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(second);
    await expect(second).toHaveAttribute('aria-expanded', 'true');
    await expect(first).toHaveAttribute('aria-expanded', 'false');
  },
};

export const Wrapped: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-accordion">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <Accordion defaultOpen title="Erweiterte Einstellungen">
      <Accordion.Content>Passe hier grundlegende Optionen an.</Accordion.Content>
      <div style={{ marginBlockStart: 'var(--k10)' }}>
        <Accordion title="Benachrichtigungen">
          <Accordion.Content>Lege fest, worüber du informiert werden möchtest.</Accordion.Content>
        </Accordion>
      </div>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const nested = within(canvasElement)
      .getByRole('button', { name: 'Benachrichtigungen' })
      .closest('.chayns-accordion');
    await expect(nested).toHaveClass('chayns-accordion--wrapped');
  },
};

export const Disabled: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-accordion">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <Accordion disabled title="Nicht verfügbar">
      <Accordion.Content>Dieser Bereich ist derzeit nicht verfügbar.</Accordion.Content>
    </Accordion>
  ),
};

export const List: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-constrained">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <AccordionGroup defaultOpenId="budget">
      <Accordion appearance="list" id="budget">
        <Accordion.Head>
          <Accordion.Head.Leading>
            <Avatar name="Eva Sommer" size="small" />
          </Accordion.Head.Leading>
          <Accordion.Head.Content subtitle="Freigabe durch Eva Sommer" title="Q3-Budget" />
        </Accordion.Head>
        <Accordion.Content>Das Budget wurde geprüft und kann verwendet werden.</Accordion.Content>
      </Accordion>
      <Accordion appearance="list" id="planung">
        <Accordion.Head>
          <Accordion.Head.Leading>
            <i aria-hidden="true" className="far fa-calendar" />
          </Accordion.Head.Leading>
          <Accordion.Head.Content
            subtitle="Die nächste Planungsrunde startet am Montag"
            title="Planung"
          />
        </Accordion.Head>
        <Accordion.Content>Die nächste Planungsrunde startet am Montag.</Accordion.Content>
      </Accordion>
    </AccordionGroup>
  ),
};

export const NestedGroup: Story = {
  render: () => (
    <Accordion defaultOpen title="Einstellungen">
      <AccordionGroup defaultOpenId="general">
        <Accordion id="general" title="Allgemein">
          <Accordion.Content>Allgemeine Einstellungen</Accordion.Content>
        </Accordion>
        <Accordion id="notifications" title="Benachrichtigungen">
          <Accordion.Content>Benachrichtigungen anpassen</Accordion.Content>
        </Accordion>
      </AccordionGroup>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Benachrichtigungen' }));
    await expect(canvas.getByRole('button', { name: 'Allgemein' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    await expect(canvas.getByRole('button', { name: 'Einstellungen' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  },
};

export const WithSearch: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-accordion">
        <Story />
      </div>
    ),
  ],
  render: () => <SearchExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Teammitglieder' });
    await expect(canvas.queryByRole('searchbox')).toBeNull();
    await userEvent.click(trigger);
    await userEvent.tab();
    const search = canvas.getByRole('searchbox', { name: 'Teammitglieder durchsuchen' });
    await expect(search).toHaveFocus();
    await userEvent.type(search, 'Eva');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByText('Eva Fischer')).toBeVisible();
    await expect(canvas.queryByText('Peter Schmidt')).toBeNull();
    await userEvent.click(trigger);
    await expect(canvas.queryByRole('searchbox')).toBeNull();
    await userEvent.click(trigger);
    await expect(canvas.getByRole('searchbox')).toHaveValue('Eva');
  },
};

export const DirectFormFields: Story = {
  render: () => (
    <Accordion title="Projekteinstellungen">
      <TextField
        placeholder="Projektdauer"
        type="number"
        unit={{ symbol: 'h', label: 'Stunden' }}
      />
      <TextArea
        placeholder="Beschreibung"
        defaultValue="Allgemeine Projektinformationen"
        rows={3}
      />
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Projekteinstellungen' }));
    const panel = canvas.getByRole('region', { name: 'Projekteinstellungen' });
    const duration = within(panel).getByRole('spinbutton', { name: 'Projektdauer' });
    const description = within(panel).getByRole('textbox', { name: 'Beschreibung' });
    const durationLabel = within(panel).getByText('Projektdauer');
    const descriptionLabel = within(panel).getByText('Beschreibung');
    const initialOffset = duration.offsetTop;

    await userEvent.tab();
    await expect(duration).toHaveFocus();
    await expect(duration.offsetTop).toBe(initialOffset);
    await waitFor(async () => {
      const durationBounds = duration.getBoundingClientRect();
      const descriptionBounds = description.getBoundingClientRect();
      const durationLabelTop = durationLabel.getBoundingClientRect().top;
      const descriptionLabelTop = descriptionLabel.getBoundingClientRect().top;

      await expect(durationLabelTop).toBeLessThan(durationBounds.top);
      await expect(durationLabelTop).toBeGreaterThanOrEqual(panel.getBoundingClientRect().top);
      await expect(descriptionLabelTop).toBeLessThan(descriptionBounds.top);
      await expect(descriptionLabelTop).toBeGreaterThanOrEqual(durationBounds.bottom);
    });
    await userEvent.tab();
    await expect(description).toHaveFocus();
  },
};
