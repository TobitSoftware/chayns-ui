import { TabsList } from './docs/TabsList.js';
import { TabsTab } from './docs/TabsTab.js';
import { TabsPanel } from './docs/TabsPanel.js';
import { TabsAdd } from './docs/TabsAdd.js';
import waitForTabPanels from './utils/waitForTabPanels.js';
import checkTabPanelExit from './utils/checkTabPanelExit.js';
import EditableTabs from './examples/EditableTabs.js';
import editableSource from './examples/EditableTabs.tsx?raw';
import usage from '../../../docs/03-components/tabs/tabs-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { useState } from 'react';
import type { CSSProperties } from 'react';

import { Tabs } from '../src/components/tabs/Tabs.js';
import { TabsAppearances } from '../src/components/tabs/Tabs.types.js';

const meta = {
  title: 'Layout/Tabs',
  component: Tabs,
  subcomponents: {
    'Tabs.List': TabsList as never,
    'Tabs.Tab': TabsTab as never,
    'Tabs.Panel': TabsPanel as never,
    'Tabs.Add': TabsAdd as never,
  },
  tags: ['autodocs'],
  decorators: [
    (Story, context) => (
      <div
        className={`chayns-storybook-example-tabs${context.args.appearance === TabsAppearances.Underline ? ' chayns-storybook-example-tabs--underline' : ''}`}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    a11y: { test: 'error' },
    docs: { description: { component: usage } },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WorkspaceTabs: Story = {
  args: { children: null, defaultValue: 'inbox' },
  parameters: { docs: { source: { type: 'code', code: editableSource } } },
  render: EditableTabs,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const calendar = canvas.getByRole('tab', { name: 'Calendar' });
    await userEvent.click(calendar);
    await checkTabPanelExit(canvasElement);
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Your calendar');
    await waitForTabPanels(canvasElement);
  },
};

export const Underline: Story = {
  ...WorkspaceTabs,
  args: { ...WorkspaceTabs.args, appearance: TabsAppearances.Underline },
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: (args) => (
    <Tabs {...args}>
      <Tabs.List
        scrollLeftLabel="Scroll left"
        scrollRightLabel="Scroll right"
        aria-label="Arbeitsbereiche"
      >
        <Tabs.Tab value="inbox">Inbox</Tabs.Tab>
        <Tabs.Tab value="calendar">Calendar</Tabs.Tab>
        <Tabs.Tab value="tasks">Tasks</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="inbox">Meetings and conversations</Tabs.Panel>
      <Tabs.Panel value="calendar">Your calendar</Tabs.Panel>
      <Tabs.Panel value="tasks">Tasks and notes</Tabs.Panel>
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const calendar = canvas.getByRole('tab', { name: 'Calendar' });
    await expect(canvas.queryByRole('button', { name: 'Add tab' })).toBeNull();
    await expect(canvasElement.querySelector('[data-tabs-remove]')).toBeNull();
    await userEvent.click(calendar);
    await checkTabPanelExit(canvasElement);
    await userEvent.keyboard('{Delete}{Backspace}');
    await expect(calendar).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Your calendar');
    await waitForTabPanels(canvasElement);
  },
};

export const UnderlineWithEnlargedText: Story = {
  args: { ...Underline.args },
  render: (args) => (
    <div style={{ zoom: 1.5, maxInlineSize: 320, '--fs-body': '2rem' } as CSSProperties}>
      <Tabs {...args}>
        <Tabs.List
          scrollLeftLabel="Scroll left"
          scrollRightLabel="Scroll right"
          aria-label="Ansichten"
        >
          <Tabs.Tab value="inbox">Posteingang</Tabs.Tab>
          <Tabs.Tab value="calendar">Kalender</Tabs.Tab>
          <Tabs.Tab value="tasks">Offene Aufgaben</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="inbox">Nachrichten</Tabs.Panel>
        <Tabs.Panel value="calendar">Termine</Tabs.Panel>
        <Tabs.Panel value="tasks">Aufgabenliste</Tabs.Panel>
      </Tabs>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('tablist');
    const indicator = list.querySelector('.chayns-tabs__indicator');
    if (!indicator) throw new Error('Tabs underline is missing.');

    const checkUnderline = () =>
      waitFor(async () => {
        const selected = canvas.getByRole('tab', { selected: true });
        const bounds = selected.getBoundingClientRect();
        const line = indicator.getBoundingClientRect();
        const extension =
          -parseFloat(getComputedStyle(selected, '::after').insetInlineStart) *
          (selected.currentCSSZoom ?? 1);
        await expect(Math.abs(line.left - (bounds.left - extension))).toBeLessThan(1);
        await expect(Math.abs(line.right - (bounds.right + extension))).toBeLessThan(1);
        await expect(indicator).toBeVisible();
      });

    await checkUnderline();
    await userEvent.click(canvas.getByRole('tab', { name: 'Posteingang' }));
    await userEvent.keyboard('{End}');
    await expect(canvas.getByRole('tab', { name: 'Offene Aufgaben' })).toHaveFocus();
    await checkUnderline();
    await waitForTabPanels(canvasElement);
  },
};

export const UnderlineEditable: Story = {
  ...WorkspaceTabs,
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: editableSource.replace('TabsAppearances.Attached', 'TabsAppearances.Underline'),
      },
    },
  },
  args: { ...WorkspaceTabs.args, appearance: TabsAppearances.Underline },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const inbox = canvas.getByRole('tab', { name: 'Inbox' });
    const calendar = canvas.getByRole('tab', { name: 'Calendar' });
    await expect(inbox.querySelector('[data-tabs-remove]')).toBeNull();
    await userEvent.click(calendar);
    await userEvent.click(inbox);
    await userEvent.keyboard('{Delete}');
    await expect(inbox).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(canvas.getByRole('tab', { name: 'Calendar' }));
    await userEvent.keyboard('{Delete}');
    await expect(canvas.queryByRole('tab', { name: 'Calendar' })).toBeNull();
    await expect(inbox).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(canvas.getByRole('button', { name: 'Add tab' }));
    await userEvent.click(canvas.getByRole('tab', { name: 'New view 1' }));
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Content of new view 1');
    await waitForTabPanels(canvasElement);
  },
};

