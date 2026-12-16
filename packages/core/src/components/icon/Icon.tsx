import { forwardRef } from 'react';

import type { IconProps } from './Icon.types.js';

const Icon = forwardRef<HTMLSpanElement, IconProps>(function Icon(
  { icon, iconStyle, interactive = true, active, className, ...spanProps },
  ref,
) {
  const plain = icon.startsWith('fab ') || icon.startsWith('fa-brands ') || icon.startsWith('ts-');
  const fixed = !!iconStyle || active !== undefined || !interactive;
  const solid = !iconStyle && (active ?? false);
  const family =
    iconStyle === 'sharp' || iconStyle === 'duotone'
      ? 'fa-' + iconStyle + ' fa-solid'
      : iconStyle
        ? 'fa-' + iconStyle
        : 'far';
  const labelled =
    Boolean(spanProps['aria-label']?.trim()) || Boolean(spanProps['aria-labelledby']?.trim());

  return (
    <span
      aria-hidden={labelled ? undefined : true}
      role={labelled ? 'img' : undefined}
      {...spanProps}
      className={['chayns-icon', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      <span
        aria-hidden="true"
        className="chayns-icon__weight"
        style={fixed ? { display: solid ? 'none' : 'inline-flex' } : undefined}
      >
        <i className={plain ? icon : `${family} ${icon}`} />
      </span>
      <span
        aria-hidden="true"
        className="chayns-icon__weight chayns-icon__weight--active"
        style={fixed ? { display: solid ? 'inline-flex' : 'none' } : undefined}
      >
        <i className={plain ? icon : `fas ${icon}`} />
      </span>
    </span>
  );
});

Icon.displayName = 'Icon';
export default Icon;
