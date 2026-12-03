import { forwardRef } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';

import ButtonIcon from '../button/button-icon/ButtonIcon.js';

export interface TagProps extends ComponentPropsWithRef<'span'> {
  children: ReactNode;
  remove?: { label: string; onRemove: () => void };
}

const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { children, className, remove, ...spanProps },
  ref,
) {
  return (
    <span {...spanProps} className={['chayns-tag', className].filter(Boolean).join(' ')} ref={ref}>
      {children}
      {remove ? (
        <button type="button" aria-label={remove.label} onClick={remove.onRemove}>
          <ButtonIcon icon="fa-xmark" />
        </button>
      ) : null}
    </span>
  );
});
Tag.displayName = 'Tag';

export default Tag;
