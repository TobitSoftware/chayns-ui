import { forwardRef } from 'react';
import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import type { RelationshipTrendProps } from './ContactProfile.types.js';

const RelationshipTrend = forwardRef<HTMLDivElement, RelationshipTrendProps>(
  function RelationshipTrend(
    {
      title,
      trendLabel,
      summary,
      low,
      high,
      firstLabel,
      lastLabel,
      samples,
      increasing,
      className,
      ...rootProps
    },
    ref,
  ) {
    return (
      <div
        {...rootProps}
        ref={ref}
        className={['chayns-relationship-trend', className].filter(Boolean).join(' ')}
      >
        <div className="chayns-relationship-trend__heading">
          <span role="heading" aria-level={3}>
            {title}
          </span>
          <span data-increasing={increasing ? true : undefined}>
            {increasing ? <ButtonIcon icon="fa-arrow-trend-up" /> : null} {trendLabel}
          </span>
        </div>
        <span className="chayns-visually-hidden">{summary}</span>
        <div aria-hidden="true" className="chayns-relationship-trend__bars">
          {samples.map(({ id, value }) => {
            const height = high > low ? Math.min(1, Math.max(0, (value - low) / (high - low))) : 0;
            return <span key={id} style={{ blockSize: `${100 * height}%` }} />;
          })}
        </div>
        <div aria-hidden="true" className="chayns-relationship-trend__period">
          <span>{firstLabel}</span>
          <span>{lastLabel}</span>
        </div>
        <ul className="chayns-visually-hidden">
          {samples.map(({ id, label }) => (
            <li key={id}>{label}</li>
          ))}
        </ul>
      </div>
    );
  },
);
RelationshipTrend.displayName = 'RelationshipTrend';

export default RelationshipTrend;
