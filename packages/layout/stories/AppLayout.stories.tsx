import NavigationLogoExample from './examples/NavigationLogo.js';
import { AppLayoutHeader } from './docs/AppLayoutHeader.js';
import { AppLayoutLogo } from './docs/AppLayoutLogo.js';
import { AppLayoutNavigation } from './docs/AppLayoutNavigation.js';
import { AppLayoutNavigationItem } from './docs/AppLayoutNavigationItem.js';
import { AppLayoutContent } from './docs/AppLayoutContent.js';
import { AppLayoutFooter } from './docs/AppLayoutFooter.js';
import { AppLayoutFooterItem } from './docs/AppLayoutFooterItem.js';
import { AppLayoutCollapseToggle } from './docs/AppLayoutCollapseToggle.js';
import usage from '../../../docs/03-components/app-layout/app-layout-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { Avatar, Badge, BUTTON_VARIANTS, SplitButton } from '@chayns-ui/core';

import { AppLayout } from '../src/components/app-layout/AppLayout.js';
import { AppLayoutAppearances } from '../src/components/app-layout/AppLayout.types.js';

const logo =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="132" height="32" viewBox="0 0 132 32"%3E%3Crect width="132" height="32" rx="8" fill="%230f6d7e"/%3E%3Ctext x="12" y="22" fill="white" font-family="Arial" font-size="16" font-weight="700"%3ETobit.one%3C/text%3E%3C/svg%3E';

const meta = {
  title: 'Layout/AppLayout',
  component: AppLayout,
  subcomponents: {
    'AppLayout.Header': AppLayoutHeader as never,
    'AppLayout.Logo': AppLayoutLogo as never,
    'AppLayout.Navigation': AppLayoutNavigation as never,
    'AppLayout.Navigation.Item': AppLayoutNavigationItem as never,
    'AppLayout.Content': AppLayoutContent as never,
    'AppLayout.Footer': AppLayoutFooter as never,
    'AppLayout.Footer.Item': AppLayoutFooterItem as never,
    'AppLayout.CollapseToggle': AppLayoutCollapseToggle as never,
  },
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
  },
} satisfies Meta<typeof AppLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

async function checkSplitButtonMotion(
  root: HTMLElement,
  primary: HTMLElement,
  expectedStart: number,
  expectedEnd: number,
) {
  const sidebarAnimation = root.getAnimations()[0];
  const buttonAnimation = primary.getAnimations().find((animation) => {
    const effect = animation.effect;
    return (
      effect instanceof KeyframeEffect && effect.getKeyframes().some((frame) => frame.inlineSize)
    );
  });
  await expect(sidebarAnimation).toBeDefined();
  await expect(buttonAnimation).toBeDefined();
  const sidebarEffect = sidebarAnimation!.effect as KeyframeEffect;
  const buttonEffect = buttonAnimation!.effect as KeyframeEffect;
  const sidebarFrames = sidebarEffect.getKeyframes();
  const buttonFrames = buttonEffect.getKeyframes();
  const startColumn = Number.parseFloat(String(sidebarFrames[0]!.gridTemplateColumns));
  const endColumn = Number.parseFloat(String(sidebarFrames.at(-1)!.gridTemplateColumns));
  const startWidth = Number.parseFloat(String(buttonFrames[0]!.inlineSize));
  const endWidth = Number.parseFloat(String(buttonFrames.at(-1)!.inlineSize));
  await expect(Math.abs(startWidth - expectedStart)).toBeLessThan(1);
  await expect(Math.abs(endWidth - expectedEnd)).toBeLessThan(1);
  const duration = Number(sidebarEffect.getTiming().duration);
  await expect(buttonEffect.getTiming().duration).toBe(duration);
  await expect(buttonEffect.getTiming().easing).toBe(sidebarEffect.getTiming().easing);
  sidebarAnimation!.pause();
  buttonAnimation!.pause();
  for (const fraction of [0, 0.2, 0.5, 0.8, 1]) {
    sidebarAnimation!.currentTime = duration * fraction;
    buttonAnimation!.currentTime = duration * fraction;
    const column = Number.parseFloat(getComputedStyle(root).gridTemplateColumns);
    const progress = (column - startColumn) / (endColumn - startColumn);
    const expectedWidth = startWidth + progress * (endWidth - startWidth);
    await expect(Math.abs(primary.getBoundingClientRect().width - expectedWidth)).toBeLessThan(1);
  }
  sidebarAnimation!.finish();
  buttonAnimation!.finish();
}

