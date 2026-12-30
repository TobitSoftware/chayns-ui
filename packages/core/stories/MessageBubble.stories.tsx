import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import {
  Button,
  MessageBubble,
  MessageBubbleReactionEmojis,
  MessageBubbleTypes,
  MESSAGE_BUBBLE_TYPES,
} from '@chayns-ui/core';
import type { MessageBubbleReaction, MessageBubbleReactionEmoji } from '@chayns-ui/core';
import { timeContrast } from '../src/components/message-bubble/time-contrast.js';
import usage from '../../../docs/03-components/message-bubble/message-bubble-usage.md?raw';
import HoverActionPopups, { exerciseHoverActionPopups } from './examples/HoverActionPopups.js';

const meta = {
  title: 'Core/MessageBubble',
  component: MessageBubble,
  tags: ['autodocs'],
  args: {
    id: 'message-example',
    type: MessageBubbleTypes.Other,
    locale: 'de-DE',
    time: new Date('2026-12-08T10:05:00Z'),
    content: 'Anna möchte den Termin mit dir abstimmen.',
  },
  parameters: { docs: { description: { component: usage } }, a11y: { test: 'error' } },
} satisfies Meta<typeof MessageBubble>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PopupActions: Story = {
  render: () => <HoverActionPopups owner="message" />,
  play: async ({ canvasElement }) => exerciseHoverActionPopups(canvasElement),
};

