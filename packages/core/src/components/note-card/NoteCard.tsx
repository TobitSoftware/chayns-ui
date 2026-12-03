import { forwardRef } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';

export interface NoteCardProps extends ComponentPropsWithRef<'div'> {
  heading: string;
  contextLinks?: ReactNode;
  actions?: ReactNode;
}

const NoteCard = forwardRef<HTMLDivElement, NoteCardProps>(function NoteCard(
  { heading, contextLinks, actions, children, className, ...rootProps },
  ref,
) {
  return (
    <div
      {...rootProps}
      ref={ref}
      className={['chayns-note-card', className].filter(Boolean).join(' ')}
    >
      <div className="chayns-note-card__header">
        <h3>{heading}</h3>
        {contextLinks ? <div className="chayns-note-card__context">{contextLinks}</div> : null}
      </div>
      <div className="chayns-note-card__body">{children}</div>
      {actions ? <div className="chayns-note-card__actions">{actions}</div> : null}
    </div>
  );
});
NoteCard.displayName = 'NoteCard';

export default NoteCard;