export const NavigationSplitButton: Story = {
  args: { children: null },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <AppLayout {...args}>
      <AppLayout.Header>
        <AppLayout.Logo src={logo} />
      </AppLayout.Header>
      <AppLayout.Navigation
        aria-label="Application navigation"
        splitButton={
          <SplitButton
            icon="fa-plus"
            items={[{ icon: 'fa-clock', text: 'Schedule', onClick: fn() }]}
            variant="primary"
          >
            Create
          </SplitButton>
        }
      >
        <AppLayout.Navigation.Item icon="fa-inbox" label="Inbox" />
      </AppLayout.Navigation>
      <AppLayout.Footer>
        <AppLayout.CollapseToggle
          collapseLabel="Collapse navigation"
          expandLabel="Expand navigation"
        />
      </AppLayout.Footer>
      <AppLayout.Content>Workspace</AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const navigation = canvas.getByRole('navigation', { name: 'Application navigation' });
    const [primary, trigger] = within(navigation).getAllByRole('button', { name: 'Create' });
    const split = primary!.parentElement!;
    const icon = primary!.querySelector<HTMLElement>('.chayns-icon')!;
    const expectedBackground = document.createElement('span');
    expectedBackground.style.background = 'color-mix(in srgb, var(--on-accent) 12%, transparent)';
    navigation.appendChild(expectedBackground);
    const background = getComputedStyle(expectedBackground).backgroundColor;
    expectedBackground.remove();
    await expect(getComputedStyle(primary!).backgroundColor).toBe(background);
    await expect(getComputedStyle(trigger!).backgroundColor).toBe(background);
    const item = within(navigation).getByRole('button', { name: 'Inbox' });
    const itemHeight = item.getBoundingClientRect().height;
    await expect(Math.abs(primary!.getBoundingClientRect().height - itemHeight)).toBeLessThan(1);
    await expect(Math.abs(trigger!.getBoundingClientRect().height - itemHeight)).toBeLessThan(1);
    const expandedWidth = primary!.getBoundingClientRect().width;
    const iconOffset = icon.getBoundingClientRect().left - primary!.getBoundingClientRect().left;
    await expect(navigation.firstElementChild).toContainElement(split);
    await expect(
      Math.abs(split.getBoundingClientRect().width - navigation.clientWidth),
    ).toBeLessThan(1);
    await userEvent.click(trigger!);
    await expect(within(document.body).getByRole('menuitem', { name: 'Schedule' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Collapse navigation' }));
    await expect(within(document.body).queryByRole('menu')).not.toBeInTheDocument();
    await expect(within(navigation).getAllByRole('button', { name: 'Create' })).toHaveLength(1);
    await expect(primary!.getBoundingClientRect().width).toBeLessThanOrEqual(expandedWidth + 1);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      await checkSplitButtonMotion(
        canvasElement.querySelector('.chayns-app-layout')!,
        primary!,
        expandedWidth,
        itemHeight,
      );
      await expect(getComputedStyle(primary!).borderTopLeftRadius).toBe('999px');
      await expect(getComputedStyle(primary!).borderTopRightRadius).toBe('999px');
      await expect(Math.abs(primary!.getBoundingClientRect().height - itemHeight)).toBeLessThan(1);
      await expect(
        Math.abs(
          icon.getBoundingClientRect().left - primary!.getBoundingClientRect().left - iconOffset,
        ),
      ).toBeLessThan(1);
    }
    await waitFor(async () => {
      const bounds = primary!.getBoundingClientRect();
      await expect(Math.abs(bounds.width - bounds.height)).toBeLessThan(1);
      await expect(Math.abs(bounds.height - itemHeight)).toBeLessThan(1);
      await expect(
        Math.abs(icon.getBoundingClientRect().left - bounds.left - iconOffset),
      ).toBeLessThan(1);
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Expand navigation' }));
    await expect(within(navigation).getAllByRole('button', { name: 'Create' })).toHaveLength(2);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      await checkSplitButtonMotion(
        canvasElement.querySelector('.chayns-app-layout')!,
        primary!,
        itemHeight,
        expandedWidth,
      );
      await expect(
        Math.abs(
          icon.getBoundingClientRect().left - primary!.getBoundingClientRect().left - iconOffset,
        ),
      ).toBeLessThan(1);

      const root = canvasElement.querySelector<HTMLElement>('.chayns-app-layout')!;
      await userEvent.click(canvas.getByRole('button', { name: 'Collapse navigation' }));
      const sidebarAnimation = root.getAnimations()[0]!;
      const buttonAnimation = primary!.getAnimations()[0]!;
      sidebarAnimation.pause();
      buttonAnimation.pause();
      sidebarAnimation.currentTime = Number(sidebarAnimation.effect!.getTiming().duration) / 2;
      buttonAnimation.currentTime = Number(buttonAnimation.effect!.getTiming().duration) / 2;
      const interruptedColumn = Number.parseFloat(getComputedStyle(root).gridTemplateColumns);
      const interruptedWidth = primary!.getBoundingClientRect().width;
      await userEvent.click(canvas.getByRole('button', { name: 'Expand navigation' }));
      const nextSidebarEffect = root.getAnimations()[0]!.effect as KeyframeEffect;
      const nextButtonEffect = primary!.getAnimations()[0]!.effect as KeyframeEffect;
      await expect(
        Math.abs(
          Number.parseFloat(String(nextSidebarEffect.getKeyframes()[0]!.gridTemplateColumns)) -
            interruptedColumn,
        ),
      ).toBeLessThan(1);
      await expect(
        Math.abs(
          Number.parseFloat(String(nextButtonEffect.getKeyframes()[0]!.inlineSize)) -
            interruptedWidth,
        ),
      ).toBeLessThan(1);
      await checkSplitButtonMotion(root, primary!, interruptedWidth, expandedWidth);
    }
  },
};

export const NavigationSplitButtonHover: Story = {
  args: { children: null },
  render: () => (
    <div className="chayns-storybook-example-layout">
      <AppLayout>
        {BUTTON_VARIANTS.filter((variant) => variant !== 'ghost').map((variant) => (
          <AppLayout.Navigation
            aria-label={variant}
            key={variant}
            splitButton={
              <SplitButton
                icon="fa-plus"
                items={[{ icon: 'fa-clock', text: 'Schedule', onClick: fn() }]}
                variant={variant}
              >
                Create
              </SplitButton>
            }
          />
        ))}
        <AppLayout.Content>Workspace</AppLayout.Content>
      </AppLayout>
    </div>
  ),
};

export const NavigationSplitButtonDensity: Story = {
  args: { children: null },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <AppLayout>
      <AppLayout.Navigation
        aria-label="Application navigation"
        splitButton={
          <SplitButton icon="fa-plus" items={[]} variant="primary">
            Create a new localized application item
          </SplitButton>
        }
      >
        <AppLayout.Navigation.Item icon="fa-inbox" label="Inbox" />
      </AppLayout.Navigation>
      <AppLayout.CollapseToggle
        collapseLabel="Collapse navigation"
        expandLabel="Expand navigation"
      />
      <AppLayout.Content>Workspace</AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    const root = document.documentElement;
    const densityClasses = ['theme-density-s', 'theme-density-m', 'theme-density-l'];
    const original = densityClasses.filter((name) => root.classList.contains(name));
    const canvas = within(canvasElement);
    const navigation = canvas.getByRole('navigation', { name: 'Application navigation' });
    const item = within(navigation).getByRole('button', { name: 'Inbox' });
    try {
      for (const density of densityClasses) {
        root.classList.remove(...densityClasses);
        root.classList.add(density);
        const [primary, trigger] = within(navigation).getAllByRole('button', {
          name: 'Create a new localized application item',
        });
        const label = primary!.querySelector<HTMLElement>('.chayns-split-button__label')!;
        const itemHeight = item.getBoundingClientRect().height;
        await expect(Math.abs(primary!.getBoundingClientRect().height - itemHeight)).toBeLessThan(
          1,
        );
        await expect(Math.abs(trigger!.getBoundingClientRect().height - itemHeight)).toBeLessThan(
          1,
        );
        await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
        await userEvent.click(canvas.getByRole('button', { name: 'Collapse navigation' }));
        const animations = canvasElement.querySelector('.chayns-app-layout')!.getAnimations();
        animations.forEach((animation) => animation.finish());
        const bounds = primary!.getBoundingClientRect();
        await expect(Math.abs(bounds.height - itemHeight)).toBeLessThan(1);
        await expect(Math.abs(bounds.width - itemHeight)).toBeLessThan(1);
        await userEvent.click(canvas.getByRole('button', { name: 'Expand navigation' }));
        canvasElement
          .querySelector('.chayns-app-layout')!
          .getAnimations()
          .forEach((animation) => animation.finish());
      }
    } finally {
      root.classList.remove(...densityClasses);
      root.classList.add(...original);
    }
  },
};

export const MailWorkspace: Story = {
  args: { children: null },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <AppLayout {...args}>
      <AppLayout.Header>
        <AppLayout.Logo src={logo} />
        <div>Arbeitsbereich</div>
      </AppLayout.Header>
      <AppLayout.Navigation aria-label="Application navigation">
        <AppLayout.Navigation.Item icon="fa-inbox" label="Inbox">
          <AppLayout.Navigation.Item icon="fa-folder" label="Read" />
          <AppLayout.Navigation.Item icon="fa-star" label="Favorites" />
        </AppLayout.Navigation.Item>
        <AppLayout.Navigation.Item icon="fa-paper-plane" label="Outbox" />
        <AppLayout.Navigation.Item icon="fa-calendar" isActive label="Calendar" />
        <AppLayout.Navigation.Item icon="fa-address-book" label="Contacts" />
      </AppLayout.Navigation>
      <AppLayout.Footer>
        <button aria-label="Settings" type="button">
          Settings
        </button>
        <button aria-label="Help" type="button">
          Help
        </button>
        <AppLayout.CollapseToggle
          collapseLabel="Collapse navigation"
          expandLabel="Expand navigation"
        />
      </AppLayout.Footer>
      <AppLayout.Content>
        <div style={{ blockSize: '100%', padding: 'var(--sp-6)' }}>
          <h1 style={{ marginBlockStart: 0 }}>Meetings am Donnerstag</h1>
          <p>Der Inhalt liegt rechts neben der Navigation und unterhalb des Bodywork-Headers.</p>
        </div>
      </AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const disclosure = canvas.getByRole('button', { name: 'Inbox', expanded: false });

    await userEvent.click(disclosure);
    await expect(canvas.getByRole('button', { name: 'Read' })).toBeInTheDocument();
  },
};

