import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Avatar, Badge, SplitButton } from '@chayns-ui/core';
import { describe, expect, it, vi } from 'vitest';
import { AppLayout } from '../src/components/app-layout/AppLayout.js';
import { AppLayoutAppearances } from '../src/components/app-layout/AppLayout.types.js';

function Example({
  onCollapsedChange = vi.fn(),
}: {
  onCollapsedChange?: (value: boolean) => void;
}) {
  return (
    <AppLayout onCollapsedChange={onCollapsedChange}>
      <AppLayout.Header>
        <AppLayout.Logo src="/logo.svg" />
      </AppLayout.Header>
      <AppLayout.Navigation aria-label="Hauptnavigation">
        <AppLayout.Navigation.Item label="Posteingang">
          <AppLayout.Navigation.Item label="Gelesen" />
        </AppLayout.Navigation.Item>
        <AppLayout.Navigation.Item href="#calendar" isActive label="Kalender" />
      </AppLayout.Navigation>
      <AppLayout.Footer>
        <button type="button">Einstellungen</button>
        <AppLayout.CollapseToggle collapseLabel="Einklappen" expandLabel="Ausklappen" />
      </AppLayout.Footer>
      <AppLayout.Content>Inhalt</AppLayout.Content>
    </AppLayout>
  );
}
describe('AppLayout', () => {
  it('defaults to the accent appearance and keeps consumer classes with surface', () => {
    const { container, rerender } = render(<AppLayout>Content</AppLayout>);
    expect(container.firstElementChild).toHaveClass('chayns-app-layout--accent');

    rerender(
      <AppLayout appearance={AppLayoutAppearances.Surface} className="custom">
        Content
      </AppLayout>,
    );
    expect(container.firstElementChild).toHaveClass('chayns-app-layout--surface', 'custom');
    expect(container.firstElementChild).not.toHaveClass('chayns-app-layout--accent');
    expect(container.firstElementChild).not.toHaveAttribute('appearance');
  });

  it('places a navigation logo above the split button and outside the item list', () => {
    render(
      <AppLayout>
        <AppLayout.Navigation
          aria-label="Navigation"
          splitButton={
            <SplitButton icon="fa-plus" items={[]} variant="primary">
              Create
            </SplitButton>
          }
        >
          <AppLayout.Navigation.Item label="Inbox" />
          <AppLayout.Logo className="custom" src="/logo.svg" />
        </AppLayout.Navigation>
      </AppLayout>,
    );
    const navigation = screen.getByRole('navigation', { name: 'Navigation' });
    const logo = navigation.querySelector('img')!;
    expect(logo).toHaveClass('chayns-app-layout__logo', 'custom');
    expect(logo).toHaveAttribute('alt', '');
    expect(navigation.firstElementChild).toContainElement(logo);
    expect(logo.closest('ul')).toBeNull();
    expect(navigation.querySelectorAll('ul > li')).toHaveLength(1);
  });

  it('places a controlled split button before navigation items and preserves its primary action', async () => {
    const user = userEvent.setup();
    const primaryClick = vi.fn();
    const alternativeClick = vi.fn();
    const button = (
      <SplitButton
        data-testid="split"
        icon="fa-plus"
        items={[{ icon: 'fa-clock', onClick: alternativeClick, text: 'Later' }]}
        onClick={primaryClick}
        variant="primary"
      >
        Create
      </SplitButton>
    );
    const renderLayout = (collapsed: boolean) => (
      <AppLayout collapsed={collapsed}>
        <AppLayout.Navigation aria-label="Main" splitButton={button}>
          <AppLayout.Navigation.Item label="Inbox" />
        </AppLayout.Navigation>
      </AppLayout>
    );
    const { rerender } = render(renderLayout(false));
    const navigation = screen.getByRole('navigation', { name: 'Main' });
    const split = screen.getByTestId('split');
    expect(navigation.firstElementChild).toContainElement(split);
    const [primary, trigger] = screen.getAllByRole('button', { name: 'Create' });
    await user.click(trigger!);
    expect(screen.getByRole('menuitem', { name: 'Later' })).toHaveFocus();
    rerender(renderLayout(true));
    expect(primary).toHaveFocus();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Create' })).toEqual([primary]);
    await user.click(primary!);
    expect(primaryClick).toHaveBeenCalledOnce();
    rerender(renderLayout(false));
    await user.click(screen.getAllByRole('button', { name: 'Create' })[1]!);
    await user.click(screen.getByRole('menuitem', { name: 'Later' }));
    expect(alternativeClick).toHaveBeenCalledOnce();
  });

  it('requires an icon in the navigation split button slot', () => {
    expect(() =>
      render(
        <AppLayout>
          <AppLayout.Navigation
            splitButton={
              <SplitButton items={[]} variant="primary">
                Create
              </SplitButton>
            }
          />
        </AppLayout>,
      ),
    ).toThrow('AppLayout.Navigation splitButton requires a SplitButton with an icon.');
  });

  it('rejects a ghost navigation split button because its sidebar contrast is insufficient', () => {
    expect(() =>
      render(
        <AppLayout>
          <AppLayout.Navigation
            splitButton={
              <SplitButton icon="fa-plus" items={[]} variant="ghost">
                Create
              </SplitButton>
            }
          />
        </AppLayout>,
      ),
    ).toThrow('AppLayout.Navigation does not support a ghost SplitButton.');
  });

  it('uses the collapse toggle as fallback when the focused split button becomes disabled', async () => {
    const user = userEvent.setup();
    const fallback = vi.fn();
    const firstRef = createRef<HTMLDivElement>();
    const nextRef = createRef<HTMLDivElement>();
    const layout = (
      collapsed: boolean,
      disabled: boolean,
      ref: typeof firstRef,
      showToggle = true,
    ) => (
      <AppLayout collapsed={collapsed} ref={ref}>
        <AppLayout.Navigation
          splitButton={
            <SplitButton
              disabled={disabled}
              icon="fa-plus"
              items={[{ icon: 'fa-clock', text: 'Later', onClick: vi.fn() }]}
              onCollapseFocusFallback={fallback}
              variant="primary"
            >
              Create
            </SplitButton>
          }
        />
        {showToggle ? (
          <AppLayout.CollapseToggle collapseLabel="Collapse" expandLabel="Expand" />
        ) : null}
      </AppLayout>
    );
    const { rerender } = render(layout(false, false, firstRef));
    expect(firstRef.current).toHaveClass('chayns-app-layout');
    await user.click(screen.getAllByRole('button', { name: 'Create' })[1]!);
    expect(screen.getByRole('menuitem', { name: 'Later' })).toHaveFocus();
    rerender(layout(true, true, nextRef));
    expect(fallback).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Expand' })).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Create' })).toBeDisabled();
    expect(firstRef.current).toBeNull();
    expect(nextRef.current).toHaveClass('chayns-app-layout');

    rerender(layout(false, false, nextRef, false));
    await user.click(screen.getAllByRole('button', { name: 'Create' })[1]!);
    rerender(layout(true, true, nextRef, false));
    expect(fallback).toHaveBeenCalledTimes(2);
    expect(document.body).toHaveFocus();
  });

  it('does not animate the sidebar when reduced motion is requested', async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true })),
    );
    try {
      render(<Example />);
      const root = document.querySelector<HTMLElement>('.chayns-app-layout')!;
      const animate = vi.fn();
      Object.defineProperty(root, 'animate', { value: animate });
      await user.click(screen.getByRole('button', { name: 'Einklappen' }));
      expect(animate).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('does not animate the navigation split button when reduced motion is requested', async () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true })),
    );
    try {
      render(
        <AppLayout>
          <AppLayout.Navigation
            splitButton={
              <SplitButton icon="fa-plus" items={[]} variant="primary">
                Create
              </SplitButton>
            }
          />
          <AppLayout.CollapseToggle collapseLabel="Collapse" expandLabel="Expand" />
        </AppLayout>,
      );
      const primary = screen.getAllByRole('button', { name: 'Create' })[0]!;
      const animate = vi.fn();
      Object.defineProperty(primary, 'animate', { value: animate });
      await userEvent.click(screen.getByRole('button', { name: 'Collapse' }));
      expect(animate).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('renders named semantic parts', () => {
    render(<Example />);
    expect(screen.getByRole('navigation', { name: 'Hauptnavigation' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveTextContent('Inhalt');
    expect(document.querySelector('.chayns-app-layout__footer')).toHaveTextContent('Einstellungen');
    expect(screen.getByRole('presentation')).toHaveAttribute('alt', '');
  });
  it('keeps disclosures closed initially and supports collapse', async () => {
    const user = userEvent.setup();
    const onCollapsedChange = vi.fn();
    render(<Example onCollapsedChange={onCollapsedChange} />);
    expect(screen.queryByRole('button', { name: 'Gelesen' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Posteingang', expanded: false }));
    expect(screen.getByRole('button', { name: 'Gelesen' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Einklappen' }));
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
  });
  it('forwards anchor props and refs and names rich-label disclosures', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <AppLayout>
        <AppLayout.Navigation>
          <AppLayout.Navigation.Item
            href="/calendar"
            label="Calendar"
            ref={ref}
            target="_blank"
            rel="noreferrer"
          />
          <AppLayout.Navigation.Item label={<span>Reports</span>}>
            <AppLayout.Navigation.Item label="Monthly" />
          </AppLayout.Navigation.Item>
        </AppLayout.Navigation>
      </AppLayout>,
    );
    expect(screen.getByRole('link', { name: 'Calendar' })).toBe(ref.current);
    expect(ref.current).toHaveAttribute('target', '_blank');
    expect(ref.current).toHaveAttribute('rel', 'noreferrer');
    expect(screen.getByRole('button', { name: 'Reports', expanded: false })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('renders navigation badges without hover and preserves the supplied size prop', async () => {
    const user = userEvent.setup();
    render(
      <AppLayout>
        <AppLayout.Navigation aria-label="Main navigation">
          <AppLayout.Navigation.Item
            badge={<Badge size="md">4</Badge>}
            icon="fa-inbox"
            label="Inbox"
          >
            <AppLayout.Navigation.Item badge={<Badge>2</Badge>} label="Unread" />
          </AppLayout.Navigation.Item>
        </AppLayout.Navigation>
        <AppLayout.CollapseToggle collapseLabel="Collapse" expandLabel="Expand" />
      </AppLayout>,
    );

    const inboxAction = screen.getByRole('button', { name: 'Inbox 4' });
    const badge = inboxAction.querySelector('.chayns-app-layout__badge .chayns-badge');
    expect(badge).toHaveClass('chayns-badge--md', 'chayns-badge--hover-disabled');
    await user.click(screen.getByRole('button', { name: 'Inbox', expanded: false }));
    expect(screen.getByRole('button', { name: 'Unread 2' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Collapse' }));
    expect(inboxAction.querySelector('.chayns-app-layout__badge .chayns-badge')).toHaveClass(
      'chayns-badge--md',
    );
  });

  it('marks only the deepest visible entry of the active path', async () => {
    const user = userEvent.setup();
    const WrappedItem = () => <AppLayout.Navigation.Item href="/budget" isActive label="Budget" />;
    render(
      <AppLayout>
        <AppLayout.Navigation>
          <AppLayout.Navigation.Item label="Inbox">
            <WrappedItem />
          </AppLayout.Navigation.Item>
          <AppLayout.Navigation.Item label="Outbox" />
        </AppLayout.Navigation>
      </AppLayout>,
    );
    const [inbox, disclosure] = screen.getAllByRole('button', { name: 'Inbox' });
    expect(inbox).toHaveAttribute('aria-current', 'true');
    expect(inbox!.parentElement).toHaveClass('chayns-app-layout__row--active');
    expect(screen.getByRole('button', { name: 'Outbox' })).not.toHaveAttribute('aria-current');

    await user.click(disclosure!);
    const budget = screen.getByRole('link', { name: 'Budget' });
    expect(budget).toHaveAttribute('aria-current', 'page');
    expect(budget.parentElement).toHaveClass('chayns-app-layout__row--active');
    expect(inbox).toHaveAttribute('aria-current', 'true');
    expect(inbox!.parentElement).not.toHaveClass('chayns-app-layout__row--active');
  });

  it('offers disclosures only while expanded and restores open branches', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole('button', { name: 'Posteingang', expanded: false }));
    await user.click(screen.getByRole('button', { name: 'Einklappen' }));
    expect(screen.getAllByRole('button', { name: 'Posteingang' })).toHaveLength(1);
    expect(screen.queryByRole('button', { name: 'Gelesen' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ausklappen' }));
    expect(screen.getByRole('button', { name: 'Gelesen' })).toBeInTheDocument();
  });

  it('rejects Navigation.Item outside Navigation', () => {
    expect(() => render(<AppLayout.Navigation.Item label="X" />)).toThrow(
      'AppLayout.Navigation.Item must be rendered within AppLayout.Navigation or AppLayout.Footer.',
    );
  });

  it('renders footer navigation items with icon-only visuals, title labels and isHidden support', () => {
    render(
      <AppLayout>
        <AppLayout.Navigation>
          <AppLayout.Navigation.Item icon="fa-house" label="Home" />
          <AppLayout.Navigation.Item
            href="/calendar"
            icon="fa-calendar"
            label={<span>Calendar</span>}
          />
        </AppLayout.Navigation>
        <AppLayout.Footer>
          <AppLayout.Footer.Item icon="fa-gear" label="Settings" href="/settings" />
          <AppLayout.Footer.Item icon="fa-circle-question" label="Help" isHidden />
          <AppLayout.CollapseToggle collapseLabel="Collapse" expandLabel="Expand" />
        </AppLayout.Footer>
      </AppLayout>,
    );

    const footer = document.querySelector('.chayns-app-layout__footer');
    expect(footer).toContainElement(screen.getByRole('link', { name: 'Settings' }));
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('title', 'Settings');
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveTextContent('Settings');
    expect(
      screen.getByRole('link', { name: 'Settings' }).querySelector('.chayns-app-layout__label'),
    ).toHaveClass('chayns-app-layout__label--hidden');
    expect(screen.queryByRole('button', { name: 'Help' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Calendar' })).toHaveAttribute('title', 'Calendar');
    expect(screen.getByRole('link', { name: 'Calendar' }).querySelector('i')).not.toHaveAttribute(
      'title',
    );
    expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute('title', 'Home');
    expect(
      screen.getByRole('button', { name: 'Home' }).querySelector('.chayns-app-layout__icon'),
    ).not.toHaveAttribute('title');
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('title', 'Settings');
  });

  it('renders an avatar footer item named only by its label in both states', async () => {
    const user = userEvent.setup();
    render(
      <AppLayout>
        <AppLayout.Footer>
          <AppLayout.Footer.Item
            avatar={<Avatar name="Alex Morgan" />}
            href="#profile"
            label="Profile"
          />
          <AppLayout.CollapseToggle collapseLabel="Collapse" expandLabel="Expand" />
        </AppLayout.Footer>
      </AppLayout>,
    );

    const profile = screen.getByRole('link', { name: 'Profile' });
    expect(profile.querySelector('.chayns-avatar--small')).not.toBeNull();
    expect(profile.closest('[data-footer-motion-key]')).not.toBeNull();
    await user.click(screen.getByRole('button', { name: 'Collapse' }));
    expect(screen.getByRole('link', { name: 'Profile' })).toBe(profile);
  });

  it('places Footer content and CollapseToggle in the sidebar footer', async () => {
    const user = userEvent.setup();
    const onCollapsedChange = vi.fn();
    render(<Example onCollapsedChange={onCollapsedChange} />);

    const footer = document.querySelector('.chayns-app-layout__footer');
    expect(footer).not.toBeNull();
    expect(footer).toContainElement(screen.getByRole('button', { name: 'Einstellungen' }));
    expect(
      screen.getByRole('button', { name: 'Einklappen' }).closest('.chayns-app-layout__sidebar'),
    ).not.toBeNull();
    await user.click(screen.getByRole('button', { name: 'Einklappen' }));
    expect(screen.getByRole('button', { name: 'Ausklappen' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ausklappen' }));
    expect(onCollapsedChange).toHaveBeenNthCalledWith(2, false);
    const customFooterChild = document.querySelector('.chayns-app-layout__footer-custom');
    expect(customFooterChild).toContainElement(
      screen.getByRole('button', { name: 'Einstellungen' }),
    );
  });
});
