import waitForTabPanels from './utils/waitForTabPanels.js';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { AppLayout } from '../src/components/app-layout/AppLayout.js';
import { Tabs } from '../src/components/tabs/Tabs.js';

const meta = {
  title: 'Layout/AppLayout + Tabs',
  tags: ['autodocs'],
  parameters: { a11y: { test: 'error' } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Workspace: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <AppLayout>
      <AppLayout.Header>
        <AppLayout.Logo
          alt="Tobit.one"
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='132' height='32'%3E%3Crect width='132' height='32' rx='8' fill='%230f6d7e'/%3E%3C/svg%3E"
        />
      </AppLayout.Header>
      <AppLayout.Navigation aria-label="Application navigation">
        <AppLayout.Navigation.Item icon="fa-inbox" isActive label="Inbox" />
        <AppLayout.Navigation.Item icon="fa-calendar" label="Calendar" />
      </AppLayout.Navigation>
      <AppLayout.CollapseToggle
        collapseLabel="Collapse navigation"
        expandLabel="Expand navigation"
      />
      <AppLayout.Content>
        <Tabs defaultValue="inbox">
          <Tabs.List
            scrollLeftLabel="Scroll left"
            scrollRightLabel="Scroll right"
            aria-label="Workspace tabs"
          >
            <Tabs.Tab value="inbox">
              <span>Inbox</span>
            </Tabs.Tab>
            <Tabs.Tab value="calendar">
              <span>Calendar</span>
            </Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="inbox">Meetings and conversations</Tabs.Panel>
          <Tabs.Panel value="calendar">Your calendar</Tabs.Panel>
        </Tabs>
      </AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const panel = () => canvas.getByRole('tabpanel');
    await waitFor(
      async () => await expect(getComputedStyle(panel()).borderTopLeftRadius).toBe('0px'),
    );
    await userEvent.click(canvas.getByRole('tab', { name: 'Calendar' }));
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Your calendar');
    await waitFor(
      async () =>
        await expect(getComputedStyle(panel()).borderTopLeftRadius).toBe(
          getComputedStyle(canvas.getByRole('tab', { name: 'Inbox' })).borderTopLeftRadius,
        ),
    );
    const root = canvas.getByRole('tablist').closest('.chayns-tabs');
    if (!root) throw new Error('Tabs root is missing.');
    await expect(getComputedStyle(root, '::before').backgroundColor).toBe(
      getComputedStyle(canvas.getByRole('tab', { name: 'Inbox' })).backgroundColor,
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Collapse navigation' }));
    await expect(canvas.getByRole('button', { name: 'Expand navigation' })).toBeInTheDocument();
    await waitForTabPanels(canvasElement);
  },
};

export const WorkspaceScrolled: Story = {
  render: () => (
    <div style={{ width: 360, maxWidth: '100%', height: 240 }}>
      <AppLayout>
        <AppLayout.Content>
          <Tabs defaultValue="one">
            <Tabs.List
              aria-label="Scrollable tabs"
              scrollLeftLabel="Scroll left"
              scrollRightLabel="Scroll right"
            >
              {['one', 'two', 'three', 'four', 'five'].map((value) => (
                <Tabs.Tab key={value} value={value} style={{ minInlineSize: 120 }}>
                  {value}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {['one', 'two', 'three', 'four', 'five'].map((value) => (
              <Tabs.Panel key={value} value={value}>
                {value} content
              </Tabs.Panel>
            ))}
          </Tabs>
        </AppLayout.Content>
      </AppLayout>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('tablist');
    const panel = () => canvas.getByRole('tabpanel');
    const first = canvas.getByRole('tab', { name: 'one' });
    const second = canvas.getByRole('tab', { name: 'two' });
    const radius = getComputedStyle(first).borderTopLeftRadius;
    await waitFor(
      async () => await expect(getComputedStyle(panel()).borderTopLeftRadius).toBe('0px'),
    );
    const overlay = canvas.getByRole('button', { name: 'Scroll right' }).offsetWidth;
    list.scrollLeft = first.offsetWidth - overlay - 20;
    await waitFor(
      async () =>
        await expect(first.getBoundingClientRect().right).toBeGreaterThan(
          list.getBoundingClientRect().left + overlay,
        ),
    );
    await expect(getComputedStyle(panel()).borderTopLeftRadius).toBe('0px');
    list.scrollLeft = first.offsetWidth + 8;
    await waitFor(
      async () => await expect(getComputedStyle(panel()).borderTopLeftRadius).toBe(radius),
    );
    await userEvent.click(second);
    await waitFor(
      async () => await expect(getComputedStyle(panel()).borderTopLeftRadius).toBe('0px'),
    );
    list.scrollLeft = 0;
    await waitFor(
      async () => await expect(getComputedStyle(panel()).borderTopLeftRadius).toBe(radius),
    );
    await userEvent.click(first);
    await waitFor(
      async () => await expect(getComputedStyle(panel()).borderTopLeftRadius).toBe('0px'),
    );
    await waitForTabPanels(canvasElement);
  },
};

export const SurfaceWorkspace: Story = {
  ...Workspace,
  render: () => (
    <AppLayout appearance="surface">
      <AppLayout.Navigation aria-label="Application navigation">
        <AppLayout.Navigation.Item icon="fa-inbox" isActive label="Inbox" />
        <AppLayout.Navigation.Item icon="fa-calendar" label="Calendar" />
      </AppLayout.Navigation>
      <AppLayout.CollapseToggle
        collapseLabel="Collapse navigation"
        expandLabel="Expand navigation"
      />
      <AppLayout.Content>
        <Tabs defaultValue="inbox">
          <Tabs.List
            aria-label="Workspace tabs"
            scrollLeftLabel="Scroll left"
            scrollRightLabel="Scroll right"
          >
            <Tabs.Tab value="inbox">Inbox</Tabs.Tab>
            <Tabs.Tab value="calendar">Calendar</Tabs.Tab>
          </Tabs.List>
          <Tabs.Add aria-label="Add tab" />
          <Tabs.Panel value="inbox">Meetings and conversations</Tabs.Panel>
          <Tabs.Panel value="calendar">Your calendar</Tabs.Panel>
        </Tabs>
      </AppLayout.Content>
    </AppLayout>
  ),
};