export const FooterNavigation: Story = {
  args: { children: null },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <AppLayout {...args}>
      <AppLayout.Header>
        <AppLayout.Logo src={logo} />
      </AppLayout.Header>
      <AppLayout.Navigation aria-label="Application navigation">
        <AppLayout.Navigation.Item icon="fa-inbox" label="Inbox" />
        <AppLayout.Navigation.Item icon="fa-calendar" isActive label="Calendar" />
        <AppLayout.Navigation.Item icon="fa-address-book" label="Contacts" />
      </AppLayout.Navigation>
      <AppLayout.Footer>
        <AppLayout.Footer.Item icon="fa-gear" label="Settings" href="#settings" />
        <AppLayout.Footer.Item icon="fa-circle-question" label="Help" href="#help" />
        <AppLayout.CollapseToggle
          collapseLabel="Collapse navigation"
          expandLabel="Expand navigation"
        />
      </AppLayout.Footer>
      <AppLayout.Content>
        <div
          style={{
            blockSize: '100%',
            padding: 'var(--sp-6)',
            backgroundColor: 'var(--page)',
            color: 'var(--text)',
          }}
        >
          <h1 style={{ marginBlockStart: 0 }}>Footer navigation items</h1>
          <p>Toggle the navigation to see footer actions move from inline to stacked layout.</p>
        </div>
      </AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sidebar = canvasElement.querySelector<HTMLElement>('.chayns-app-layout__sidebar');
    const divider = canvasElement.querySelector<HTMLElement>('.chayns-app-layout__footer-divider');
    if (!sidebar || !divider) throw new Error('Footer divider or sidebar is missing.');
    const expectFullWidthDivider = async () => {
      await waitFor(async () => {
        const sidebarRect = sidebar.getBoundingClientRect();
        const dividerRect = divider.getBoundingClientRect();
        await expect(Math.abs(sidebarRect.left - dividerRect.left)).toBeLessThan(1);
        await expect(Math.abs(sidebarRect.right - dividerRect.right)).toBeLessThan(1);
      });
    };
    const settings = canvas.getByRole('link', { name: 'Settings' });
    await expect(settings).toHaveAttribute('title', 'Settings');
    await expectFullWidthDivider();
    const toggle = canvas.getByRole('button', { name: 'Collapse navigation', expanded: true });
    await userEvent.click(toggle);
    await expect(
      canvas.getByRole('button', { name: 'Expand navigation', expanded: false }),
    ).toBeInTheDocument();
    await expectFullWidthDivider();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Expand navigation', expanded: false }),
    );
    await expect(
      canvas.getByRole('button', { name: 'Collapse navigation', expanded: true }),
    ).toBeInTheDocument();
    await expectFullWidthDivider();
  },
};

