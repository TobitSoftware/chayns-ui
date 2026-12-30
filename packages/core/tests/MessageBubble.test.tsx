import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import MessageBubble from '../src/components/message-bubble/MessageBubble.js';
import {
  MESSAGE_BUBBLE_REACTION_EMOJIS,
  MessageBubbleReactionEmojis,
} from '../src/components/message-bubble/MessageBubble.types.js';
import { timeContrast, timeOpacity } from '../src/components/message-bubble/time-contrast.js';

const base = { id: 'message', type: 'other', locale: 'de-DE', content: 'Hallo' } as const;
const action = { id: 'reply', icon: 'fa-reply', title: 'Antworten', onClick: vi.fn() } as const;
const reactionEmojiLabels = {
  [MessageBubbleReactionEmojis.ThumbsUp]: 'Daumen hoch',
  [MessageBubbleReactionEmojis.ThumbsDown]: 'Daumen runter',
  [MessageBubbleReactionEmojis.Laugh]: 'Lachen',
  [MessageBubbleReactionEmojis.SweatSmile]: 'Schwitzendes Lächeln',
  [MessageBubbleReactionEmojis.Heart]: 'Herz',
};
const reactionControls = {
  addReactionLabel: 'Reaktion hinzufügen',
  reactionEmojiLabels,
  reactionPickerLabel: 'Reaktion auswählen',
  onReactionChange: vi.fn(),
};

describe('MessageBubble', () => {
  it('exposes only the confirmed reaction emojis', () => {
    expect(MESSAGE_BUBBLE_REACTION_EMOJIS).toEqual([
      MessageBubbleReactionEmojis.ThumbsUp,
      MessageBubbleReactionEmojis.ThumbsDown,
      MessageBubbleReactionEmojis.Laugh,
      MessageBubbleReactionEmojis.SweatSmile,
      MessageBubbleReactionEmojis.Heart,
    ]);
  });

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
    fireEvent.pointerLeave(root);
    expect(order).toEqual(['enter', 'true', 'leave']);
    fireEvent.focus(root);
    expect(order).toEqual(['enter', 'true', 'leave']);
  });

  it('reveals actions only while the pointer is over the visible bubble', () => {
    render(
      <MessageBubble
        {...base}
        aria-label="Nachricht"
        hoverActions={[action]}
        onPointerEnter={(event) => event.preventDefault()}
        onPointerLeave={(event) => event.preventDefault()}
      />,
    );
    const root = screen.getByLabelText('Nachricht');
    const surface = root.querySelector('.chayns-message-bubble__surface')!;
    fireEvent.pointerEnter(root);
    expect(root).not.toHaveAttribute('data-hovered');
    fireEvent.pointerEnter(surface);
    expect(root).toHaveAttribute('data-hovered');
    fireEvent.pointerLeave(surface);
    expect(root).not.toHaveAttribute('data-hovered');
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

  it('renders controlled reaction chips and reports badge clicks without changing them', () => {
    const onReactionChange = vi.fn();
    render(
      <MessageBubble
        {...base}
        {...reactionControls}
        onReactionChange={onReactionChange}
        reactions={[
          {
            emoji: MessageBubbleReactionEmojis.ThumbsUp,
            count: 3,
            countLabel: '3',
            ariaLabel: 'Daumen hoch, 3 Reaktionen',
            selected: false,
          },
        ]}
      />,
    );

    const chip = screen.getByRole('button', { name: 'Daumen hoch, 3 Reaktionen' });
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(chip);
    expect(onReactionChange).toHaveBeenCalledWith(MessageBubbleReactionEmojis.ThumbsUp);
    expect(chip).toHaveAttribute('aria-pressed', 'false');
  });

  it('opens the horizontal emoji picker and reports its selection before closing', () => {
    const onReactionChange = vi.fn(() => {
      expect(screen.getByRole('dialog', { name: 'Reaktion auswählen' })).toBeInTheDocument();
    });
    render(
      <MessageBubble
        {...base}
        {...reactionControls}
        onReactionChange={onReactionChange}
        reactions={[]}
      />,
    );

    const trigger = screen.getByRole('button', { name: 'Reaktion hinzufügen' });
    expect(trigger.querySelector('.chayns-icon')).toHaveAttribute('aria-hidden', 'true');
    expect(trigger.querySelector('.chayns-icon i')).toHaveClass('fa-face-smile');
    expect(trigger.querySelector('.chayns-message-bubble__reaction-add-plus')).toHaveTextContent(
      '+',
    );
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('dialog', { name: 'Reaktion auswählen' })).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(6);
    fireEvent.click(screen.getByRole('button', { name: 'Lachen' }));
    expect(onReactionChange).toHaveBeenCalledWith(MessageBubbleReactionEmojis.Laugh);
    expect(screen.queryByRole('dialog', { name: 'Reaktion auswählen' })).not.toBeInTheDocument();
  });

  it('renders own-message reactions as static, selected, non-focusable badges', () => {
    render(
      <MessageBubble
        {...base}
        type="own"
        reactions={[
          {
            emoji: MessageBubbleReactionEmojis.Heart,
            count: 2,
            countLabel: '2',
            ariaLabel: 'Herz, 2 Reaktionen',
            selected: true,
          },
        ]}
      />,
    );

    const reaction = screen.getByRole('img', { name: 'Herz, 2 Reaktionen' });
    expect(reaction).toHaveClass('chayns-message-bubble__reaction-static--selected');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('rejects system reactions and invalid controlled reaction data', () => {
    const reaction = {
      emoji: MessageBubbleReactionEmojis.ThumbsUp,
      count: 1,
      countLabel: '1',
      ariaLabel: 'Daumen hoch, 1 Reaktion',
      selected: true,
    };

    const systemWithReactions = (
      // @ts-expect-error System messages do not support reactions.
      <MessageBubble {...base} type="system" reactions={[reaction]} />
    );
    expect(() => render(systemWithReactions)).toThrow('system messages do not accept reactions');
    expect(() =>
      render(
        <MessageBubble {...base} reactions={[reaction, { ...reaction }]} {...reactionControls} />,
      ),
    ).toThrow('duplicate reaction emoji');
    expect(() =>
      render(
        <MessageBubble
          {...base}
          reactions={[reaction, { ...reaction, emoji: MessageBubbleReactionEmojis.Heart }]}
          {...reactionControls}
        />,
      ),
    ).toThrow('at most one reaction may be selected');
    expect(() =>
      render(
        <MessageBubble {...base} reactions={[{ ...reaction, count: 0 }]} {...reactionControls} />,
      ),
    ).toThrow('reaction counts must be positive integers');
    const reactionsWithoutControls = (
      // @ts-expect-error Other and AI reactions require callback and localized labels.
      <MessageBubble {...base} reactions={[]} />
    );
    expect(() => render(reactionsWithoutControls)).toThrow(
      'require a callback and localized action and picker labels',
    );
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
