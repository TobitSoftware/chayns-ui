import type { ReactNode } from 'react';
import Badge from '../src/components/badge/Badge.js';
import ContextMenu from '../src/components/context-menu/ContextMenu.js';
import {
  AccordionActions,
  DeleteActionExample,
  ResponsiveActions as ResponsiveActionsExample,
} from './examples/AccordionActions.js';
import { NestedReorder as ReorderExample } from './examples/NestedReorder.js';
import { AddEntry } from './examples/AddEntry.js';
import './Accordion.stories.css';
import { AccordionMotionFrames } from './examples/AccordionMotionFrames.js';
import { AccordionInsetExample, AccordionMotionExample } from './examples/AccordionMotion.js';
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

function spacing(element: Element, units: number) {
  return units * Number(getComputedStyle(element).getPropertyValue('--sf'));
}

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
      <Accordion.Content>
        <div>Passe hier grundlegende Optionen an.</div>
        <div className="chayns-storybook-accordion-sublist">
          <Accordion title="Benachrichtigungen">
            <Accordion.Content>Lege fest, worüber du informiert werden möchtest.</Accordion.Content>
          </Accordion>
        </div>
      </Accordion.Content>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const description = canvas.getByText('Passe hier grundlegende Optionen an.');
    const nested = canvas
      .getByRole('button', { name: 'Benachrichtigungen' })
      .closest('.chayns-accordion')!;
    await expect(nested).toHaveClass('chayns-accordion--wrapped');
    const contentBounds = description.getBoundingClientRect();
    const nestedBounds = nested.getBoundingClientRect();
    const panel = canvas.getByRole('region', { name: 'Erweiterte Einstellungen' });
    await expect(nestedBounds.top - contentBounds.bottom).toBeCloseTo(spacing(panel, 12), 1);
    await expect(
      getComputedStyle(nested.querySelector('.chayns-accordion__title')!).fontWeight,
    ).toBe('400');
    await expect(nestedBounds.left).toBeGreaterThan(panel.getBoundingClientRect().left);
    await expect(Math.abs(nestedBounds.left - contentBounds.left)).toBeLessThan(1);
    await expect(Math.abs(nestedBounds.right - contentBounds.right)).toBeLessThan(1);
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
            <Avatar name="Eva Sommer" size="small" src="./profile-image-agent.svg" />
          </Accordion.Head.Leading>
          <Accordion.Head.Content subtitle="Freigabe durch Eva Sommer" title="Q3-Budget" />
        </Accordion.Head>
        <Accordion.Content>Das Budget wurde geprüft und kann verwendet werden.</Accordion.Content>
      </Accordion>
      <Accordion
        appearance="list"
        id="entwurf"
        title="Entwurf"
        leading={<Avatar name="Eva Sommer" size="small" src="./profile-image-agent.svg" />}
      >
        <Accordion.Content>Der Entwurf ist zur Bearbeitung geöffnet.</Accordion.Content>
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
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const twoLines = canvas.getByRole('button', { name: /Q3-Budget/ });
    const oneLine = canvas.getByRole('button', { name: /Entwurf/ });
    const title = within(oneLine).getByText('Entwurf');

    async function expectAlignedHeaders() {
      const { top, height } = oneLine.getBoundingClientRect();
      const titleTop = title.getBoundingClientRect().top;
      const titleLineHeight = parseFloat(getComputedStyle(title).lineHeight);

      await expect(height).toBe(twoLines.getBoundingClientRect().height);
      await expect(titleTop + titleLineHeight / 2 - top).toBeCloseTo(height / 2, 0);
    }

    await expectAlignedHeaders();

    await userEvent.click(oneLine);
    await expect(oneLine).toHaveAttribute('aria-expanded', 'true');
    await expect(twoLines).toHaveAttribute('aria-expanded', 'false');
    await expectAlignedHeaders();
    await userEvent.click(twoLines);
  },
};