export const NavigationBadges: Story = {
  args: { children: null },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <AppLayout {...args}>
      <AppLayout.Header>
        <AppLayout.Logo src={logo} />
      </AppLayout.Header>
      <AppLayout.Navigation aria-label="Application navigation">
        <AppLayout.Navigation.Item
          badge={
            <Badge size="md" tone="danger">
              2
            </Badge>
          }
          icon="fa-inbox"
          label="Inbox"
        >
          <AppLayout.Navigation.Item
            badge={<Badge tone="warning">2</Badge>}
            icon="fa-envelope"
            label="Unread"
          />
        </AppLayout.Navigation.Item>
        <AppLayout.Navigation.Item
          badge={<Badge tone="success">New</Badge>}
          icon="fa-calendar"
          label="Calendar"
        />
        <AppLayout.Navigation.Item
          badge={<Badge tone="warning">123456789</Badge>}
          href="#reports"
          label="Reports"
        />
        <AppLayout.Navigation.Item badge={<Badge>2</Badge>} label="Projects" />
        <AppLayout.Navigation.Item icon="fa-calendar" label="Without badge" />
        <AppLayout.Navigation.Item label="Without icon" />
      </AppLayout.Navigation>
      <AppLayout.CollapseToggle
        collapseLabel="Collapse navigation"
        expandLabel="Expand navigation"
      />
      <AppLayout.Content>Navigation badges remain associated with their items.</AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const action = canvas.getByRole('button', { name: 'Inbox 2' });
    const badge = action.querySelector<HTMLElement>('.chayns-app-layout__badge .chayns-badge');
    const navigation = canvas.getByRole('navigation', { name: 'Application navigation' });
    if (!badge) throw new Error('Navigation badge is missing.');
    await expect(badge).toHaveClass('chayns-badge--md');
    await expect(badge).toHaveClass('chayns-badge--hover-disabled');
    const scale = Number(getComputedStyle(document.documentElement).getPropertyValue('--sf'));
    const unit = 18 * scale;
    const reports = canvas.getByRole('link', { name: 'Reports 123456789' });
    const labelOffset = (element: HTMLElement) => {
      const label = element.querySelector<HTMLElement>('.chayns-app-layout__label');
      if (!label) throw new Error('Navigation label is missing.');
      return label.getBoundingClientRect().left - element.getBoundingClientRect().left;
    };
    const iconLabelOffset = labelOffset(action);
    const plainLabelOffset = labelOffset(reports);
    await expect(
      Math.abs(
        iconLabelOffset - labelOffset(canvas.getByRole('button', { name: 'Without badge' })),
      ),
    ).toBeLessThan(1);
    await expect(
      Math.abs(
        plainLabelOffset - labelOffset(canvas.getByRole('button', { name: 'Without icon' })),
      ),
    ).toBeLessThan(1);
    const expandedBadgeRect = badge.getBoundingClientRect();
    await expect(Math.abs(expandedBadgeRect.width - unit)).toBeLessThan(1);
    await expect(Math.abs(expandedBadgeRect.height - unit)).toBeLessThan(1);
    const calendar = canvas.getByRole('button', { name: 'Calendar New' });
    const calendarBadge = calendar.querySelector<HTMLElement>('.chayns-badge');
    if (!calendarBadge) throw new Error('Calendar badge is missing.');
    await expect(calendarBadge.getBoundingClientRect().width).toBeGreaterThan(unit);
    const projectsBadge = canvas
      .getByRole('button', { name: 'Projects 2' })
      .querySelector<HTMLElement>('.chayns-badge');
    if (!projectsBadge) throw new Error('Projects badge is missing.');
    const reportsBadge = reports.querySelector<HTMLElement>('.chayns-badge');
    if (!reportsBadge) throw new Error('Reports badge is missing.');
    await userEvent.hover(badge);
    await expect(getComputedStyle(badge).filter).toBe('none');
    const layout = action.closest<HTMLElement>('.chayns-app-layout');
    if (!layout) throw new Error('AppLayout is missing.');
    const expectStraightPaths = async (toggle: HTMLElement, collapsing: boolean) => {
      const positions: { x: number; y: number }[][] = [[], [], [], []];
      let sampling = true;
      const sampleBadges = () => {
        [badge, calendarBadge, projectsBadge, reportsBadge].forEach((item, index) => {
          const rect = item.getBoundingClientRect();
          positions[index]?.push({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
        });
        if (sampling) requestAnimationFrame(sampleBadges);
      };
      sampleBadges();
      // Read the fade when it is created. A slow machine can finish it before the click resolves.
      const fadeCreated = new Promise<EffectTiming>((resolve) => {
        const handleRun = (event: TransitionEvent) => {
          const label = event.target as HTMLElement;
          if (
            event.propertyName !== 'opacity' ||
            !action.contains(label) ||
            !label.matches('.chayns-app-layout__label')
          )
            return;
          const fade = label
            .getAnimations()
            .find(
              (animation) =>
                animation instanceof CSSTransition && animation.transitionProperty === 'opacity',
            );
          if (!fade?.effect) return;
          layout.removeEventListener('transitionrun', handleRun);
          resolve(fade.effect.getTiming());
        };
        layout.addEventListener('transitionrun', handleRun);
      });
      await userEvent.click(toggle);
      const fadeTiming = await fadeCreated;
      const micro = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--dur-micro'),
      );
      await expect(fadeTiming.delay).toBe(collapsing ? micro : 0);
      await expect(fadeTiming.duration).toBe(micro);
      await Promise.all(
        layout.getAnimations({ subtree: true }).map((animation) => animation.finished),
      );
      sampling = false;
      sampleBadges();
      for (const path of positions) {
        const first = path[0];
        const last = path[path.length - 1];
        if (!first || !last) throw new Error('Badge positions are missing.');
        const dx = last.x - first.x;
        const dy = last.y - first.y;
        const distance = Math.hypot(dx, dy);
        const maximumDeviation = Math.max(
          ...path.map((point) =>
            distance ? Math.abs(dx * (point.y - first.y) - dy * (point.x - first.x)) / distance : 0,
          ),
        );
        await expect(maximumDeviation).toBeLessThan(2);
      }
    };
    await expectStraightPaths(canvas.getByRole('button', { name: 'Collapse navigation' }), true);
    await expect(badge).toHaveClass('chayns-badge--md');
    await expect(Math.abs(labelOffset(action) - iconLabelOffset)).toBeLessThan(1);
    await expect(Math.abs(labelOffset(reports) - plainLabelOffset)).toBeLessThan(1);
    await waitFor(async () => {
      const badgeRect = badge.getBoundingClientRect();
      const actionRect = action.getBoundingClientRect();
      const navigationRect = navigation.getBoundingClientRect();
      const overlap = 3 * scale;
      await expect(Math.abs(badgeRect.right - actionRect.right - overlap)).toBeLessThan(1);
      await expect(Math.abs(badgeRect.top - actionRect.top)).toBeLessThan(1);
      await expect(Math.abs(badgeRect.width - unit)).toBeLessThan(1);
      await expect(Math.abs(badgeRect.height - unit)).toBeLessThan(1);
      await expect(badgeRect.left).toBeGreaterThanOrEqual(navigationRect.left);
      await expect(badgeRect.right).toBeLessThanOrEqual(navigationRect.right);
      await expect(badgeRect.top).toBeGreaterThanOrEqual(actionRect.top);
      await expect(badgeRect.top).toBeLessThan(actionRect.top + actionRect.height / 2);
    });
    const reportsRect = reports.getBoundingClientRect();
    const reportsBadgeRect = reportsBadge.getBoundingClientRect();
    await expect(reportsBadgeRect.left).toBeGreaterThanOrEqual(reportsRect.left);
    await expect(reportsBadgeRect.right).toBeLessThanOrEqual(
      navigation.getBoundingClientRect().right,
    );
    await expect(reportsBadgeRect.top).toBeGreaterThanOrEqual(reportsRect.top);
    await expect(reportsBadgeRect.top).toBeLessThan(reportsRect.top + reportsRect.height / 2);
    await expectStraightPaths(canvas.getByRole('button', { name: 'Expand navigation' }), false);
    await expect(badge).toHaveClass('chayns-badge--md');
    await expect(Math.abs(labelOffset(action) - iconLabelOffset)).toBeLessThan(1);
    await expect(Math.abs(labelOffset(reports) - plainLabelOffset)).toBeLessThan(1);
  },
};