export const Other: Story = { args: { userName: 'Anna' } };
export const ShortContent: Story = {
  render: () => (
    <div style={{ width: 320, maxWidth: '100%', display: 'grid', gap: 'var(--sp-4)' }}>
      {(['own', 'other', 'system'] as const).map((type) => (
        <MessageBubble
          key={type}
          id={`short-${type}`}
          locale="en-US"
          time={new Date('2026-12-08T10:05:00Z')}
          {...(type !== 'system' ? { type, userName: 'Anna' } : { type })}
          content="!"
        />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const root of canvasElement.querySelectorAll<HTMLElement>('.chayns-message-bubble')) {
      const surface = root.querySelector<HTMLElement>('.chayns-message-bubble__surface')!;
      const time = root.querySelector('time')!;
      const sizer = root.querySelector<HTMLElement>('.chayns-message-bubble__time-sizer')!;
      const style = getComputedStyle(surface);
      const minimum =
        time.getBoundingClientRect().width +
        Number.parseFloat(style.paddingInlineStart) +
        Number.parseFloat(style.paddingInlineEnd) +
        Number.parseFloat(style.borderInlineStartWidth) +
        Number.parseFloat(style.borderInlineEndWidth);
      await expect(surface.getBoundingClientRect().width).toBeGreaterThanOrEqual(minimum - 1);
      await expect(sizer).toHaveAttribute('aria-hidden', 'true');
      await expect(sizer.getBoundingClientRect().height).toBe(0);
      await expect(
        time.getBoundingClientRect().left - surface.getBoundingClientRect().left,
      ).toBeGreaterThanOrEqual(16);
      root.style.width = '200px';
      try {
        const row = root.querySelector<HTMLElement>('.chayns-message-bubble__row')!;
        await expect(row.getBoundingClientRect().width).toBeLessThanOrEqual(
          root.getBoundingClientRect().width * (root.id === 'short-system' ? 0.8 : 0.5) + 1,
        );
        await expect(root.scrollWidth).toBeLessThanOrEqual(200);
      } finally {
        root.style.removeProperty('width');
      }
    }
  },
};
export const Own: Story = { args: { type: MessageBubbleTypes.Own, userName: 'Mario' } };
export const System: Story = {
  args: {
    type: MessageBubbleTypes.System,
    content: 'Der Termin wurde geändert.',
  },
};
export const Ai: Story = {
  args: { type: MessageBubbleTypes.Ai, userName: 'Assistent', content: 'Hallo!' },
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.chayns-message-bubble')!;
    const row = root.querySelector<HTMLElement>('.chayns-message-bubble__row')!;
    const surface = root.querySelector<HTMLElement>('.chayns-message-bubble__surface')!;
    const verify = async () => {
      await expect(row.getBoundingClientRect().width).toBeCloseTo(
        root.getBoundingClientRect().width * 0.8,
        0,
      );
      await expect(surface.getBoundingClientRect().right).toBeCloseTo(
        row.getBoundingClientRect().right,
        0,
      );
    };
    await verify();
    root.style.width = '320px';
    try {
      await verify();
    } finally {
      root.style.removeProperty('width');
    }
  },
};

const reactionNames: Record<MessageBubbleReactionEmoji, string> = {
  [MessageBubbleReactionEmojis.ThumbsUp]: 'Thumbs up',
  [MessageBubbleReactionEmojis.ThumbsDown]: 'Thumbs down',
  [MessageBubbleReactionEmojis.Laugh]: 'Laugh',
  [MessageBubbleReactionEmojis.SweatSmile]: 'Smile',
  [MessageBubbleReactionEmojis.Heart]: 'Heart',
};

const reactionEmojiLabels = {
  [MessageBubbleReactionEmojis.ThumbsUp]: 'Thumbs up',
  [MessageBubbleReactionEmojis.ThumbsDown]: 'Thumbs down',
  [MessageBubbleReactionEmojis.Laugh]: 'Laugh',
  [MessageBubbleReactionEmojis.SweatSmile]: 'Smile',
  [MessageBubbleReactionEmojis.Heart]: 'Heart',
};

function createReaction(
  emoji: MessageBubbleReactionEmoji,
  count: number,
  selected: boolean,
): MessageBubbleReaction {
  return {
    emoji,
    count,
    countLabel: String(count),
    ariaLabel: `${reactionNames[emoji]}, ${count} ${count === 1 ? 'reaction' : 'reactions'}`,
    selected,
  };
}

function updateReactionSelection(
  current: readonly MessageBubbleReaction[],
  emoji: MessageBubbleReactionEmoji,
): MessageBubbleReaction[] {
  const selected = current.find((reaction) => reaction.selected);
  if (selected?.emoji === emoji) {
    return current.flatMap((reaction) => {
      if (reaction.emoji !== emoji) return [reaction];
      return reaction.count > 1 ? [createReaction(emoji, reaction.count - 1, false)] : [];
    });
  }

  const targetExists = current.some((reaction) => reaction.emoji === emoji);
  const next = current.flatMap((reaction) => {
    const count = reaction.count - Number(reaction.selected) + Number(reaction.emoji === emoji);
    return count > 0 ? [createReaction(reaction.emoji, count, reaction.emoji === emoji)] : [];
  });
  if (!targetExists) next.push(createReaction(emoji, 1, true));
  return next;
}

function ReactionExample() {
  const [otherReactions, setOtherReactions] = useState<MessageBubbleReaction[]>([
    createReaction(MessageBubbleReactionEmojis.ThumbsUp, 3, false),
    createReaction(MessageBubbleReactionEmojis.Heart, 1, true),
  ]);
  const [aiReactions, setAiReactions] = useState<MessageBubbleReaction[]>([]);

  return (
    <div style={{ display: 'grid', gap: 'var(--sp-4)' }}>
      <MessageBubble
        data-testid="own-reactions"
        id="own-reactions"
        type={MessageBubbleTypes.Own}
        locale="en-US"
        content="Thanks for joining."
        reactions={[createReaction(MessageBubbleReactionEmojis.ThumbsUp, 2, false)]}
      />
      <MessageBubble
        data-testid="other-reactions"
        id="other-reactions"
        type={MessageBubbleTypes.Other}
        userName="Anna"
        locale="en-US"
        content="The meeting is confirmed."
        reactions={otherReactions}
        onReactionChange={(emoji) =>
          setOtherReactions((current) => updateReactionSelection(current, emoji))
        }
        addReactionLabel="Add reaction"
        reactionPickerLabel="Choose a reaction"
        reactionEmojiLabels={reactionEmojiLabels}
      />
      <MessageBubble
        data-testid="ai-reactions"
        id="ai-reactions"
        type={MessageBubbleTypes.Ai}
        userName="Assistant"
        locale="en-US"
        content="I can help with that."
        reactions={aiReactions}
        onReactionChange={(emoji) =>
          setAiReactions((current) => updateReactionSelection(current, emoji))
        }
        addReactionLabel="Add reaction"
        reactionPickerLabel="Choose a reaction"
        reactionEmojiLabels={reactionEmojiLabels}
      />
      <MessageBubble
        data-testid="system-reactions"
        id="system-reactions"
        type={MessageBubbleTypes.System}
        locale="en-US"
        content="System message without reactions."
      />
    </div>
  );
}
ReactionExample.displayName = 'ReactionExample';

export const Reactions: Story = {
  render: () => <ReactionExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const own = canvas.getByTestId('own-reactions');
    const other = canvas.getByTestId('other-reactions');
    const ai = canvas.getByTestId('ai-reactions');
    const system = canvas.getByTestId('system-reactions');
    const otherReactionRow = other.querySelector<HTMLElement>(
      '.chayns-message-bubble__reaction-row',
    )!;
    const ownReactionRow = own.querySelector<HTMLElement>('.chayns-message-bubble__reaction-row')!;
    const aiReactionRow = ai.querySelector<HTMLElement>('.chayns-message-bubble__reaction-row')!;
    const otherSurface = other.querySelector<HTMLElement>('.chayns-message-bubble__surface')!;
    const ownSurface = own.querySelector<HTMLElement>('.chayns-message-bubble__surface')!;
    const aiSurface = ai.querySelector<HTMLElement>('.chayns-message-bubble__surface')!;
    await expect(otherReactionRow.parentElement).toBe(otherSurface);
    await expect(ownReactionRow.parentElement).toBe(ownSurface);
    await expect(aiReactionRow.parentElement).toBe(aiSurface);
    await expect(otherSurface.nextElementSibling).toHaveClass(
      'chayns-message-bubble__reaction-spacer',
    );
    await expect(ownSurface.nextElementSibling).toHaveClass(
      'chayns-message-bubble__reaction-spacer',
    );
    await expect(aiSurface.nextElementSibling).toHaveClass(
      'chayns-message-bubble__reaction-spacer',
    );
    await waitFor(async () => {
      for (const [row, surface] of [
        [otherReactionRow, otherSurface],
        [ownReactionRow, ownSurface],
        [aiReactionRow, aiSurface],
      ] as const) {
        const spacer = surface.nextElementSibling as HTMLElement;
        const reservedHeight = spacer.getBoundingClientRect().height;
        const badgeOverhang =
          row.getBoundingClientRect().height / 2 +
          parseFloat(getComputedStyle(spacer).paddingBlockEnd);
        await expect(reservedHeight).toBeGreaterThanOrEqual(badgeOverhang);
      }
    });
    await expect(getComputedStyle(otherSurface).position).toBe('relative');
    await expect(getComputedStyle(ownSurface).position).toBe('relative');
    await expect(getComputedStyle(aiSurface).position).toBe('relative');
    const ownInlineInset = parseFloat(getComputedStyle(ownReactionRow).insetInlineEnd);
    const ownSurfaceBorder = parseFloat(getComputedStyle(ownSurface).borderRightWidth);
    await expect(ownReactionRow.getBoundingClientRect().right).toBeCloseTo(
      ownSurface.getBoundingClientRect().right - ownInlineInset - ownSurfaceBorder,
      0,
    );
    const ownSpacer = ownSurface.nextElementSibling as HTMLElement;
    await expect(ownReactionRow.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      ownSurface.getBoundingClientRect().bottom + ownSpacer.getBoundingClientRect().height,
    );
    await expect(otherReactionRow.getBoundingClientRect().left).toBeCloseTo(
      otherSurface.getBoundingClientRect().left +
        parseFloat(getComputedStyle(otherReactionRow).insetInlineStart) +
        parseFloat(getComputedStyle(otherSurface).borderLeftWidth),
      0,
    );
    await expect(aiReactionRow.getBoundingClientRect().left).toBeCloseTo(
      aiSurface.getBoundingClientRect().left +
        parseFloat(getComputedStyle(aiReactionRow).insetInlineStart) +
        parseFloat(getComputedStyle(aiSurface).borderLeftWidth),
      0,
    );
    const aiSpacer = aiSurface.nextElementSibling as HTMLElement;
    await expect(aiReactionRow.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      aiSurface.getBoundingClientRect().bottom + aiSpacer.getBoundingClientRect().height,
    );
    await expect(otherReactionRow.getBoundingClientRect().right).toBeLessThanOrEqual(
      otherSurface.getBoundingClientRect().right,
    );
    const otherSpacer = otherSurface.nextElementSibling as HTMLElement;
    await expect(otherReactionRow.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      otherSurface.getBoundingClientRect().bottom + otherSpacer.getBoundingClientRect().height,
    );
    const thumbsUp = canvas.getByRole('button', { name: 'Thumbs up, 3 reactions' });
    const addReaction = within(other).getByRole('button', { name: 'Add reaction' });
    const addReactionPlus = addReaction.querySelector<HTMLElement>(
      '.chayns-message-bubble__reaction-add-plus',
    )!;
    await expect(thumbsUp).toHaveTextContent(/^👍3$/);
    await expect(getComputedStyle(thumbsUp).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(addReaction).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    await expect(addReaction.querySelector('.chayns-icon i')).toHaveClass('fa-face-smile');
    await expect(
      addReaction.querySelector('.chayns-message-bubble__reaction-add-plus'),
    ).toHaveTextContent('+');
    await expect(getComputedStyle(addReactionPlus).position).toBe('absolute');
    await expect(getComputedStyle(addReactionPlus).insetBlockEnd).not.toBe('auto');
    await expect(getComputedStyle(addReactionPlus).insetInlineEnd).not.toBe('auto');
    await expect(getComputedStyle(addReactionPlus).borderStyle).toBe('none');
    await expect(ownReactionRow).toHaveTextContent(/^👍2$/);
    const originalWidth = other.style.width;
    other.style.width = '140px';
    try {
      await expect(otherReactionRow.getBoundingClientRect().width).toBeLessThanOrEqual(141);
    } finally {
      other.style.width = originalWidth;
    }
    await expect(canvas.getByRole('img', { name: 'Thumbs up, 2 reactions' })).toBeInTheDocument();
    await expect(
      system.querySelector('.chayns-message-bubble__reaction-row'),
    ).not.toBeInTheDocument();

    addReaction.focus();
    await userEvent.keyboard('{Enter}');
    await expect(body.getByRole('dialog', { name: 'Choose a reaction' })).toBeVisible();
    await expect(body.getByRole('button', { name: 'Thumbs up' })).toHaveFocus();
    await userEvent.tab();
    await expect(body.getByRole('button', { name: 'Thumbs down' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('button', { name: 'Thumbs down, 1 reaction' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(addReaction).toHaveFocus();
    await expect(body.queryByRole('dialog', { name: 'Choose a reaction' })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Thumbs down, 1 reaction' }));
    await expect(
      canvas.queryByRole('button', { name: 'Thumbs down, 1 reaction' }),
    ).not.toBeInTheDocument();
  },
};

export const ContentActions: Story = {
  render: (args) => (
    <MessageBubble
      {...args}
      content={
        <div style={{ paddingBottom: 'var(--k16)' }}>
          <strong>Anna will wissen, ob der Go-live hält.</strong>
          <p>Der Termin kann unter Vorbehalt bestehen bleiben.</p>
          <Button variant="primary">Unter Vorbehalt halten</Button>
        </div>
      }
    />
  ),
};
export const HoverActions: Story = {
  args: {
    'aria-label': 'Nachricht von Anna',
    hoverActions: [
      { id: 'reply', icon: 'fa-reply', title: 'Antworten', onClick: fn() },
      { id: 'copy', icon: 'fa-copy', title: 'Kopieren', onClick: fn() },
    ],
  },
  render: (args) => (
    <MessageBubble
      {...args}
      content={<div style={{ paddingBottom: 'var(--k44)' }}>Anna möchte den Termin abstimmen.</div>}
    />
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const root = canvas.getByLabelText('Nachricht von Anna');
    const getVisibleReplyTooltip = () =>
      waitFor(async () => {
        const tooltip = body.getByRole('tooltip', { name: 'Antworten' });
        await expect(tooltip).toBeVisible();
        return tooltip;
      });

    const surface = root.querySelector<HTMLElement>('.chayns-message-bubble__surface')!;
    const actions = root.querySelector<HTMLElement>('.chayns-message-bubble__actions')!;
    await userEvent.hover(root);
    await expect(getComputedStyle(actions).visibility).toBe('hidden');
    await userEvent.hover(surface);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Antworten' })).toBeVisible());
    await userEvent.unhover(surface);
    await expect(getComputedStyle(actions).visibility).toBe('hidden');
    root.focus();
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Antworten' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.hoverActions?.[0]?.onClick).toHaveBeenCalledOnce();
    await getVisibleReplyTooltip();
    await userEvent.keyboard('{Escape}');
    await expect(canvas.getByRole('button', { name: 'Antworten' })).toHaveFocus();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.hover(surface);
    await userEvent.hover(canvas.getByRole('button', { name: 'Antworten' }));
    const reply = canvas.getByRole('button', { name: 'Antworten' });
    await waitFor(async () => {
      const style = getComputedStyle(reply);
      await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
      await expect(style.fontSize).toBe(getComputedStyle(root.querySelector('time')!).fontSize);
      await expect(style.transform).toBe('none');
    });
    const tooltip = await getVisibleReplyTooltip();
    await userEvent.hover(tooltip);
    await expect(canvas.getByRole('button', { name: 'Antworten' })).toBeVisible();
    await userEvent.unhover(tooltip);
  },
};
export const LongContent: Story = {
  args: {
    content:
      'EineSehrLangeZusammenhängendeNachrichtOhneLeerzeichenDieAuchInSchmalenAnsichtenUmbrechenMussUndNichtDieNachrichtenbreiteVergrößernDarf',
  },
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.chayns-message-bubble')!;
    const row = root.querySelector<HTMLElement>('.chayns-message-bubble__row')!;
    const original = root.style.width;
    root.style.width = '320px';
    await expect(row.getBoundingClientRect().width).toBeLessThanOrEqual(160);
    await expect(root.scrollWidth).toBeLessThanOrEqual(320);
    root.style.width = original;
  },
};

function ThemeExample() {
  const [dark, setDark] = useState(false);
  const [narrow, setNarrow] = useState(false);
  return (
    <div className="chayns-storybook-example-stack">
      <div className="chayns-storybook-example-row">
        <Button variant="outline" onClick={() => setDark(!dark)}>
          Theme wechseln
        </Button>
        <Button variant="outline" onClick={() => setNarrow(!narrow)}>
          Breite wechseln
        </Button>
      </div>
      <div
        data-testid="messages"
        className={dark ? 'theme-dark' : 'theme-light'}
        style={{ width: narrow ? 320 : 800, maxWidth: '100%', display: 'grid', gap: 'var(--sp-4)' }}
      >
        {MESSAGE_BUBBLE_TYPES.map((type) => (
          <MessageBubble
            id={`theme-${type}`}
            key={type}
            type={type}
            locale="en-US"
            time={new Date('2026-12-08T10:05:00Z')}
            content={
              <div style={{ paddingBottom: 'var(--k16)' }}>
                {type === 'ai'
                  ? 'Hallo!'
                  : 'Ein längerer Nachrichtentext für die Prüfung aller Typen und ihrer maximalen Breiten.'}
              </div>
            }
          />
        ))}
      </div>
    </div>
  );
}
ThemeExample.displayName = 'ThemeExample';

export const ThemeAndWidth: Story = {
  render: () => <ThemeExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const verify = async () => {
      for (const type of MESSAGE_BUBBLE_TYPES) {
        const root = canvasElement.querySelector<HTMLElement>(`#theme-${type}`)!;
        const row = root.querySelector<HTMLElement>('.chayns-message-bubble__row')!;
        const surface = root.querySelector<HTMLElement>('.chayns-message-bubble__surface')!;
        const time = root.querySelector('time')!;
        if (type === 'other' || type === 'ai') {
          const probe = document.createElement('span');
          probe.style.backgroundColor = 'var(--accent-102)';
          surface.append(probe);
          try {
            await expect(getComputedStyle(surface).backgroundColor).toBe(
              getComputedStyle(probe).backgroundColor,
            );
          } finally {
            probe.remove();
          }
        }
        const context = document.createElement('canvas').getContext('2d')!;
        const rgb = (color: string): [number, number, number] => {
          context.fillStyle = color;
          context.fillRect(0, 0, 1, 1);
          const pixel = context.getImageData(0, 0, 1, 1).data;
          return [pixel[0]!, pixel[1]!, pixel[2]!];
        };
        await waitFor(async () => {
          const style = getComputedStyle(surface);
          const opacity = Number(getComputedStyle(time).opacity);
          await expect(opacity).toBeLessThan(1);
          await expect(
            timeContrast(rgb(style.color), rgb(style.backgroundColor), opacity),
          ).toBeGreaterThanOrEqual(4.5);
        });
        const rootRect = root.getBoundingClientRect();
        const rowRect = row.getBoundingClientRect();
        const maximum = type === 'own' || type === 'other' ? 0.5 : 0.8;
        await expect(getComputedStyle(row).maxInlineSize).toBe(`${maximum * 100}%`);
        await expect(rowRect.width).toBeLessThanOrEqual(rootRect.width * maximum + 0.1);
        if (type === 'ai') {
          await expect(rowRect.width).toBeCloseTo(rootRect.width * 0.8, 0);
          await expect(surface.getBoundingClientRect().width).toBeCloseTo(rowRect.width, 0);
        }
        await expect(getComputedStyle(surface).borderRadius).toBe('12px');
        await expect(root.scrollWidth).toBeLessThanOrEqual(Math.ceil(rootRect.width));
        if (type === 'own') await expect(rowRect.right).toBeCloseTo(rootRect.right, 0);
        if (type === 'other' || type === 'ai')
          await expect(rowRect.left).toBeCloseTo(rootRect.left, 0);
        if (type === 'system') {
          await expect(rowRect.left - rootRect.left).toBeCloseTo(rootRect.right - rowRect.right, 0);
        }
      }
    };
    await verify();
    await userEvent.click(canvas.getByRole('button', { name: 'Theme wechseln' }));
    await verify();
    await userEvent.click(canvas.getByRole('button', { name: 'Breite wechseln' }));
    await verify();
  },
};
