import { Segment } from './docs/Segment.js';
import usage from '../../../docs/03-components/segmented-control/segmented-control-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import SegmentedControl from '../src/components/segmented-control/SegmentedControl.js';

const meta = {
  title: 'Core/SegmentedControl',
  component: SegmentedControl,
  subcomponents: {
    'SegmentedControl.Segment': Segment as never,
  },
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
  render: (args) => (
    <SegmentedControl {...args}>
      <SegmentedControl.Segment icon="fa-calendar-week" value="week">
        Woche
      </SegmentedControl.Segment>
      <SegmentedControl.Segment icon="fa-calendar-days" value="month">
        Monat
      </SegmentedControl.Segment>
      <SegmentedControl.Segment icon="fa-calendar" value="year">
        Jahr
      </SegmentedControl.Segment>
    </SegmentedControl>
  ),
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: null, defaultValue: 'week', label: 'Zeitraum' },
};
export const Selected: Story = {
  args: { children: null, defaultValue: 'month', label: 'Zeitraum' },
};

export const SelectionWithEnlargedText: Story = {
  args: { ...Selected.args },
  decorators: [
    (Story) => (
      <div style={{ overflowX: 'auto' }}>
        <div style={{ zoom: 1.5, inlineSize: '229.5px', fontSize: '1.5rem' }}>
          <Story />
        </div>
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const indicator = canvasElement.querySelector('.chayns-segmented-control__indicator');
    if (!indicator) throw new Error('SegmentedControl indicator is missing.');

    const checkIndicator = () =>
      waitFor(async () => {
        const selected = canvas.getByRole('radio', { checked: true }).getBoundingClientRect();
        const highlight = indicator.getBoundingClientRect();
        await expect(Math.abs(highlight.left - selected.left)).toBeLessThan(0.5);
        await expect(Math.abs(highlight.right - selected.right)).toBeLessThan(0.5);
      });

    await checkIndicator();
    await userEvent.click(canvas.getByRole('radio', { name: 'Jahr' }));
    await checkIndicator();
  },
};

export const AutomaticSelection: Story = {
  args: { children: null, label: 'Zeitraum' },
};

export const ActiveLabelOnly: Story = {
  args: { children: null, activeLabelOnly: true, defaultValue: 'week', label: 'Zeitraum' },
  render: (args) => (
    <SegmentedControl {...args}>
      <SegmentedControl.Segment value="week" icon="fa-calendar-week">
        Kurz
      </SegmentedControl.Segment>
      <SegmentedControl.Segment value="month" icon="fa-calendar-days">
        Sehr viel längerer Monat
      </SegmentedControl.Segment>
      <SegmentedControl.Segment value="year" icon="fa-calendar">
        Jahr
      </SegmentedControl.Segment>
    </SegmentedControl>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const control = canvasElement.querySelector<HTMLElement>('.chayns-segmented-control__segments');
    if (!control) throw new Error('SegmentedControl is missing.');
    const initialWidth = control.getBoundingClientRect().width;
    const month = canvas.getByRole('radio', { name: 'Sehr viel längerer Monat' });
    await userEvent.hover(month);
    await waitFor(async () => {
      const tooltip = document.body.querySelector('.chayns-tooltip--open');
      await expect(tooltip).toHaveTextContent('Sehr viel längerer Monat');
    });
    await userEvent.click(month);
    await expect(month).toHaveAttribute('aria-checked', 'true');
    const positionAnimations = control
      .getAnimations({ subtree: true })
      .filter(
        (animation) =>
          animation.effect instanceof KeyframeEffect &&
          animation.effect.target instanceof HTMLElement &&
          animation.effect.target.classList.contains('chayns-segmented-control__segment'),
      );
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      await expect(positionAnimations.length).toBeGreaterThan(0);
      positionAnimations.forEach((animation) => animation.pause());
      await expect(control).toHaveAttribute('data-animating');
      await expect(getComputedStyle(control).overflowX).toBe('hidden');
      await expect(getComputedStyle(control).overflowY).toBe('hidden');
      positionAnimations.forEach((animation) => animation.finish());
      await waitFor(async () => await expect(control).not.toHaveAttribute('data-animating'));
      await expect(getComputedStyle(control).overflowX).toBe('auto');
    }
    await expect(Math.abs(control.getBoundingClientRect().width - initialWidth)).toBeLessThan(1);
    await waitFor(async () => {
      await expect(document.body.querySelector('.chayns-tooltip--open')).toBeNull();
    });
    await userEvent.click(canvas.getByRole('radio', { name: 'Jahr' }));
    await expect(Math.abs(control.getBoundingClientRect().width - initialWidth)).toBeLessThan(1);
  },
};

