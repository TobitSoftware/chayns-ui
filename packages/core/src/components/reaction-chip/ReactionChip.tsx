import { forwardRef } from 'react';
import type { ComponentPropsWithRef } from 'react';

export interface ReactionChipProps extends Omit<
  ComponentPropsWithRef<'button'>,
  'type' | 'aria-pressed' | 'children'
> {
  'aria-label': string;
  emoji: string;
  countLabel: string;
  pressed: boolean;
}

const ReactionChip = forwardRef<HTMLButtonElement, ReactionChipProps>(function ReactionChip(
  { className, emoji, countLabel, pressed, ...buttonProps },
  ref,
) {
  return (
    <button
      {...buttonProps}
      className={['chayns-reaction-chip', className].filter(Boolean).join(' ')}
      ref={ref}
      type="button"
      aria-pressed={pressed}
    >
      <span aria-hidden="true">{emoji}</span>
      <span aria-hidden="true">{countLabel}</span>
    </button>
  );
});
ReactionChip.displayName = 'ReactionChip';

export default ReactionChip;
