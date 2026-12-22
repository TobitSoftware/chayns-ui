import { forwardRef, type ComponentPropsWithRef, type ReactNode } from 'react';
export interface ValueScaleProps extends Omit<
  ComponentPropsWithRef<'span'>,
  | 'role'
  | 'aria-valuenow'
  | 'aria-valuemin'
  | 'aria-valuemax'
  | 'children'
  | 'dangerouslySetInnerHTML'
> {
  value: number;
  max: number;
  fixedWidth?: boolean;
  'aria-label': string;
  'aria-valuetext': string;
  children: Exclude<ReactNode, null | undefined | boolean>;
}
const ValueScale = forwardRef<HTMLSpanElement, ValueScaleProps>(function ValueScale(
  { value, max, fixedWidth, children, className, ...props },
  ref,
) {
  if (
    !Number.isSafeInteger(max) ||
    !Number.isSafeInteger(value) ||
    max < 1 ||
    value < 0 ||
    value > max
  )
    throw new RangeError('ValueScale requires integer stages between zero and a positive maximum');
  return (
    <span
      {...props}
      className={['chayns-value-scale', className].filter(Boolean).join(' ')}
      ref={ref}
      role="meter"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <span aria-hidden data-fixed={fixedWidth ? true : undefined}>
        {Array.from({ length: fixedWidth ? max : value }, (_, i) => (
          <span key={i} data-remaining={i >= value || undefined}>
            {children}
          </span>
        ))}
      </span>
    </span>
  );
});
ValueScale.displayName = 'ValueScale';
export default ValueScale;