export const AutomaticSelection: Story = {
  ...Underline,
  args: { children: null },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('tab', { name: 'Inbox' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await userEvent.click(canvas.getByRole('tab', { name: 'Calendar' }));
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('tab', { name: 'Tasks' })).toHaveFocus();
    await waitForTabPanels(canvasElement);
  },
};

export const AttachedWithIcons: Story = {
  args: { children: null, appearance: TabsAppearances.Attached, defaultValue: 'inbox' },
  parameters: { docs: { source: { type: 'dynamic' } } },
  render: (args) => (
    <Tabs {...args}>
      <Tabs.List
        scrollLeftLabel="Scroll left"
        scrollRightLabel="Scroll right"
        aria-label="Arbeitsbereiche"
      >
        <Tabs.Tab value="inbox" icon="fa-inbox">
          <span className="chayns-tabs__label">Inbox</span>
        </Tabs.Tab>
        <Tabs.Tab value="calendar" icon="fa-calendar">
          <span className="chayns-tabs__label">Calendar</span>
        </Tabs.Tab>
        <Tabs.Tab value="tasks" icon="fa-list-check" disabled>
          <span className="chayns-tabs__label">Tasks</span>
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="inbox">Meetings and conversations</Tabs.Panel>
      <Tabs.Panel value="calendar">Your calendar</Tabs.Panel>
      <Tabs.Panel value="tasks">Tasks and notes</Tabs.Panel>
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const calendar = canvas.getByRole('tab', { name: 'Calendar' });
    const tasks = canvas.getByRole('tab', { name: 'Tasks' });
    const regular = calendar.querySelector(
      '.chayns-icon__weight:not(.chayns-icon__weight--active)',
    );
    const solid = calendar.querySelector('.chayns-icon__weight--active');

    await expect(regular).toBeVisible();
    await expect(solid).not.toBeVisible();
    await userEvent.click(calendar);
    await expect(calendar).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Your calendar');
    await expect(regular).toBeVisible();
    await expect(solid).not.toBeVisible();

    await expect(tasks).toBeDisabled();
    await expect(tasks.querySelector('.chayns-icon__weight--active')).not.toBeVisible();
    await expect(
      tasks.querySelector('.chayns-icon__weight:not(.chayns-icon__weight--active)'),
    ).toBeVisible();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('tab', { name: 'Inbox' })).toHaveFocus();
    await waitForTabPanels(canvasElement);
  },
};

export const UnderlineWithIcons: Story = {
  ...AttachedWithIcons,
  args: { ...AttachedWithIcons.args, appearance: TabsAppearances.Underline },
};