export const Collapsed: Story = {
  args: { children: null, defaultCollapsed: true },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <AppLayout {...args}>
      <AppLayout.Header>
        <AppLayout.Logo src={logo} />
      </AppLayout.Header>
      <AppLayout.Navigation aria-label="Application navigation">
        <AppLayout.Navigation.Item icon="fa-calendar" isActive label="Calendar" />
      </AppLayout.Navigation>
      <AppLayout.Footer>
        <AppLayout.CollapseToggle
          collapseLabel="Collapse navigation"
          expandLabel="Expand navigation"
        />
      </AppLayout.Footer>
      <AppLayout.Content>Workspace</AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: 'Expand navigation' }),
    ).toBeInTheDocument();
  },
};

export const NestedNavigation: Story = {
  args: { children: null },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <AppLayout {...args}>
      <AppLayout.Header>
        <AppLayout.Logo src={logo} />
      </AppLayout.Header>
      <AppLayout.Navigation aria-label="Application navigation">
        <AppLayout.Navigation.Item badge={<Badge>5</Badge>} icon="fa-inbox" label="Inbox">
          <AppLayout.Navigation.Item icon="fa-folder" label="Customers" />
          <AppLayout.Navigation.Item badge={<Badge>3</Badge>} icon="fa-folder" label="Internal">
            <AppLayout.Navigation.Item
              badge={<Badge>1</Badge>}
              href="#budget"
              icon="fa-folder"
              isActive
              label="Budget"
            />
            <AppLayout.Navigation.Item icon="fa-folder" label="Appointments" />
          </AppLayout.Navigation.Item>
          <AppLayout.Navigation.Item icon="fa-folder" label="Invoices and payment reminders" />
        </AppLayout.Navigation.Item>
        <AppLayout.Navigation.Item icon="fa-paper-plane" label="Outbox" />
        <AppLayout.Navigation.Item icon="fa-calendar" label="Calendar" />
      </AppLayout.Navigation>
      <AppLayout.Footer>
        <AppLayout.CollapseToggle
          collapseLabel="Collapse navigation"
          expandLabel="Expand navigation"
        />
      </AppLayout.Footer>
      <AppLayout.Content>Workspace</AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const action = canvas.getByRole('button', { name: 'Inbox 5' });
    const row = action.parentElement!;
    const activeRows = () =>
      [...canvasElement.querySelectorAll('.chayns-app-layout__row--active')].filter(
        (element) => !element.closest('[inert]'),
      );
    const disclosure = canvas.getByRole('button', { name: 'Inbox', expanded: false });
    const label = action.querySelector('.chayns-app-layout__label')!.getBoundingClientRect();
    const badge = action.querySelector('.chayns-badge')!.getBoundingClientRect();
    const toggle = disclosure.getBoundingClientRect();

    // The action fills the row, the disclosure follows its label and the badge stays at the end.
    await expect(
      Math.abs(action.getBoundingClientRect().width - row.getBoundingClientRect().width),
    ).toBeLessThan(1);
    await expect(toggle.left - label.right).toBeGreaterThanOrEqual(0);
    await expect(toggle.left - label.right).toBeLessThan(8);
    await expect(badge.left).toBeGreaterThan(toggle.right);

    // Only the deepest visible entry on the active path carries the surface.
    await expect(activeRows()).toEqual([row]);
    await userEvent.click(disclosure);
    const internal = canvas.getByRole('button', { name: 'Internal 3' });
    await expect(activeRows()).toEqual([internal.parentElement]);
    await userEvent.click(canvas.getByRole('button', { name: 'Internal', expanded: false }));
    const budget = canvas.getByRole('link', { name: 'Budget 1' });
    await expect(activeRows()).toEqual([budget.parentElement]);
    await expect(action).toHaveAttribute('aria-current', 'true');

    await expect(
      Math.abs(budget.getBoundingClientRect().height - action.getBoundingClientRect().height),
    ).toBeLessThan(1);

    // Every level keeps the same distance between its surface and its icon.
    const iconInset = (element: HTMLElement) =>
      element.querySelector('.chayns-app-layout__icon')!.getBoundingClientRect().left -
      element.parentElement!.getBoundingClientRect().left;
    const customers = canvas.getByRole('button', { name: 'Customers' });
    for (const item of [customers, internal, budget])
      await expect(Math.abs(iconInset(item) - iconInset(action))).toBeLessThan(1);

    // Ancestors show the Solid icon, as they do on hover.
    for (const ancestor of [action, internal]) {
      const icon = ancestor.querySelector('.chayns-app-layout__icon')!;
      await expect(icon.querySelector('.chayns-icon__weight--active')).toBeVisible();
      await expect(
        icon.querySelector('.chayns-icon__weight:not(.chayns-icon__weight--active)'),
      ).not.toBeVisible();
    }

    await userEvent.click(canvas.getByRole('button', { name: 'Collapse navigation' }));
    await expect(canvas.queryByRole('button', { name: 'Inbox' })).not.toBeInTheDocument();
    await expect(activeRows()).toEqual([row]);
    await userEvent.click(canvas.getByRole('button', { name: 'Expand navigation' }));
    await expect(activeRows()).toEqual([budget.parentElement]);
  },
};

