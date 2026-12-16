import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { it, expect, vi } from 'vitest';
import ThemeScope from '../src/components/theme-scope/ThemeScope.js';
import ContextMenu from '../src/components/context-menu/ContextMenu.js';
import Popup from '../src/components/popup/Popup.js';
it('isolates nearest targets, preserves an open menu across theme changes and cleans up', async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLDivElement>(),
    wrapper = createRef<HTMLDivElement>();
  const app = (dark: boolean) => (
    <ThemeScope colorMode="light">
      <Popup defaultOpen>
        <Popup.Trigger>More</Popup.Trigger>
        <Popup.Content>Outer</Popup.Content>
      </Popup>
      <ThemeScope
        ref={wrapper}
        className="app"
        colorMode={dark ? 'dark' : 'light'}
        themeColors={{ '--theme-accent-light': dark ? 'red' : 'blue' }}
      >
        <ContextMenu
          aria-label="Actions"
          items={[{ id: 'one', icon: 'fa-user', text: 'Person', onClick: vi.fn() }]}
          contentProps={{ className: 'test-menu', ref, lang: 'de' }}
        />
      </ThemeScope>
    </ThemeScope>
  );
  const view = render(app(false));
  expect(wrapper.current).not.toContainElement(screen.getByText('Outer'));
  await user.click(screen.getByRole('button', { name: 'Actions' }));
  const node = ref.current;
  expect(wrapper.current).toContainElement(node);
  expect(node).toHaveClass('test-menu', 'chayns-context-menu');
  expect(node).toHaveAttribute('lang', 'de');
  view.rerender(app(true));
  expect(wrapper.current).toHaveClass('theme-dark', 'app');
  expect(wrapper.current?.className).not.toContain('theme-density-');
  expect(wrapper.current?.style.getPropertyValue('--theme-accent-light')).toBe('red');
  expect(ref.current).toBe(node);
  expect(screen.getByRole('menuitem')).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(screen.getByRole('button', { name: 'Actions' })).toHaveFocus();
  await user.keyboard('{Enter}');
  view.unmount();
  expect(node).not.toBeInTheDocument();
});
