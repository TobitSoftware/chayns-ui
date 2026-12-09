import usage from '../../../docs/03-components/split-button/split-button-usage.md?raw';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import SplitButton from '../src/components/split-button/SplitButton.js';
import Button from '../src/components/button/Button.js';
import IconButton from '../src/components/icon-button/IconButton.js';
import { BUTTON_VARIANTS } from '../src/components/button/Button.types.js';

const createItems = () => [
  { icon: 'fa-clock' as const, onClick: fn(), text: 'Später senden' },
  { icon: 'fa-calendar' as const, onClick: fn(), text: 'Zeitpunkt planen' },
  { icon: 'fa-floppy-disk' as const, onClick: fn(), text: 'Als Entwurf speichern' },
];

const meta = {
  title: 'Core/SplitButton',
  component: SplitButton,
  tags: ['autodocs'],
  args: {
    children: 'Senden',
    items: createItems(),
    variant: 'primary',
  },
  parameters: {
    docs: { description: { component: usage } },
    a11y: { test: 'error' },
    controls: { disable: true },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: BUTTON_VARIANTS,
    },
  },
} satisfies Meta<typeof SplitButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MatchingControlHeights: Story = {
  render: () => (
    <>
      {(['s', 'm', 'l'] as const).map((density) => (
        <div className={`theme-density-${density}`} key={density}>
          {BUTTON_VARIANTS.flatMap((variant) =>
            [false, true].map((disabled) => (
              <div
                className="chayns-storybook-example-row"
                data-height-comparison
                data-disabled={disabled}
                data-variant={variant}
                key={`${variant}-${disabled}`}
              >
                <Button disabled={disabled} variant={variant}>
                  Senden
                </Button>
                <IconButton
                  aria-label="Senden"
                  disabled={disabled}
                  icon="fa-paper-plane"
                  variant={variant}
                />
                <SplitButton disabled={disabled} items={createItems()} variant={variant}>
                  Senden
                </SplitButton>
              </div>
            )),
          )}
        </div>
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    for (const row of canvasElement.querySelectorAll<HTMLElement>('[data-height-comparison]')) {
      const [text, icon, primary, trigger] = within(row).getAllByRole('button');
      const expected = text!.getBoundingClientRect().height;
      for (const control of [icon!, primary!, trigger!]) {
        await expect(Math.abs(control.getBoundingClientRect().height - expected)).toBeLessThan(0.1);
      }
      await expect(Math.abs(icon!.getBoundingClientRect().width - expected)).toBeLessThan(0.1);
      const ghostRow = row.parentElement!.querySelector<HTMLElement>(
        `[data-variant="ghost"][data-disabled="${row.dataset.disabled}"]`,
      )!;
      const ghostControls = within(ghostRow).getAllByRole('button');
      const controls = [text!, icon!, primary!, trigger!];
      for (const [index, control] of controls.entries()) {
        const bounds = control.getBoundingClientRect();
        const ghostBounds = ghostControls[index]!.getBoundingClientRect();
        await expect(Math.abs(bounds.width - ghostBounds.width)).toBeLessThan(0.1);
        await expect(Math.abs(bounds.height - ghostBounds.height)).toBeLessThan(0.1);
      }
      const split = row.querySelector('.chayns-split-button')!.getBoundingClientRect();
      const ghostSplit = ghostRow.querySelector('.chayns-split-button')!.getBoundingClientRect();
      await expect(Math.abs(split.width - ghostSplit.width)).toBeLessThan(0.1);
      await expect(Math.abs(split.height - ghostSplit.height)).toBeLessThan(0.1);
    }
  },
};

export const NoHoverLift: Story = {
  args: { icon: 'fa-paper-plane', disableHoverLift: true },
};

export const GhostWithoutElevation: Story = {
  render: () => (
    <div className="chayns-storybook-example-row">
      <Button icon="fa-paper-plane" variant="ghost">
        Senden
      </Button>
      <IconButton aria-label="Anhang" icon="fa-paperclip" variant="ghost" />
      <SplitButton icon="fa-paper-plane" items={createItems()} variant="ghost">
        Optionen
      </SplitButton>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole('button');
    for (const button of buttons) {
      await expect(getComputedStyle(button).boxShadow).toBe('none');
      await userEvent.hover(button);
      await waitFor(async () => {
        await expect(getComputedStyle(button).transform).toBe('none');
        await expect(getComputedStyle(button).boxShadow).toBe('none');
        await expect(getComputedStyle(button).filter).toBe('none');
      });
      await expect(
        getComputedStyle(button.querySelector('.chayns-icon__weight--active')!).display,
      ).toBe('flex');
      await userEvent.pointer({ target: button, keys: '[MouseLeft>]' });
      await expect(button.matches(':active')).toBe(true);
      await userEvent.pointer({ keys: '[/MouseLeft]' });
      await userEvent.keyboard('{Escape}');
      await userEvent.unhover(button);
    }
    for (const button of buttons) {
      await userEvent.tab();
      button.focus();
      await expect(button).toHaveFocus();
      await userEvent.hover(button);
      await waitFor(async () => {
        await expect(getComputedStyle(button).boxShadow).not.toBe('none');
        await expect(getComputedStyle(button).transform).toBe('none');
      });
      await userEvent.unhover(button);
    }
  },
};

export const Primary: Story = {
  render: () => (
    <SplitButton items={createItems()} onClick={fn()} variant="primary">
      Senden
    </SplitButton>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole('button');
    await userEvent.click(buttons[1]!);
    const body = within(document.body);
    await expect(body.getByRole('menu')).toBeInTheDocument();
    await expect(buttons[1]).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{Escape}');
  },
};

export const AllVariants: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-row">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <>
      <SplitButton items={createItems()} variant="primary">
        Senden
      </SplitButton>
      <SplitButton items={createItems()} variant="outline">
        Antworten
      </SplitButton>
      <SplitButton items={createItems()} variant="ghost">
        Optionen
      </SplitButton>
      <SplitButton items={createItems()} variant="danger">
        Löschen
      </SplitButton>
    </>
  ),
};

export const Disabled: Story = {
  render: () => (
    <SplitButton disabled items={createItems()} variant="primary">
      Senden
    </SplitButton>
  ),
};

export const LongLocalizedLabel: Story = {
  decorators: [
    (Story) => (
      <div className="chayns-storybook-example-constrained">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <SplitButton items={createItems()} variant="outline">
      Änderungen für alle ausgewählten Empfängerinnen und Empfänger übernehmen
    </SplitButton>
  ),
};