export const SurfaceAppearance: Story = {
  args: { appearance: AppLayoutAppearances.Surface, children: null },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <AppLayout {...args}>
      <AppLayout.Header>
        <AppLayout.Logo src={logo} />
      </AppLayout.Header>
      <AppLayout.Navigation
        aria-label="Application navigation"
        splitButton={
          <SplitButton
            icon="fa-plus"
            items={[{ icon: 'fa-clock', text: 'Schedule', onClick: fn() }]}
            variant="primary"
          >
            Create
          </SplitButton>
        }
      >
        <AppLayout.Navigation.Item href="#home" icon="fa-house" isActive label="Home" />
        <AppLayout.Navigation.Item
          badge={<Badge tone="accent">5</Badge>}
          icon="fa-inbox"
          label="Inbox"
        >
          <AppLayout.Navigation.Item icon="fa-folder" label="Archive" />
        </AppLayout.Navigation.Item>
        <AppLayout.Navigation.Item icon="fa-calendar" label="Calendar" />
      </AppLayout.Navigation>
      <AppLayout.Footer>
        <AppLayout.Footer.Item icon="fa-gear" label="Settings" />
        <AppLayout.Footer.Item href="#help" icon="fa-circle-question" label="Help" />
        <AppLayout.CollapseToggle
          collapseLabel="Collapse navigation"
          expandLabel="Expand navigation"
        />
      </AppLayout.Footer>
      <AppLayout.Content>
        <div className="chayns-storybook-example-layout-content">Workspace</div>
      </AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.querySelector<HTMLElement>('.chayns-app-layout')!;
    const expectColor = async (
      element: Element,
      property: 'backgroundColor' | 'color',
      token: string,
    ) => {
      const probe = document.createElement('span');
      probe.style[property] = `var(${token})`;
      root.appendChild(probe);
      const expected = getComputedStyle(probe)[property];
      probe.remove();
      await expect(getComputedStyle(element)[property]).toBe(expected);
    };
    const home = canvas.getByRole('link', { name: 'Home' });
    const calendar = canvas.getByRole('button', { name: 'Calendar' });

    await expectColor(root, 'backgroundColor', '--surface');
    await expectColor(calendar, 'color', '--text-3');
    await expectColor(canvas.getByRole('link', { name: 'Help' }), 'color', '--text-3');
    await expectColor(home.parentElement!, 'backgroundColor', '--tint');
    await expectColor(
      home,
      'color',
      document.documentElement.classList.contains('theme-dark') ? '--text' : '--accent',
    );
    await expect(home.querySelector('.chayns-icon__weight--active')).toBeVisible();
    await expect(home.offsetHeight).toBe(calendar.offsetHeight);
    await expect(calendar.querySelector('.chayns-icon__weight--active')).not.toBeVisible();
    for (const button of canvas.getAllByRole('button', { name: 'Create' })) {
      await expectColor(button, 'backgroundColor', '--accent');
    }
    await expectColor(canvas.getByRole('main'), 'backgroundColor', '--page');
  },
};

