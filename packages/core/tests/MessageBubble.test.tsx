import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import MessageBubble from '../src/components/message-bubble/MessageBubble.js';
import { timeContrast, timeOpacity } from '../src/components/message-bubble/time-contrast.js';

const base = { id: 'message', type: 'other', locale: 'de-DE', content: 'Hallo' } as const;
const action = { id: 'reply', icon: 'fa-reply', title: 'Antworten', onClick: vi.fn() } as const;

describe('MessageBubble', () => {
  it('server-renders native time with locale formatting and no canvas access', () => {
    const time = new Date('2026-12-08T10:05:00Z');
    for (const locale of ['de-DE', 'en-US']) {
      const label = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(
        time,
      );
      const html = renderToString(<MessageBubble {...base} locale={locale} time={time} />);
      expect(html).toContain(`dateTime="${time.toISOString()}"`);
      expect(html).toContain(label);
    }
  });
  it('forwards root props/ref and consumer content without an extra tab stop', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <MessageBubble {...base} ref={ref} data-testid="root" content={<button>Inhalt</button>} />,
    );
    expect(ref.current).toBe(screen.getByTestId('root'));
    expect(ref.current).toHaveAttribute('id', 'message');
    expect(ref.current).not.toHaveAttribute('tabindex');
    expect(screen.getByRole('button', { name: 'Inhalt' })).toBeInTheDocument();
  });

  it('names the focusable root, renders action buttons and runs their callbacks', () => {
    render(<MessageBubble {...base} aria-label="Nachricht" hoverActions={[action]} />);
    expect(screen.getByLabelText('Nachricht')).toHaveAttribute('tabindex', '0');
    fireEvent.click(screen.getByRole('button', { name: 'Antworten' }));
    expect(action.onClick).toHaveBeenCalledOnce();
  });

  it('runs native pointer handlers before cancellable hover callbacks', () => {
    const order: string[] = [];
    render(
      <MessageBubble
        {...base}
        data-testid="root"
        onPointerEnter={() => order.push('enter')}
        onPointerLeave={(event) => {
          order.push('leave');
          event.preventDefault();
        }}
        onHover={(hovered) => order.push(String(hovered))}
      />,
    );
    const root = screen.getByTestId('root');
    fireEvent.pointerEnter(root);
    expect(root).toHaveAttribute('data-hovered');
    fireEvent.pointerLeave(root);
    expect(root).not.toHaveAttribute('data-hovered');
    expect(order).toEqual(['enter', 'true', 'leave']);
    fireEvent.focus(root);
    expect(order).toEqual(['enter', 'true', 'leave']);
  });

  it('uses the existing avatar and supports nameless system messages', () => {
    const view = render(<MessageBubble {...base} userName="Anna" />);
    expect(screen.getByRole('img', { name: 'Anna' })).toBeInTheDocument();
    view.rerender(<MessageBubble {...base} type="system" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('hides the avatar when requested without changing message identity props', () => {
    const { container } = render(
      <MessageBubble {...base} userName="Anna" userImage="/anna.png" showAvatar={false} />,
    );
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('.chayns-message-bubble__row')?.children).toHaveLength(1);
    expect(container.querySelector('.chayns-message-bubble__surface')).toBeInTheDocument();
  });

  it.each([
    { locale: '' },
    { locale: 'zz-ZZ' },
    { locale: 'invalid_locale' },
    { time: new Date(NaN) },
    { hoverActions: [action] },
    { hoverActions: [action, action], 'aria-label': 'Nachricht' },
    { hoverActions: [{ ...action, title: '' }], 'aria-label': 'Nachricht' },
  ])('rejects invalid input %j', (props) => {
    expect(() => render(<MessageBubble {...base} {...props} />)).toThrow();
  });
});

describe('MessageBubble time contrast', () => {
  it.each([
    [
      [25, 25, 25],
      [255, 255, 255],
    ],
    [
      [25, 25, 25],
      [128, 175, 219],
    ],
    [
      [243, 248, 248],
      [0, 0, 0],
    ],
    [
      [243, 248, 248],
      [48, 96, 151],
    ],
  ] as const)('reduces alpha while preserving >=4.5:1 (%j on %j)', (foreground, background) => {
    const opacity = timeOpacity(foreground, background);
    expect(opacity).toBeLessThan(1);
    expect(opacity).toBeGreaterThan(0);
    expect(timeContrast(foreground, background, opacity)).toBeGreaterThanOrEqual(4.5);
    expect(timeContrast(foreground, background, opacity - 0.001)).toBeLessThan(4.55);
  });

  it('rejects a foreground that cannot meet AA at full opacity', () => {
    expect(() => timeOpacity([127, 127, 127], [255, 255, 255])).toThrow('4.5:1');
  });
});