export const ActiveLabelOnlyViews: Story = {
  args: { children: null, activeLabelOnly: true, defaultValue: 'simple', label: 'Ansicht' },
  render: (args) => (
    <div className="chayns-storybook-example-stack">
      <SegmentedControl {...args}>
        <SegmentedControl.Segment value="simple" icon="fa-list">
          Einfache Ansicht
        </SegmentedControl.Segment>
        <SegmentedControl.Segment value="expert" icon="fa-sliders">
          Expertenmodus
        </SegmentedControl.Segment>
      </SegmentedControl>
      <SegmentedControl {...args} lang="fr" label="Affichage">
        <SegmentedControl.Segment value="simple" icon="fa-list">
          Vue simple
        </SegmentedControl.Segment>
        <SegmentedControl.Segment value="expert" icon="fa-sliders">
          Mode expert avec les paramètres de configuration avancés
        </SegmentedControl.Segment>
      </SegmentedControl>
    </div>
  ),
};

export const ActiveLabelOnlyConstrained: Story = {
  args: { children: null, activeLabelOnly: true, defaultValue: 'week', label: 'Zeitraum' },
  decorators: [
    (Story) => (
      <div style={{ width: 220 }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <SegmentedControl {...args}>
      <SegmentedControl.Segment value="week" icon="fa-calendar-week">
        Ein sehr langer Zeitraum
      </SegmentedControl.Segment>
      <SegmentedControl.Segment value="month" icon="fa-calendar-days">
        Monat
      </SegmentedControl.Segment>
      <SegmentedControl.Segment value="year" icon="fa-calendar">
        Jahr
      </SegmentedControl.Segment>
    </SegmentedControl>
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('radio', { name: 'Ein sehr langer Zeitraum' });
    const label = button.querySelector<HTMLElement>('.chayns-segmented-control__segment-label');
    if (!label) throw new Error('Segment label is missing.');
    await waitFor(async () => await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth));
    button.focus();
    await waitFor(
      async () =>
        await expect(document.body.querySelector('.chayns-tooltip--open')).toHaveTextContent(
          'Ein sehr langer Zeitraum',
        ),
    );
    const root = canvasElement.querySelector<HTMLElement>('.chayns-segmented-control');
    const control = canvasElement.querySelector<HTMLElement>('.chayns-segmented-control__segments');
    if (!root?.parentElement || !control) throw new Error('SegmentedControl is missing.');
    root.parentElement.style.width = '80px';
    await waitFor(
      async () => await expect(control.scrollWidth).toBeGreaterThan(control.clientWidth),
    );
    await expect(getComputedStyle(control).overflowX).toBe('auto');
  },
};

export const Counts: Story = {
  decorators: [
    (Story) => (
      <div style={{ overflowX: 'auto' }}>
        <Story />
      </div>
    ),
  ],
  args: { label: 'Nutzer', defaultValue: 'all', children: null },
  render: () => (
    <SegmentedControl label="Nutzer" defaultValue="all">
      <SegmentedControl.Segment value="all" count="12">
        Alle
      </SegmentedControl.Segment>
      <SegmentedControl.Segment value="registered" count="12">
        Registriert
      </SegmentedControl.Segment>
      <SegmentedControl.Segment value="other" count="0">
        Nicht registriert
      </SegmentedControl.Segment>
    </SegmentedControl>
  ),
};
