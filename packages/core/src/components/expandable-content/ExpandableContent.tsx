import { forwardRef, useId, useState } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import Button from '../button/Button.js';
import ButtonIcon from '../button/button-icon/ButtonIcon.js';

export interface ExpandableContentProps extends ComponentPropsWithRef<'div'> {
  preview: string;
  moreLabel: string;
  lessLabel: string;
  children: ReactNode;
}

const ExpandableContent = forwardRef<HTMLDivElement, ExpandableContentProps>(
  function ExpandableContent(
    { children, preview, moreLabel, lessLabel, className, ...rootProps },
    ref,
  ) {
    const id = useId();
    const [expanded, setExpanded] = useState(false);

    return (
      <div
        {...rootProps}
        className={['chayns-expandable-content', className].filter(Boolean).join(' ')}
        ref={ref}
      >
        <p hidden={expanded} className="chayns-expandable-content__preview">
          {preview}
        </p>
        <div id={id} className="chayns-expandable-content__full" hidden={!expanded}>
          {children}
        </div>
        <Button
          className="chayns-expandable-content__toggle"
          variant="ghost"
          aria-controls={id}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? lessLabel : moreLabel}
          <ButtonIcon icon="fa-chevron-down" />
        </Button>
      </div>
    );
  },
);
ExpandableContent.displayName = 'ExpandableContent';
export default ExpandableContent;
