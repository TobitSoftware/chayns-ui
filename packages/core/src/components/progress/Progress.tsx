import { forwardRef, useId } from 'react';

import type { ProgressProps } from './Progress.types.js';

function clampPercentage(value: number) {
  return Number.isNaN(value) ? 0 : Math.min(100, Math.max(0, value));
}

const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  {
    'aria-label': _ariaLabel,
    'aria-labelledby': _ariaLabelledBy,
    'aria-valuemax': _ariaValueMax,
    'aria-valuemin': _ariaValueMin,
    'aria-valuenow': _ariaValueNow,
    'aria-valuetext': _ariaValueText,
    children: _children,
    className,
    label,
    variant,
    percentageText,
    segments,
    max = 100,
    remainingLabel,
    remainingValueText,
    valueText,
    role: _role,
    rootProps,
    tabIndex: _tabIndex,
    value,
    ...progressbarProps
  },
  ref,
) {
  void _ariaLabel;
  void _ariaLabelledBy;
  void _ariaValueMax;
  void _ariaValueMin;
  void _ariaValueNow;
  void _ariaValueText;
  void _children;
  void _role;
  void _tabIndex;

  const labelId = useId();
  const legendId = useId();

  if (segments) {
    const total = segments.reduce((sum, segment) => sum + segment.value, 0);
    const tolerance = Number.EPSILON * Math.max(total, value) * segments.length;
    if (
      !Number.isFinite(max) ||
      max <= 0 ||
      !Number.isFinite(value) ||
      value < 0 ||
      value > max ||
      !Number.isFinite(total) ||
      segments.some((segment) => segment.value < 0) ||
      Math.abs(total - value) > tolerance
    ) {
      throw new RangeError(
        'Progress requires a positive maximum and nonnegative segments that sum to the value within range.',
      );
    }
  }

  const compact = variant === 'compact';
  const percentageValue = compact ? value : Math.round(value);
  const normalizedValue = segments ? value : clampPercentage(percentageValue);
  const percentage = percentageText ?? `${Math.round((normalizedValue / max) * 100)} %`;
  const accessibleValue = compact ? `${valueText} · ${percentage}` : (valueText ?? percentage);

  const { className: rootClassName, ...remainingRootProps } = rootProps ?? {};
  const resolvedRootClassName = [
    'chayns-progress',
    segments && 'chayns-progress--segmented',
    compact && 'chayns-progress--compact',
    rootClassName,
  ]
    .filter(Boolean)
    .join(' ');
  const resolvedProgressbarClassName = ['chayns-progress__bar', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div {...remainingRootProps} className={resolvedRootClassName}>
      <div className="chayns-progress__label-row">
        <span id={labelId}>{label}</span>
        {segments && (
          <span className="chayns-progress__total" aria-hidden="true">
            {valueText}
          </span>
        )}
        {compact ? (
          <span className="chayns-progress__values" aria-hidden="true">
            <bdi>{valueText}</bdi>
            <span>
              <bdi>{percentage}</bdi>
            </span>
          </span>
        ) : (
          <span aria-hidden="true">{percentage}</span>
        )}
      </div>
      <div
        {...progressbarProps}
        aria-labelledby={labelId}
        aria-describedby={
          [progressbarProps['aria-describedby'], segments && legendId].filter(Boolean).join(' ') ||
          undefined
        }
        aria-valuemax={max}
        aria-valuemin={0}
        aria-valuenow={normalizedValue}
        aria-valuetext={accessibleValue}
        className={resolvedProgressbarClassName}
        ref={ref}
        role="progressbar"
      >
        {segments ? (
          segments.map(
            (segment, index) =>
              segment.value > 0 && (
                <span
                  key={index}
                  aria-hidden="true"
                  style={{
                    width: `${(segment.value / max) * 100}%`,
                    backgroundColor: segment.color,
                  }}
                />
              ),
          )
        ) : (
          <div
            aria-hidden="true"
            className="chayns-progress__fill"
            style={{ width: `${normalizedValue}%` }}
          />
        )}
      </div>
      {segments && (
        <ul id={legendId} className="chayns-progress__legend">
          {segments.map((segment, index) => (
            <li key={index}>
              <span aria-hidden="true" style={{ backgroundColor: segment.color }} />
              <span>{segment.label}</span> <b>{segment.valueText}</b>
            </li>
          ))}
          {remainingLabel != null && (
            <li>
              <span aria-hidden="true" />
              <span>{remainingLabel}</span> <b>{remainingValueText}</b>
            </li>
          )}
        </ul>
      )}
    </div>
  );
});

Progress.displayName = 'Progress';

export default Progress;