export const ScrollableWithoutScrollbar: Story = {
  args: { children: null },
  render: () => (
    <>
      {[TabsAppearances.Attached, TabsAppearances.Underline].map((appearance) => (
        <div
          key={appearance}
          style={{
            width: 200,
            background:
              appearance === TabsAppearances.Underline ? 'var(--surface)' : 'var(--accent)',
          }}
        >
          <Tabs appearance={appearance} defaultValue="one">
            <Tabs.List
              scrollLeftLabel="Scroll left"
              scrollRightLabel="Scroll right"
              aria-label={appearance}
            >
              {['one', 'two', 'three', 'four', 'five'].map((value) => (
                <Tabs.Tab key={value} value={value}>
                  {`Tab ${value}`}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            <Tabs.Add aria-label="Add tab">+</Tabs.Add>
            {['one', 'two', 'three', 'four', 'five'].map((value) => (
              <Tabs.Panel key={value} value={value}>
                {`Content ${value}`}
              </Tabs.Panel>
            ))}
          </Tabs>
        </div>
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const appearance of [TabsAppearances.Attached, TabsAppearances.Underline]) {
      const list = canvas.getByRole('tablist', { name: appearance });
      await expect(getComputedStyle(list).overflowX).toBe('auto');
      await expect(getComputedStyle(list).scrollbarWidth).toBe('none');
      await expect(getComputedStyle(list, '::-webkit-scrollbar').display).toBe('none');
      await expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
      const shell = list.parentElement;
      if (!shell) throw new Error('Tabs list shell is missing.');
      const controls = within(shell);
      await waitFor(
        async () =>
          await expect(controls.getByRole('button', { name: 'Scroll right' })).toBeVisible(),
      );
      const add = within(shell.parentElement!).getByRole('button', { name: 'Add tab' });
      const rightBounds = controls
        .getByRole('button', { name: 'Scroll right' })
        .getBoundingClientRect();
      const viewport = list.getBoundingClientRect();
      await expect(rightBounds.left).toBeLessThan(viewport.right);
      await expect(Math.abs(rightBounds.right - viewport.right)).toBeLessThan(1);
      await expect(getComputedStyle(list).maskImage).toContain('linear-gradient');
      await expect(rightBounds.right).toBeLessThanOrEqual(add.getBoundingClientRect().left + 1);
      await expect(controls.queryByRole('button', { name: 'Scroll left' })).toBeNull();
      await expect(
        Math.abs(list.getBoundingClientRect().left - shell.getBoundingClientRect().left),
      ).toBeLessThan(1);
      await userEvent.click(controls.getByRole('button', { name: 'Scroll right' }));
      await waitFor(async () => await expect(list.scrollLeft).toBeGreaterThan(0));
      await waitFor(
        async () =>
          await expect(controls.getByRole('button', { name: 'Scroll left' })).toBeVisible(),
      );
      const leftBounds = controls
        .getByRole('button', { name: 'Scroll left' })
        .getBoundingClientRect();
      await expect(Math.abs(leftBounds.left - viewport.left)).toBeLessThan(1);
      await expect(list.getBoundingClientRect().left).toBe(viewport.left);
      await expect(list.getBoundingClientRect().width).toBe(viewport.width);
      await expect(within(list).getByRole('tab', { name: 'Tab one' })).toHaveAttribute(
        'aria-selected',
        'true',
      );
      const first = within(list).getByRole('tab', { name: 'Tab one' });
      await userEvent.click(controls.getByRole('button', { name: 'Scroll left' }));
      await waitFor(
        async () =>
          await expect(controls.getByRole('button', { name: 'Scroll right' })).toHaveFocus(),
      );
      await expect(first.getBoundingClientRect().left).toBeGreaterThanOrEqual(
        list.getBoundingClientRect().left +
          (appearance === TabsAppearances.Underline
            ? parseFloat(getComputedStyle(list).paddingLeft)
            : 0) -
          1,
      );
      list.scrollLeft = list.scrollWidth;
      await expect(list.scrollLeft).toBeGreaterThan(0);
      await waitFor(
        async () =>
          await expect(controls.queryByRole('button', { name: 'Scroll right' })).toBeNull(),
      );
      await expect(
        Math.abs(list.getBoundingClientRect().right - add.getBoundingClientRect().left),
      ).toBeLessThan(1);
      await expect(controls.getByRole('button', { name: 'Scroll left' })).toBeVisible();
      await expect(list.getBoundingClientRect().left).toBe(viewport.left);
      await expect(list.getBoundingClientRect().width).toBe(viewport.width);
      first.focus();
      await userEvent.keyboard('{ArrowRight}');
      const second = within(list).getByRole('tab', { name: 'Tab two' });
      await expect(second).toHaveFocus();
      await waitFor(async () => {
        const bounds = second.getBoundingClientRect();
        await expect(bounds.left).toBeGreaterThanOrEqual(leftBounds.right - 1);
        await expect(bounds.right).toBeLessThanOrEqual(rightBounds.left + 1);
      });
      await userEvent.keyboard('{End}');
      await expect(within(list).getByRole('tab', { name: 'Tab five' })).toHaveFocus();
      await expect(
        getComputedStyle(within(shell.parentElement!).getByRole('tabpanel')).borderTopLeftRadius,
      ).toBe('0px');
      list.scrollLeft = 5;
      // The left button is still visible from the end position. Only the returning right
      // button shows that the new position has been measured.
      await controls.findByRole('button', { name: 'Scroll right' });
      await expect(controls.getByRole('button', { name: 'Scroll left' })).toBeVisible();
      await userEvent.click(controls.getByRole('button', { name: 'Scroll left' }));
      await waitFor(
        async () =>
          await expect(controls.getByRole('button', { name: 'Scroll right' })).toHaveFocus(),
      );
      await expect(list.scrollLeft).toBeLessThan(1);
      await expect(within(list).getByRole('tab', { name: 'Tab five' })).toHaveAttribute(
        'aria-selected',
        'true',
      );
      await userEvent.click(first);
      list.scrollLeft = list.scrollWidth - list.clientWidth - 40;
      // Wait until the observer has measured the new offset.
      await controls.findByRole('button', { name: 'Scroll left' });
      await waitFor(
        async () =>
          await expect(controls.getByRole('button', { name: 'Scroll right' })).toBeVisible(),
      );
      await userEvent.click(controls.getByRole('button', { name: 'Scroll right' }));
      await waitFor(
        async () =>
          await expect(controls.getByRole('button', { name: 'Scroll left' })).toHaveFocus(),
      );
      await waitFor(
        async () =>
          await expect(controls.queryByRole('button', { name: 'Scroll right' })).toBeNull(),
      );
      await expect(
        within(list).getByRole('tab', { name: 'Tab five' }).getBoundingClientRect().right,
      ).toBeLessThanOrEqual(list.getBoundingClientRect().right + 1);
      await expect(first).toHaveAttribute('aria-selected', 'true');
      await waitForTabPanels(canvasElement);
    }
  },
};

export const ScrollableOversizedTab: Story = {
  args: { children: null },
  render: () => (
    <div data-testid="sizing" style={{ width: 240, background: 'var(--accent)' }}>
      <Tabs defaultValue="one">
        <Tabs.List
          aria-label="Oversized"
          scrollLeftLabel="Scroll left"
          scrollRightLabel="Scroll right"
        >
          <Tabs.Tab value="one" style={{ boxSizing: 'border-box', width: 600 }}>
            Wide tab
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">Content</Tabs.Panel>
      </Tabs>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sizing = canvas.getByTestId('sizing');
    const list = canvas.getByRole('tablist', { name: 'Oversized' });
    const controls = within(list.parentElement!);
    const right = await controls.findByRole('button', { name: 'Scroll right' });
    const tab = within(list).getByRole('tab', { name: 'Wide tab' });
    list.scrollLeft = 10;
    const before = tab.getBoundingClientRect().left;
    await controls.findByRole('button', { name: 'Scroll left' });
    await expect(Math.abs(tab.getBoundingClientRect().left - before)).toBeLessThan(1);
    list.scrollLeft = 0;
    await waitFor(
      async () => await expect(controls.queryByRole('button', { name: 'Scroll left' })).toBeNull(),
    );
    await userEvent.click(right);
    await waitFor(async () => await expect(list.scrollLeft).toBeGreaterThan(1));
    const first = list.scrollLeft;
    await userEvent.click(right);
    await waitFor(async () => await expect(list.scrollLeft).toBeGreaterThan(first + 1));
    sizing.style.width = '800px';
    await waitFor(
      async () => await expect(controls.queryByRole('button', { name: 'Scroll right' })).toBeNull(),
    );
    await expect(controls.queryByRole('button', { name: 'Scroll left' })).toBeNull();
    await expect(getComputedStyle(list).maskImage).toBe('none');
    sizing.style.width = '60px';
    await waitFor(async () => await expect(list.clientWidth).toBeLessThan(64));
    await expect(controls.queryByRole('button', { name: 'Scroll right' })).toBeNull();
    await expect(controls.queryByRole('button', { name: 'Scroll left' })).toBeNull();
  },
};

export const ScrollableSmallOverflow: Story = {
  args: { children: null },
  render: () => (
    <div style={{ width: 200, background: 'var(--accent)' }}>
      <Tabs defaultValue="one">
        <Tabs.List
          aria-label="Small overflow"
          scrollLeftLabel="Scroll left"
          scrollRightLabel="Scroll right"
        >
          <Tabs.Tab value="one" style={{ boxSizing: 'border-box', width: 205 }}>
            Wide tab
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">Content</Tabs.Panel>
      </Tabs>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('tablist');
    const shell = list.parentElement!;
    const controls = within(shell);
    await userEvent.click(await controls.findByRole('button', { name: 'Scroll right' }));
    await waitFor(
      async () => await expect(controls.queryByRole('button', { name: 'Scroll right' })).toBeNull(),
    );
    await expect(controls.getByRole('button', { name: 'Scroll left' })).toHaveFocus();
    await expect(
      Math.abs(list.getBoundingClientRect().right - shell.getBoundingClientRect().right),
    ).toBeLessThan(1);
    await userEvent.click(controls.getByRole('button', { name: 'Scroll left' }));
    await waitFor(
      async () => await expect(controls.queryByRole('button', { name: 'Scroll left' })).toBeNull(),
    );
    await expect(controls.getByRole('button', { name: 'Scroll right' })).toHaveFocus();
    await expect(
      Math.abs(list.getBoundingClientRect().left - shell.getBoundingClientRect().left),
    ).toBeLessThan(1);
  },
};

function ReorderExample({ appearance }: { appearance: TabsAppearances }) {
  const [values, setValues] = useState(['Inbox', 'Calendar', 'Tasks', 'Notes', 'Archive']);
  return (
    <div style={{ maxWidth: 350 }}>
      <p
        style={{
          color: appearance === TabsAppearances.Attached ? 'var(--on-accent)' : 'var(--text)',
        }}
      >
        Reihenfolge: Kontextmenü öffnen oder Alt + Umschalt + Pfeiltasten verwenden.
      </p>
      <Tabs
        appearance={appearance}
        defaultValue="Inbox"
        reorderLabels={{
          menu: 'Tab verschieben',
          moveLeft: 'Nach links verschieben',
          moveRight: 'Nach rechts verschieben',
          instructions:
            'Zum Verschieben Alt und Umschalt mit einer Pfeiltaste drücken oder das Kontextmenü öffnen.',
          announcement: (value, index, total) => `${value}, Position ${index + 1} von ${total}`,
        }}
        onReorderError={(error) => console.error(error)}
        onReorder={(value, index) => {
          setValues((current) => {
            const next = current.filter((entry) => entry !== value);
            next.splice(index, 0, value);
            return next;
          });
          return Promise.resolve(true);
        }}
      >
        <Tabs.List
          scrollLeftLabel="Scroll left"
          scrollRightLabel="Scroll right"
          aria-label="Arbeitsbereiche"
        >
          {values.map((value) => (
            <Tabs.Tab key={value} value={value}>
              {value}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {values.map((value) => (
          <Tabs.Panel key={value} value={value}>
            {value}
          </Tabs.Panel>
        ))}
      </Tabs>
    </div>
  );
}

export const Reorderable: Story = {
  args: { children: null },
  render: () => <ReorderExample appearance={TabsAppearances.Attached} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const inbox = canvas.getByRole('tab', { name: 'Inbox' });
    inbox.focus();
    await userEvent.keyboard('{Alt>}{Shift>}{ArrowRight}{/Shift}{/Alt}');
    await expect(canvas.getByText('Inbox, Position 2 von 5')).toBeInTheDocument();
    await expect(inbox).toHaveFocus();
    await expect(inbox).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Shift>}{F10}{/Shift}');
    const body = within(document.body);
    await userEvent.click(body.getByRole('menuitem', { name: 'Nach rechts verschieben' }));
    await expect(canvas.getByText('Inbox, Position 3 von 5')).toBeInTheDocument();
  },
};

export const UnderlineReorderable: Story = {
  ...Reorderable,
  args: { children: null, appearance: TabsAppearances.Underline },
  render: () => <ReorderExample appearance={TabsAppearances.Underline} />,
};