export const FooterAvatar: Story = {
  args: { appearance: AppLayoutAppearances.Surface, children: null },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <AppLayout {...args}>
      <AppLayout.Header>
        <AppLayout.Logo src={logo} />
      </AppLayout.Header>
      <AppLayout.Navigation aria-label="Application navigation">
        <AppLayout.Navigation.Item icon="fa-house" isActive label="Home" />
        <AppLayout.Navigation.Item icon="fa-inbox" label="Inbox" />
      </AppLayout.Navigation>
      <AppLayout.Footer>
        <AppLayout.Footer.Item avatar={<Avatar name="Alex Morgan" />} label="Profile" />
        <AppLayout.Footer.Item icon="fa-gear" label="Settings" />
        <AppLayout.Footer.Item icon="fa-circle-question" label="Help" />
        <AppLayout.CollapseToggle
          collapseLabel="Collapse navigation"
          expandLabel="Expand navigation"
        />
      </AppLayout.Footer>
      <AppLayout.Content>
        <div className="chayns-storybook-example-layout-content">Workspace</div>
      </AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const profile = canvas.getByRole('button', { name: 'Profile' });
    const settings = canvas.getByRole('button', { name: 'Settings' });
    const help = canvas.getByRole('button', { name: 'Help' });
    const rect = (element: Element) => element.getBoundingClientRect();
    const motion = (element: Element) =>
      element
        .closest('[data-footer-motion-key]')!
        .getAnimations()
        .find(({ effect }) =>
          (effect as KeyframeEffect).getKeyframes()[0]?.transform?.toString().includes('translate'),
        );

    const avatarLeft = rect(profile.querySelector('.chayns-avatar')!).left;
    const checkMotion = async () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const avatarMotion = motion(profile);
      const itemMotion = motion(settings);
      await expect(avatarMotion).toBeDefined();
      await expect(itemMotion).toBeDefined();
      await expect(avatarMotion!.effect!.getTiming()).toEqual(itemMotion!.effect!.getTiming());
      // The leading avatar keeps its horizontal position while the sidebar changes width.
      const avatar = profile.querySelector('.chayns-avatar')!;
      while (avatarMotion!.playState === 'running') {
        await expect(Math.abs(rect(avatar).left - avatarLeft)).toBeLessThan(1);
        await new Promise((resolve) => requestAnimationFrame(resolve));
      }
      await Promise.all([avatarMotion!.finished, itemMotion!.finished]);
    };

    const toggle = canvas.getByRole('button', { name: 'Collapse navigation' });
    await expect(rect(profile).right).toBeLessThanOrEqual(rect(settings).left);
    await expect(rect(help).right).toBeLessThanOrEqual(rect(toggle).left);
    await userEvent.click(toggle);
    await checkMotion();
    await expect(profile).toBeVisible();
    await expect(rect(profile).bottom).toBeLessThanOrEqual(rect(settings).top);
    await expect(Math.abs(rect(profile).left - rect(settings).left)).toBeLessThan(1);
    const avatar = rect(profile.querySelector('.chayns-avatar')!);
    const item = rect(profile);
    await expect(
      Math.abs(avatar.left + avatar.width / 2 - (item.left + item.width / 2)),
    ).toBeLessThan(1);
    await userEvent.click(canvas.getByRole('button', { name: 'Expand navigation' }));
    await checkMotion();
    await expect(rect(profile).right).toBeLessThanOrEqual(rect(settings).left);
  },
};

