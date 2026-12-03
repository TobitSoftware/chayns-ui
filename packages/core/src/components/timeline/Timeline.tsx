import { forwardRef } from 'react';

import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import type { TimelineProps } from './Timeline.types.js';

const Timeline = forwardRef<HTMLOListElement, TimelineProps>(function Timeline(
  { className, items, ...listProps },
  ref,
) {
  return (
    <ol
      {...listProps}
      className={['chayns-timeline', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      {items.map(({ id, icon, tone, dateTime, timeLabel, content, source }) => (
        <li className="chayns-timeline__item" data-tone={tone ?? 'accent'} key={id}>
          <div className="chayns-timeline__connector" aria-hidden="true">
            <span className="chayns-timeline__icon">
              <ButtonIcon icon={icon} />
            </span>
          </div>
          <div className="chayns-timeline__content">
            <div>{content}</div>
            {source ? <a href={source.href}>{source.label}</a> : null}
            <time dateTime={dateTime}>{timeLabel}</time>
          </div>
        </li>
      ))}
    </ol>
  );
});
Timeline.displayName = 'Timeline';
export default Timeline;
