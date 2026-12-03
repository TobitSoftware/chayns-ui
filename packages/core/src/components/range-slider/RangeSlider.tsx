import { forwardRef, useId } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import type { RangeSliderProps } from './RangeSlider.types.js';

const RangeSlider = forwardRef<HTMLDivElement, RangeSliderProps>(function RangeSlider(
  {
    label,
    lowerInputProps,
    upperInputProps,
    min,
    max,
    step = 1,
    value,
    disabled,
    formatValue,
    formatRange,
    onValueChange,
    className,
    ...rootProps
  },
  ref,
) {
  const labelId = useId();
  const [lower, upper] = value;
  const span = max - min;
  const percent = (position: number) => (span > 0 ? (100 * (position - min)) / span : 0);
  const railStyle = {
    '--chayns-range-low': `${percent(lower)}%`,
    '--chayns-range-high': `${percent(upper)}%`,
  } as CSSProperties;

  function handleTrackPress(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || disabled || event.target instanceof HTMLInputElement || span <= 0)
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relative = (event.clientX - rect.left) / rect.width;
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const ratio = Math.max(0, Math.min(1, rtl ? 1 - relative : relative));
    const raw = min + Math.round((ratio * span) / step) * step;
    const next = Math.min(max, Number(raw.toPrecision(14)));
    const adjustLower = Math.abs(next - lower) < Math.abs(next - upper) || next < lower;
    if (adjustLower && next !== lower) onValueChange([Math.min(next, upper), upper]);
    else if (!adjustLower && next !== upper) onValueChange([lower, Math.max(lower, next)]);
  }

  return (
    <div
      {...rootProps}
      role="group"
      aria-labelledby={
        rootProps['aria-labelledby'] ?? (rootProps['aria-label'] ? undefined : labelId)
      }
      className={['chayns-range-slider', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      <div className="chayns-range-slider__heading">
        <span id={labelId}>{label}</span>
        <span className="chayns-range-slider__value">{formatRange(value)}</span>
      </div>
      <div className="chayns-range-slider__rail" style={railStyle} onPointerUp={handleTrackPress}>
        <div className="chayns-range-slider__track" aria-hidden="true" />
        <input
          {...lowerInputProps}
          className={['chayns-range-slider__lower', lowerInputProps.className]
            .filter(Boolean)
            .join(' ')}
          type="range"
          disabled={disabled}
          min={min}
          max={upper}
          step={step}
          value={lower}
          aria-valuetext={formatValue(lower)}
          onChange={(event) => onValueChange([event.currentTarget.valueAsNumber, upper])}
        />
        <input
          {...upperInputProps}
          className={['chayns-range-slider__upper', upperInputProps.className]
            .filter(Boolean)
            .join(' ')}
          type="range"
          disabled={disabled}
          min={lower}
          max={max}
          step={step}
          value={upper}
          aria-valuetext={formatValue(upper)}
          onChange={(event) => onValueChange([lower, event.currentTarget.valueAsNumber])}
        />
      </div>
    </div>
  );
});
RangeSlider.displayName = 'RangeSlider';

export default RangeSlider;