export const WithoutHeader: Story = {
  args: { appearance: AppLayoutAppearances.Surface, children: null },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <AppLayout {...args}>
      <AppLayout.Navigation aria-label="Application navigation">
        <AppLayout.Navigation.Item icon="fa-house" isActive label="Home" />
        <AppLayout.Navigation.Item icon="fa-inbox" label="Inbox" />
      </AppLayout.Navigation>
      <AppLayout.Footer>
        <AppLayout.Footer.Item icon="fa-gear" label="Settings" />
        <AppLayout.CollapseToggle
          collapseLabel="Collapse navigation"
          expandLabel="Expand navigation"
        />
      </AppLayout.Footer>
      <AppLayout.Content>
        <div className="chayns-storybook-example-layout-content">Workspace</div>
      </AppLayout.Content>
    </AppLayout>
  ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.chayns-app-layout')!;
    const content = within(canvasElement).getByRole('main');
    const sidebar = root.querySelector('.chayns-app-layout__sidebar')!;
    const top = (element: Element) => element.getBoundingClientRect().top;
    await expect(Math.abs(top(content) - top(root))).toBeLessThan(1);
    await expect(Math.abs(top(sidebar) - top(root))).toBeLessThan(1);
    await expect(getComputedStyle(content).borderStartStartRadius).toBe('0px');
  },
};

export const NavigationLogo: Story = {
  args: { appearance: AppLayoutAppearances.Surface, children: null },
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-layout">
        <Story />
      </div>
    ),
  ],
  render: ({ appearance }) => <NavigationLogoExample {...(appearance ? { appearance } : {})} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const navigation = canvas.getByRole('navigation', { name: 'Application navigation' });
    const logoElement = navigation.querySelector<HTMLImageElement>('.chayns-app-layout__logo')!;
    const root = canvasElement.querySelector('.chayns-app-layout')!;
    const rect = (element: Element) => element.getBoundingClientRect();
    await waitFor(() => expect(rect(logoElement).height).toBeGreaterThan(0));
    const { left, top, height } = rect(logoElement);
    const homeTop = rect(canvas.getByRole('button', { name: 'Home' })).top;
    await expect(rect(logoElement).bottom).toBeLessThanOrEqual(homeTop);

    await userEvent.click(canvas.getByRole('button', { name: 'Collapse navigation' }));
    await Promise.all(root.getAnimations().map(({ finished }) => finished));
    // The application swaps the image; the logo and the items keep their position.
    await waitFor(() =>
      expect(Math.abs(rect(logoElement).width - rect(logoElement).height)).toBeLessThan(1),
    );
    await expect(Math.abs(rect(logoElement).left - left)).toBeLessThan(1);
    await expect(Math.abs(rect(logoElement).top - top)).toBeLessThan(1);
    await expect(Math.abs(rect(logoElement).height - height)).toBeLessThan(1);
    await expect(
      Math.abs(rect(canvas.getByRole('button', { name: 'Home' })).top - homeTop),
    ).toBeLessThan(1);
    await userEvent.click(canvas.getByRole('button', { name: 'Expand navigation' }));
  },
};