export const NestedGroup: Story = {
  render: () => (
    <Accordion defaultOpen title="Einstellungen">
      <Accordion.Content>
        <AccordionGroup defaultOpenId="general">
          <Accordion id="general" title="Allgemein">
            <Accordion.Content>Allgemeine Einstellungen</Accordion.Content>
          </Accordion>
          <Accordion id="notifications" title="Benachrichtigungen">
            <Accordion.Content>Benachrichtigungen anpassen</Accordion.Content>
          </Accordion>
        </AccordionGroup>
      </Accordion.Content>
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

export const SearchHeaderHover: Story = {
  render: () => <SearchExample />,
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
    const results = canvas.getAllByRole('listitem');
    const first = getComputedStyle(results[0]!);
    await expect(parseFloat(first.paddingBlockStart)).toBeCloseTo(spacing(search, 8), 1);
    await expect(first.borderTopWidth).toBe('0px');
    await expect(getComputedStyle(results[1]!).borderTopWidth).toBe('1px');
    const content = results[0]!.closest('.chayns-accordion__content')!;
    await expect(parseFloat(getComputedStyle(content).paddingBottom)).toBeCloseTo(
      spacing(search, 10),
      1,
    );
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
      <Accordion.Content>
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
      </Accordion.Content>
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

export const MotionFrames: Story = {
  render: () => <AccordionMotionFrames />,
};

export const ChangingContent: Story = {
  render: () => <AccordionMotionExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Ergebnisse' });
    const next = canvas.getByRole('button', { name: 'Weitere Einstellungen' });
    const load = canvas.getByRole('button', { name: 'Lange Liste einsetzen' });
    const scroller = canvas.getByTestId('disclosure-scroll');
    const groups = scroller.querySelectorAll('.chayns-accordion-group');
    const titles = within(scroller).getAllByRole('heading', { level: 2 });
    await expect(titles).toHaveLength(2);
    for (const [index, title] of titles.entries()) {
      const previous =
        index === 0
          ? scroller.getBoundingClientRect().top
          : groups[index - 1]!.getBoundingClientRect().bottom;
      const bounds = title.getBoundingClientRect();
      await expect(bounds.top - previous).toBeCloseTo(spacing(title, 16), 1);
      await expect(groups[index]!.getBoundingClientRect().top - bounds.bottom).toBeCloseTo(
        spacing(title, 8),
        1,
      );
    }

    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const panel = canvas.getByRole('region', { name: 'Ergebnisse' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const before = next.getBoundingClientRect().top + scroller.scrollTop;
    load.click();
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    const after = next.getBoundingClientRect().top + scroller.scrollTop;
    await expect(after - before).toBeLessThan(1500);
    await waitFor(async () => {
      await expect(panel.getBoundingClientRect().height).toBeGreaterThan(3000);
      await expect(panel.getAnimations({ subtree: true })).toHaveLength(0);
    });

    scroller.scrollTop = scroller.scrollHeight;
    await userEvent.click(next);
    await userEvent.click(canvas.getByRole('button', { name: 'Kurze Ladeansicht' }));
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(next).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(canvas.getByRole('button', { name: 'Profil' }));
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await waitFor(async () => {
      await expect(panel.getAnimations({ subtree: true })).toHaveLength(0);
      await expect(panel.getBoundingClientRect().height).toBeLessThan(160);
    });
  },
};

export const ChangingContentDark: Story = {
  ...ChangingContent,
  globals: { colorMode: 'dark' },
};

const insetGroupResizeErrors: string[] = [];
const captureInsetGroupResizeError = (event: ErrorEvent) => {
  if (event.message.includes('ResizeObserver loop')) insetGroupResizeErrors.push(event.message);
};

export const InsetGroupWithFields: Story = {
  beforeEach: () => {
    insetGroupResizeErrors.length = 0;
    window.addEventListener('error', captureInsetGroupResizeError);
    return () => window.removeEventListener('error', captureInsetGroupResizeError);
  },
  render: () => <AccordionInsetExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const combo = canvas.getByRole('button', { name: 'Kategorie' });
    const text = canvas.getByRole('textbox', { name: 'Anzeigename' });
    const label = canvas.getByText('Kategorie');
    const panel = canvas.getByRole('region', { name: 'Konto' });
    const nested = canvas.getByRole('button', { name: 'Mitteilungen' });
    const direct = canvas.getByRole('button', { name: 'Datenschutz' });
    const levelThree = canvas.getByRole('button', { name: 'E-Mail' });
    const levelTwoContent = canvas.getByText('Versand auswählen');
    const directItem = canvas
      .getByRole('button', { name: 'Hilfe' })
      .closest('.chayns-accordion')!
      .getBoundingClientRect();
    const frame = nested.closest('.chayns-accordion-group')!.getBoundingClientRect();
    const directFrame = direct.closest('.chayns-accordion-group')!.getBoundingClientRect();
    const levelThreeFrame = levelThree.closest('.chayns-accordion-group')!.getBoundingClientRect();

    await expect(label.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      panel.getBoundingClientRect().top,
    );
    await expect(Math.abs(combo.getBoundingClientRect().left - frame.left)).toBeLessThan(1);
    await expect(Math.abs(directFrame.left - frame.left)).toBeLessThan(1);
    await expect(Math.abs(directFrame.right - frame.right)).toBeLessThan(1);
    await expect(Math.abs(directItem.left - frame.left)).toBeLessThan(1);
    await expect(Math.abs(directItem.right - frame.right)).toBeLessThan(1);
    await expect(directItem.top - directFrame.bottom).toBeCloseTo(spacing(panel, 8), 1);
    await expect(levelThreeFrame.top - levelTwoContent.getBoundingClientRect().bottom).toBeCloseTo(
      spacing(panel, 12),
      1,
    );
    await expect(
      Math.abs(levelThreeFrame.left - levelTwoContent.getBoundingClientRect().left),
    ).toBeLessThan(1);

    canvas.getByRole('button', { name: 'Konto' }).focus();
    await userEvent.tab();
    await expect(combo).toHaveFocus();
    await userEvent.tab();
    await expect(text).toHaveFocus();
    await userEvent.tab();
    await expect(nested).toHaveFocus();
    await userEvent.tab();
    await expect(levelThree).toHaveFocus();
    // A shifted panel can still align all its children with each other.
    // Measure against the fixed outer frame after focus has scrolled into view.
    const account = panel.closest('.chayns-accordion')!;
    const leading = account.querySelector('.chayns-accordion__leading')!.getBoundingClientRect();
    const left = account.getBoundingClientRect().left + account.clientLeft;
    const right = left + account.clientWidth;
    await expect(leading.left - left).toBeCloseTo(spacing(panel, 44), 1);
    await expect(account.scrollLeft).toBe(0);
    await expect(account.scrollWidth).toBeLessThanOrEqual(account.clientWidth);
    for (const element of [combo, text, nested.closest('.chayns-accordion-group')!]) {
      const bounds = element.getBoundingClientRect();
      await expect(bounds.left).toBeCloseTo(leading.left, 1);
      await expect(right - bounds.right).toBeCloseTo(spacing(panel, 16), 0);
    }
    const inner = nested.closest('.chayns-accordion')!.getBoundingClientRect();
    await expect(levelThreeFrame.left - inner.left).toBeCloseTo(spacing(panel, 36), 1);
    await expect(inner.right - levelThreeFrame.right).toBeCloseTo(spacing(panel, 12), 1);
    const nestedLeading = nested.querySelector('.chayns-accordion__leading')!;
    await expect(levelThreeFrame.left).toBeCloseTo(nestedLeading.getBoundingClientRect().left, 1);
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    await expect(insetGroupResizeErrors).toEqual([]);
  },
};
export const HeaderActions: Story = { render: () => <AccordionActions /> };

export const DeleteAction: Story = { render: () => <DeleteActionExample /> };

export const DeleteActionDark: Story = { ...DeleteAction, globals: { colorMode: 'dark' } };

export const HeaderActionFocus: Story = {
  render: () => <AccordionActions />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Aktionen für Projekte' });
    const actions = trigger.closest('.chayns-accordion__actions')!;
    const visible = () => waitFor(() => expect(getComputedStyle(actions).opacity).toBe('1'));
    trigger.focus();
    await visible();
    await userEvent.keyboard('{Enter}');
    await expect(within(document.body).getByRole('menuitem')).toHaveFocus();
    await visible();
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
    await visible();
    await userEvent.keyboard('{Enter}{Enter}');
    await expect(within(document.body).queryByRole('menu')).toBeNull();
    await expect(trigger).toHaveFocus();
    await visible();
  },
};

export const NestedForm: Story = {
  render: () => {
    const items = (
      <>
        <Accordion title="Abweichende Rechnungsanschrift">
          <TextField placeholder="Straße" />
        </Accordion>
        <Accordion title="Name der Site">
          <TextField placeholder="Name" />
        </Accordion>
      </>
    );
    return (
      <div style={{ fontWeight: 700 }}>
        {[false, true].map((grouped) => (
          <Accordion
            key={String(grouped)}
            defaultOpen
            title={grouped ? 'Anschrift und Kontakt (Gruppe)' : 'Anschrift und Kontakt'}
          >
            <TextField placeholder="Ort" />
            {grouped ? <AccordionGroup>{items}</AccordionGroup> : items}
          </Accordion>
        ))}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const title of canvas.getAllByText('Name der Site')) {
      await expect(getComputedStyle(title).fontWeight).toBe('400');
      await userEvent.click(title);
      await expect(getComputedStyle(title).fontWeight).toBe('600');
      await userEvent.click(title);
      await expect(getComputedStyle(title).fontWeight).toBe('400');
    }
  },
};

export const AddLocation: Story = {
  render: () => <AddEntry compound={false} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Hinzufügen' });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const title = canvas.getByText('Hinzufügen', { selector: '.chayns-accordion__title' });
    const left = title.getBoundingClientRect().left;
    await expect(
      canvas.getByText('Berlin', { selector: '.chayns-accordion__title' }).getBoundingClientRect()
        .left,
    ).toBeCloseTo(left, 1);
    const field = canvas.getByRole('textbox', { name: 'Standort' });
    await expect(field.getBoundingClientRect().left).toBeCloseTo(left, 1);
    await expect(trigger.querySelector('.fa-plus')).toBeInTheDocument();
    await expect(trigger.querySelector('[data-add]')!.getAnimations()).toHaveLength(0);
    await userEvent.type(field, 'Hamburg{Enter}');
    await expect(canvas.getByRole('button', { name: 'Hamburg' })).toBeInTheDocument();
  },
};

export const AddLocationCompound: Story = {
  ...AddLocation,
  render: () => <AddEntry compound />,
};
export const NestedReorder: Story = { render: () => <ReorderExample /> };

export const AlignedBadges: Story = {
  render: () => {
    function sections(first: string, second: string, nested?: ReactNode) {
      return (
        <AccordionGroup defaultOpenId={nested ? second : null}>
          <Accordion id={first}>
            <Accordion.Head
              actions={
                <ContextMenu
                  aria-label={'Aktionen für ' + first}
                  items={[
                    { id: 'copy', text: 'Kopieren', icon: 'fa-copy', onClick: () => undefined },
                  ]}
                />
              }
            >
              <Accordion.Head.Content title={first} />
              <Accordion.Head.Trailing>
                <Badge>3</Badge>
              </Accordion.Head.Trailing>
            </Accordion.Head>
            <Accordion.Content>Aktuelle Einträge</Accordion.Content>
          </Accordion>
          <Accordion id={second}>
            <Accordion.Head>
              <Accordion.Head.Content title={second} />
              <Accordion.Head.Trailing>
                <Badge>5</Badge>
              </Accordion.Head.Trailing>
            </Accordion.Head>
            <Accordion.Content>{nested ?? 'Alle Einträge'}</Accordion.Content>
          </Accordion>
        </AccordionGroup>
      );
    }

    return (
      <div className="chayns-storybook-example-accordion">
        {sections('Projekte', 'Assistenten', sections('Entwürfe', 'Aktiv'))}
      </div>
    );
  },
};

export const ResponsiveActions: Story = { render: () => <ResponsiveActionsExample /> };
